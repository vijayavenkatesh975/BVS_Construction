import { useState, useContext, useRef, useEffect } from "react";
import { Language, useText, wa, tel } from "./core";
import c from "./company.json";
import { useMotion } from "./motion";
export function Experience() {
	const [years, set] = useState(c.years);
	const ref = useRef<HTMLSpanElement>(null),
		off = useMotion();
	useEffect(() => {
		if (off || !ref.current) return;
		let timer = 0;
		const obs = new IntersectionObserver(([e]) => {
			if (e.isIntersecting) {
				obs.disconnect();
				let n = 0;
				timer = window.setInterval(() => {
					set(++n);
					if (n === c.years) clearInterval(timer);
				}, 28);
			}
		});
		obs.observe(ref.current);
		return () => {
			obs.disconnect();
			clearInterval(timer);
		};
	}, [off]);
	return (
		<span ref={ref} className="years">
			{off ? c.years : years}+
		</span>
	);
}
export function Card() {
	const l = useContext(Language),
		t = useText();
	const [note, say] = useState(""),
		[qr, pick] = useState(0);
	const url = `${c.url}/card/`;
	const copy = async (value: string) => {
		try {
			await navigator.clipboard.writeText(value);
			say(t("Copied", "நகலெடுக்கப்பட்டது"));
		} catch {
			say(value);
		}
	};
	return (
		<section id="card" className="wrap block">
			<div className="visiting">
				<div>
					<div className="eyebrow">
						<img width="40" src="/mark.svg" alt="" />
						BVS Construction
					</div>
					<h2>{t("Balu", "பாலு")}</h2>
					<b>{t("Builder · 25+ years", "கட்டுநர் · 25+ ஆண்டுகள்")}</b>
					<p>
						{c.area[l]}
						<br />
						<a href={tel}>{c.phone}</a>
						<br />
						<a href={c.url}>BVS Construction · {c.url}</a>
					</p>
					<div className="choices">
						<a className="btn solid" href={tel}>
							{t("Call now", "அழைக்க")}
						</a>
						<a
							className="btn"
							href={
								wa +
								encodeURIComponent(
									t(
										"Hello Balu, I’d like a consultation.",
										"வணக்கம் பாலு, ஆலோசனை தேவை.",
									),
								)
							}
						>
							WhatsApp
						</a>
						<button type="button" onClick={() => copy(c.phone)}>
							{t("Copy phone", "எண் நகல்")}
						</button>
						<button
							type="button"
							onClick={async () => {
								if (navigator.share) {
									try {
										await navigator.share({ title: c.brand, url });
										say(t("Shared", "பகிரப்பட்டது"));
									} catch {
										say(t("Share closed", "பகிர்வு மூடப்பட்டது"));
									}
								} else copy(url);
							}}
						>
							{t("Share card", "அட்டையைப் பகிர")}
						</button>
						<a download className="btn" href="/BVS.vcf">
							{t("Save contact", "தொடர்பைச் சேமிக்க")}
						</a>
						<a download className="btn" href={l ? "/BVS-ta.pdf" : "/BVS.pdf"}>
							{t("Portfolio", "கையேடு")}
						</a>
					</div>
					<output>{note}</output>
				</div>
				<div>
					<img
						className="rise"
						key={qr}
						width="195"
						src={`/${["card", "wa", "website", "guide"][qr]}.png`}
						alt={t("Scan selected QR code", "தேர்ந்தெடுத்த QR குறியீடு")}
					/>
					<label>
						{t("Scan to open", "ஸ்கேன் செய்யவும்")}
						<select value={qr} onChange={(e) => pick(+e.target.value)}>
							{[
								t("Visiting card", "தொடர்பு அட்டை"),
								"WhatsApp",
								t("Website", "இணையதளம்"),
								t("English PDF", "ஆங்கிலக் கையேடு"),
							].map((x, i) => (
								<option key={x} value={i}>
									{x}
								</option>
							))}
						</select>
					</label>
				</div>
			</div>
		</section>
	);
}
export function FAQ() {
	const t = useText();
	return (
		<section className="wrap split" id="faq">
			<h2>{t("Common questions", "பொதுவான கேள்விகள்")}</h2>
			<div>
				{[
					[
						"Where do you build?",
						"Full construction is available in Virudhachalam and surrounding areas. Confirm your site with Balu.",
						"எங்கு வீடு கட்டுகிறீர்கள்?",
						"விருத்தாசலம் மற்றும் சுற்றுவட்டாரத்தில். உங்கள் இடத்தை பாலுவிடம் உறுதி செய்யவும்.",
					],
					[
						"Can I start without a plan?",
						"Yes. Use Quick enquiry with your name and a short note.",
						"வரைபடம் இல்லாமல் தொடங்கலாமா?",
						"ஆம். விரைவு விசாரணையில் பெயரையும் தேவைகளையும் எழுதுங்கள்.",
					],
					[
						"How does online planning work?",
						"Share dimensions, facing, room needs and sketches. Preliminary guidance needs professional review before construction.",
						"இணையவழித் திட்டமிடல் எப்படி?",
						"மனை அளவு, திசை, அறைகள், வரைபடம் பகிரவும். கட்டும் முன் நிபுணரின் ஆய்வு அவசியம்.",
					],
					[
						"Can I discuss Vastu or materials?",
						"Yes. Describe preferences in the Design step.",
						"வாஸ்து அல்லது பொருட்கள் பற்றிப் பேசலாமா?",
						"ஆம். வடிவமைப்புப் பகுதியில் குறிப்பிடுங்கள்.",
					],
					[
						"Can I plan multiple floors, parking or a lift?",
						"Include these in your detailed brief. Feasibility depends on the site, regulations and approved design.",
						"மேல்தளம், வாகன நிறுத்தம், மின்தூக்கி கேட்கலாமா?",
						"விரிவான படிவத்தில் சேர்க்கலாம். மனை, விதிகள், அனுமதி ஆகியவற்றைப் பொறுத்தது.",
					],
					[
						"Can you confirm the price now?",
						"A budget is a preference. A quotation needs a site and scope assessment.",
						"இப்போதே விலை சொல்ல முடியுமா?",
						"மனை மற்றும் வேலை விவரங்களை ஆய்வு செய்த பின்னரே மதிப்பிட முடியும்.",
					],
					[
						"How do I send drawings?",
						"Attach them directly in WhatsApp after reviewing the draft.",
						"வரைபடங்களை அனுப்புவது எப்படி?",
						"செய்தியைப் பார்த்தபின் வாட்ஸ்அப்பில் நேரடியாக இணைக்கவும்.",
					],
					[
						"Are these completed projects?",
						"These illustrations explain 16 construction stages. Download the portfolio above for an offline copy.",
						"இவை கட்டி முடித்த வீடுகளா?",
						"இவை 16 கட்டங்களை விளக்கும் மாதிரிகள் மட்டுமே. மேலே கையேட்டைப் பதிவிறக்கலாம்.",
					],
				].map(([q, a, tq, ta]) => (
					<details key={q}>
						<summary>{t(q, tq)}</summary>
						<p>{t(a, ta)}</p>
					</details>
				))}
			</div>
		</section>
	);
}
