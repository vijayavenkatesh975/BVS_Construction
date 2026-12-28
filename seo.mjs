import fs from "node:fs";
const url =
	process.env.RENDER_EXTERNAL_URL ||
	process.env.SITE_URL ||
	JSON.parse(fs.readFileSync("src/company.json", "utf8")).url;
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
const company = JSON.parse(fs.readFileSync("src/company.json", "utf8"));
const root = company.url;
fs.mkdirSync("dist/card", { recursive: true });
fs.writeFileSync(
	"dist/card/index.html",
	fs
		.readFileSync("dist/index.html", "utf8")
		.replaceAll(root + "/", root + "/card/")
		.replace("/card/preview.png", "/preview.png")
		.replace(
			/<title>.*?<\/title>/,
			"<title>Balu | BVS Construction visiting card</title>",
		)
		.replace(
			/name="description" content="[^"]*"/,
			'name="description" content="Call Balu, save his contact or share the BVS Construction digital card."',
		),
);
fs.writeFileSync(
	"dist/sitemap.xml",
	fs
		.readFileSync("dist/sitemap.xml", "utf8")
		.replace("</urlset>", "<url><loc>" + root + "/card/</loc></url></urlset>"),
);
