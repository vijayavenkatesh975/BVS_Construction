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
		p.on("console", (m) => {
			if (m.type() === "error") console.log(m.text());
		});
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
					'/house16.svg"></body>',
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
			(
				await p.locator(".intro .actions a").first().getAttribute("href")
			).startsWith("https://wa.me/916384016953"),
		);
		if (width < 1150) await p.getByLabel("Menu").click();
		else {
			await p.getByText("More", { exact: true }).click();
			assert(await p.locator(".dropdown").isVisible());
		}
		await p.locator('nav a[href="#journey"]').click();
		await p.waitForTimeout(700);
		const stage = p.locator(".info select");
		await p.getByText("Blueprint", { exact: true }).click();
		await p.getByText("Blueprint", { exact: true }).click();
		for (const mode of ["2D", "3D"]) {
			await p.getByText(mode, { exact: true }).click();
			const hash = () =>
				p.locator(".model canvas").evaluate((el) => el.toDataURL());
			const before = await hash();
			await stage.selectOption("8");
			await p
				.locator(".model")
				.screenshot({ path: ".test/" + mode + width + ".png" });
			assert.notEqual(await hash(), before);
			await stage.selectOption("0");
			assert.equal(await hash(), before);
		}
		await p.getByText("Next stage").click();
		await p.waitForTimeout(610);
		await snap("scene");
		assert.equal(await stage.inputValue(), "1");
		await stage.selectOption("12");
		await p.getByText("Section detail", { exact: true }).click();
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
		await p.getByText("Replay", { exact: true }).click();
		assert.equal(await stage.inputValue(), "0");

		const enquiry = p.locator(".enquiry-form");
		await enquiry.locator("input").first().fill("Demo");
		await enquiry.locator("input").nth(1).fill("Test plot");
		await enquiry.locator("button[type=submit]").click();
		assert(
			decodeURIComponent(await p.evaluate(() => window.sent)).includes(
				"Test plot",
			),
		);
		await p.locator(".paths button").nth(1).click();
		assert(await p.locator(".rooms-block").isVisible());
		await p.locator(".paths button").nth(2).click();
		assert(await p.locator(".enquiry-form").isVisible());
		await p.getByText("Guided brief & PDF", { exact: true }).click();
		const next = () => p.locator("#brief button[type=submit]").click();
		await next();
		assert((await p.locator("form input:invalid").count()) > 0);
		await p.locator("#brief-name").fill("Demo");
		await next();
		await p.locator("#brief-service").selectOption("Planning consultation");
		await next();
		await p.locator("#brief-notes").fill("Test home");
		await next();
		const send = () => p.locator("#brief button.solid").click();
		await send();
		assert(
			decodeURIComponent(await p.evaluate(() => window.sent)).includes(
				"Test home",
			),
		);
		await p.locator(".language").click();
		assert(
			await p.evaluate(
				() => document.documentElement.scrollWidth <= innerWidth,
			),
		);
		await send();
		assert(
			decodeURIComponent(await p.evaluate(() => window.sent)).includes("வணக்கம்"),
		);
		await p.locator(".language").click();
		await p.locator("header button.icon").first().click();
		await p.waitForTimeout(500);
		assert(await p.locator("html.dark").count());
		await p.locator("header button.icon").first().click();
		if (width === 1366 || width === 390) {
			await p.getByText("Detailed brief", { exact: true }).click();
			assert.equal(await p.locator("#brief-name").inputValue(), "Demo");
			await next();
			await next();
			await p.locator("#brief-length").fill("40");
			await p.locator("#brief-width").fill("30");
			await p.locator("#brief-face").selectOption("East");
			assert((await p.locator("#brief .plot").innerText()).includes("1,200"));
			await snap("plot");
			await next();
			await p.locator("#brief-building").selectOption("Residential apartment");
			await p.locator("#brief-units").fill("3");
			await next();
			await p.locator("#brief-room0").check();
			await next();
			await p.locator("#brief-lift").selectOption("Required");
			await next();
			await next();
			await p.locator("#brief-budget").selectOption("Custom budget");
			await p.locator("#brief-amount").fill("Flexible");
			await next();
			await next();
			await send();
			assert(
				decodeURIComponent(await p.evaluate(() => window.sent)).includes(
					"Flexible",
				),
			);
			const [doc] = await Promise.all([
				p.waitForEvent("download", { timeout: 30000 }),
				p.getByRole("button", { name: "PDF", exact: true }).click(),
			]);
			await doc.saveAs(".test/brief.pdf");
		}
		if (width === 320) {
			for (let i = 0; i < 16; i++) {
				await stage.selectOption(String(i));
				await p
					.locator(".model img")
					.last()
					.evaluate((el) => el.decode());
			}
		}
		await p.locator("#tools article").nth(1).locator("input").fill("1");
		await p
			.locator("#tools article")
			.nth(1)
			.locator("select")
			.selectOption("4");
		assert(
			(await p.locator("#tools article").nth(1).innerText()).includes("43,560"),
		);
		await p.locator("#tools summary").click();
		await p.locator("#tools input[type=checkbox]").first().check();
		await p.locator("#tools article input").first().fill("50");
		await p
			.locator("#tools article")
			.first()
			.locator("select")
			.last()
			.selectOption("South");
		await p.locator("#faq summary").first().click();
		assert(await p.locator("#faq p").first().isVisible());
		const [file] = await Promise.all([
			p.waitForEvent("download"),
			p.locator("#portfolio [download]").first().click(),
		]);
		assert(
			fs
				.readFileSync(await file.path())
				.subarray(0, 4)
				.equals(Buffer.from("%PDF")),
		);
		await p.goto(base + "/card/");
		await p.locator('[href="/BVS.vcf"]').waitFor();
		await snap("card");
		await p.goBack();
		assert.deepEqual(errors, []);
		console.log(width, "passed");
		await p.close();
	}
} finally {
	await b.close();
	await server?.close();
}
