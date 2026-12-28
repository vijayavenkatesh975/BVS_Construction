import fs from "node:fs";
import { chromium } from "playwright";
const read = (p) => fs.readFileSync(p, "utf8");
const c = JSON.parse(read("src/company.json"));
const browser = await chromium.launch({
	channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
	for (const l of [0, 1]) {
		const t = (a, b) => (l ? b : a);
		const stages = JSON.parse(read(l ? "src/tamil.json" : "src/stages.json"));
		const pages = [];
		const img = (id, w) =>
			'<img width="' +
			w +
			'" src="data:image/png;base64,' +
			fs.readFileSync("public/" + id + ".png").toString("base64") +
			'">';
		const page = (title, body) =>
			pages.push(
				"<section><header>" +
					read("public/mark.svg") +
					" BVS CONSTRUCTION <span>" +
					String(pages.length + 1).padStart(2, "0") +
					"</span></header><h1>" +
					title +
					"</h1>" +
					body +
					"<footer>" +
					c.url +
					"　 /　 " +
					c.phone +
					"</footer></section>",
			);
		page(
			c.brand,
			"<h2>" +
				t("Residential construction guide", "வீடு கட்டும் வழிகாட்டி") +
				"</h2>" +
				read("public/house16.svg") +
				"<p>" +
				t(
					"Balu · Builder · 25+ years of experience",
					"பாலு · கட்டுநர் · 25+ ஆண்டுகள் அனுபவம்",
				) +
				"</p>" +
				c.area[l],
		);
		page(
			t("Planning with Balu", "பாலுவுடன் திட்டமிடல்"),
			"<h2>" +
				t("Residential construction", "வீடு கட்டுதல்") +
				"</h2><p>" +
				c.area[l] +
				"</p><p>" +
				t(
					"Start with a site discussion. Agree the scope and estimate before construction, finishing and handover.",
					"மனை பற்றிப் பேசுங்கள். கட்டுமானம், இறுதிப் பணிகள், ஒப்படைப்பு குறித்த விவரங்களையும் செலவையும் உறுதிசெய்யுங்கள்.",
				) +
				"</p><h2>" +
				t("Online planning & consultation", "இணையவழித் திட்டமும் ஆலோசனையும்") +
				"</h2><p>" +
				t(
					"Use our area converter, plot preview and checklist. Review your requirements, save a PDF and share plans directly in WhatsApp.",
					"நில அளவு மாற்றி, மனை மாதிரி மற்றும் பட்டியலைப் பயன்படுத்தவும். தேவைகளைச் சரிபார்த்து PDF சேமித்து வரைபடங்களை வாட்ஸ்அப்பில் பகிருங்கள்.",
				) +
				"</p><h2>" +
				t("Reading the drawings", "படங்களைப் புரிந்துகொள்ள") +
				"</h2><p>" +
				t(
					"These are conceptual illustrations. Sequence, dimensions, concrete grades, reinforcement and material choices depend on the site, approved plans and professional assessment. Seek approval from a qualified engineer.",
					"இவை விளக்கப் படங்கள். வரிசை, அளவு, கான்கிரீட் தரம், கம்பிகள், பொருட்கள் மனைக்கும் திட்டத்திற்கும் ஏற்ப மாறும். பொறியாளர் ஒப்புதல் அவசியம்.",
				) +
				"</p>",
		);
		for (const [i, [title, d, q]] of stages.entries())
			page(
				title,
				"<h2>" +
					t("Stage", "கட்டம்") +
					" " +
					(i + 1) +
					" / 16</h2><p>" +
					d +
					"</p><div>" +
					read(t("public/detail", "public/ta") + (i + 1) + ".svg") +
					"</div><h2>" +
					t("Site check", "தளச் சரிபார்ப்பு") +
					"</h2><p>" +
					q +
					"</p>",
			);
		page(
			t("Before your consultation", "ஆலோசனைக்கு முன்"),
			"<p>" +
				t(
					"1. Collect site dimensions, location, ownership details and existing plans.",
					"1. மனை அளவு, இடம், உரிமை விவரம், வரைபடங்களைச் சேகரிக்கவும்.",
				) +
				"</p><p>" +
				t(
					"2. List rooms, floors, parking, budget and preferred start.",
					"2. அறை, தளம், வாகன நிறுத்தம், செலவு, தொடக்க நேரம் எழுதவும்.",
				) +
				"</p><p>" +
				t(
					"3. Discuss samples, material specifications, test records and approvals with your project team.",
					"3. மாதிரிகள், பொருட்கள், சோதனை விவரம், அனுமதி பற்றி உங்கள் குழுவுடன் பேசுங்கள்.",
				) +
				"</p><h2>WhatsApp · " +
				c.phone +
				"</h2>" +
				img("wa", 190) +
				"<p>" +
				c.url +
				"</p>",
		);
		const p = await browser.newPage();
		await p.setContent(
			'<style>@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font:18px/1.65 Arial,"Nirmala UI";color:#1a3241}section{position:relative;padding:17mm;width:210mm;height:296mm;break-after:page}header,footer{display:flex;align-items:center;gap:10px;letter-spacing:1px;font-size:15px;border-bottom:2px solid #ac5734;padding-bottom:18px}footer{position:absolute;bottom:11mm}header svg{width:42px;height:42px}span{margin-left:auto}h1{font-size:34px;line-height:1.35;margin-top:46px}h2{font-size:21px;color:#9f4726;margin-top:32px}div svg,section>svg{width:100%;height:auto;max-height:475px;background:#f7f4eb}section>div{margin:30px 0}</style>' +
				pages.join(""),
		);
		await p.evaluate(() => document.fonts.ready);
		const overflow = await p.evaluate(
			() =>
				Array.from(document.querySelectorAll("footer")).filter(
					(f) =>
						f.previousElementSibling.getBoundingClientRect().bottom >
						f.getBoundingClientRect().top,
				).length,
		);
		if (overflow) throw Error("Overflow " + overflow);
		await p.pdf({
			path: l ? "public/BVS-ta.pdf" : "public/BVS.pdf",
			printBackground: true,
			preferCSSPageSize: true,
		});
		await p.close();
	}
} finally {
	await browser.close();
}
