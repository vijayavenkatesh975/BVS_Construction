import fs from "node:fs";
const url = process.env.RENDER_EXTERNAL_URL || process.env.SITE_URL;
if (url) {
	const base = new URL(url).origin;
	fs.writeFileSync(
		"dist/index.html",
		fs
			.readFileSync("dist/index.html", "utf8")
			.replace(
				"</head>",
				`<link rel="canonical" href="${base}/"><meta property="og:url" content="${base}/"><meta property="og:image" content="${base}/preview.png"></head>`,
			),
	);
	fs.writeFileSync(
		"dist/sitemap.xml",
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url></urlset>`,
	);
	fs.writeFileSync(
		"dist/robots.txt",
		`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`,
	);
}
