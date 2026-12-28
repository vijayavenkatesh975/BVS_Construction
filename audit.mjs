import lighthouse from "lighthouse";
import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
const server = await preview({
	preview: { port: 4292, host: "127.0.0.1", strictPort: true },
});
const b = await chromium.launch({
	channel: process.env.BROWSER_CHANNEL || "msedge",
	args: [
		"--remote-debugging-port=9324",
		"--remote-debugging-address=127.0.0.1",
	],
});
try {
	const { lhr } = await lighthouse("http://127.0.0.1:4292/", {
		port: 9324,
		onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
		logLevel: "error",
	});
	console.log(
		Object.values(lhr.categories).map((x) => [x.title, x.score]),
		lhr.audits["largest-contentful-paint"].displayValue,
		lhr.audits["cumulative-layout-shift"].displayValue,
	);
	console.log(
		lhr.categories.accessibility.auditRefs
			.map((x) => x.id)
			.filter((id) => lhr.audits[id].score === 0),
	);
	fs.mkdirSync(".test", { recursive: true });
	fs.writeFileSync(".test/lighthouse.json", JSON.stringify(lhr));
} finally {
	await b.close();
	await server.close();
}
