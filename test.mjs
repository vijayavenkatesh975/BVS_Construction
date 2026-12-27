import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync(".test", { recursive: true });
const server = process.env.BASE_URL
	? null
	: await (await import("vite")).preview({
			preview: { host: "127.0.0.1", port: 4291, strictPort: true },
		});
const b = await chromium.launch({
	channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
	for (const [width, height] of [
		[1366, 830],
		[768, 1024],
		[390, 844],
		[320, 640],
		[360, 740],
	]) {
		const p = await b.newPage({
			viewport: { width, height },
			reducedMotion: width === 320 ? "reduce" : "no-preference",
		});
		p.setDefaultTimeout(15000);
		const errors = [];
		p.on("pageerror", (e) => errors.push(e.message));
		await p.addInitScript(() => {
			window.open = (url) => {
				window.sent = url;
			};
		});
		const base = process.env.BASE_URL || "http://127.0.0.1:4291";
		await p.goto(base, { waitUntil: "networkidle", timeout: 60000 });
		await p.waitForTimeout(1500);
		const snap = (key) =>
			p.screenshot({ path: ".test/" + key + width + ".png" });
		await snap("web");
		if (width === 1366 && !process.env.BASE_URL) {
			const preview = await b.newPage();
			await preview.setViewportSize({ width: 1200, height: 630 });
			await preview.setContent(
				'<body style="background:#f2efe7;display:flex;align-items:center;justify-content:center;gap:40px;font:700 56px Arial;color:#172d39;margin:0"><div>BVS<br>Construction<br><span style="font:24px Arial;color:#a44c22">Virudhachalam</span></div><img width="730" src="' +
					base +
					'/house17.svg"></body>',
			);
			await preview.screenshot({ path: "public/preview.png" });
			await preview.close();
		}
		assert(
			await p.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth,
			),
		);
		assert.equal(
			await p.locator(".intro a").last().getAttribute("href"),
			"tel:+916384016953",
		);
		assert(
			(await p.locator(".intro a").first().getAttribute("href")).startsWith(
				"https://wa.me/916384016953",
			),
		);
		if (width < 1150) await p.getByLabel("Menu").click();
		else {
			await p.getByText("More", { exact: true }).click();
			assert(await p.locator(".dropdown").isVisible());
		}
		await p.locator('nav a[href="#journey"]').click();
		await p.waitForTimeout(700);
		const stage = p.locator(".info select");
		await p.getByText("Next stage").click();
		await snap("scene");
		assert.equal(await stage.inputValue(), "1");
		await stage.selectOption("12");
		await p.getByText("Section detail").click();
		await p
			.locator(".model img")
			.last()
			.evaluate((image) => image.decode());
		assert.equal(await stage.inputValue(), "12");
		assert(
			await p
				.locator(".model img")
				.last()
				.evaluate((i) => i.naturalWidth > 0),
		);
		if (width !== 320) {
			await p.evaluate(() => window.scrollBy(0, -innerHeight));
			await p.waitForTimeout(350);
			assert(+(await stage.inputValue()) < 12);
		}
		await p.getByText("Replay").click();
		assert.equal(await stage.inputValue(), "0");
		await p.getByText("Continue").click();
		assert((await p.locator("form input:invalid").count()) > 0);
		for (const [i, v] of ["Demo", "9000000000", "Test site"].entries())
			await p.locator("form input").nth(i).fill(v);
		await p.locator("form select").selectOption({ index: 1 });
		await p.getByText("Continue").click();
		for (const [i, v] of ["20 x 40", "800", "1"].entries())
			await p.locator("form input").nth(i).fill(v);
		for (const select of await p.locator("form select").all())
			await select.selectOption({ index: 1 });
		await p.getByText("Continue").click();
		await p.locator("form button[type=submit]").click();
		assert(
			decodeURIComponent(await p.evaluate(() => window.sent)).includes(
				"Land area (sq ft): 800",
			),
		);
		await p.locator("#faq summary").first().click();
		assert(await p.locator("#faq p").first().isVisible());
		const [file] = await Promise.all([
			p.waitForEvent("download"),
			p.locator("[download]").click(),
		]);
		assert(
			fs
				.readFileSync(await file.path())
				.subarray(0, 4)
				.equals(Buffer.from("%PDF")),
		);
		assert.deepEqual(errors, []);
		console.log(width, "passed");
		await p.close();
	}
} finally {
	await b.close();
	await server?.close();
}
