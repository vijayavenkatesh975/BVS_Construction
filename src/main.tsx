import { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
	ArrowDown,
	ArrowUpRight,
	Download,
	Phone,
	MessageCircle,
	Menu,
	X,
	Moon,
	Sun,
	ChevronDown,
	House,
	Layers,
	Compass,
	MapPin,
} from "lucide-react";
import Journey from "./Journey";
import Enquiry from "./Enquiry";
import "./enquiry.css";
import Brief from "./Brief";
import { Language, useText, tel, wa } from "./core";
import { Experience, Card, FAQ } from "./home";
import Tools from "./Tools";
import c from "./company.json";
import "@fontsource-variable/noto-sans-tamil";
import "./style.css";
import "./premium.css";
const links = {
	home: "Home",
	about: "About",
	services: "Services",
	journey: "Construction Journey",
	consultancy: "Requirements",
	planning: "Online planning",
	tools: "Customer tools",
	portfolio: "Portfolio",
	faq: "FAQ",
	card: "Visiting card",
	contact: "Contact",
};
const tamilLinks = [
	"முகப்பு",
	"அறிமுகம்",
	"சேவைகள்",
	"கட்டுமானம்",
	"தேவைகள்",
	"இணைய ஆலோசனை",
	"கருவிகள்",
	"கையேடு",
	"கேள்விகள்",
	"தொடர்பு அட்டை",
	"தொடர்பு",
];
function Actions() {
	const t = useText();
	const chat =
		wa +
		encodeURIComponent(
			t(
				"Hello Balu, I would like to discuss my home.",
				"வணக்கம் பாலு, வீடு கட்டுவது பற்றிப் பேச விரும்புகிறேன்.",
			),
		);

	return (
		<div
			className="actions"
			onPointerMove={(e) => {
				if (e.pointerType !== "mouse") return;
				const a = (e.target as Element).closest("a");
				if (!a) return;
				const r = a.getBoundingClientRect();
				a.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.07}px ${(e.clientY - r.top - r.height / 2) * 0.12}px`;
			}}
			onPointerOut={(e) => {
				const a = (e.target as Element).closest("a");
				if (a) a.style.translate = "";
			}}
		>
			<a className="solid btn" href={chat}>
				<MessageCircle />
				WhatsApp
				<ArrowUpRight />
			</a>
			<a className="btn" href={tel}>
				<Phone />
				{t("Call Balu", "அழைக்க")}
			</a>
		</div>
	);
}
function Brand() {
	return (
		<a href="#home" className="brand">
			<img width="40" height="40" src="/mark.svg" alt="" />
			<span>
				BVS<small>Construction</small>
			</span>
		</a>
	);
}
function Nav({ lang, flip }: { lang: number; flip: () => void }) {
	const t = useText();
	const [dark, theme] = useState(localStorage.theme === "dark");
	const [menu, show] = useState(false);
	const [more, expand] = useState(false);
	const [active, set] = useState("home");
	const nav = useRef<HTMLElement>(null);
	useEffect(() => {
		document.documentElement.classList.toggle("dark", dark);
		localStorage.theme = dark ? "dark" : "light";
	}, [dark]);
	useEffect(() => {
		let anchor = scrollY;
		let reveal = 0;
		function scroll() {
			clearTimeout(reveal);
			reveal = window.setTimeout(
				() => nav.current?.classList.remove("hiddenNav"),
				650,
			);
			if (Math.abs(scrollY - anchor) > 48) {
				nav.current?.classList.toggle(
					"hiddenNav",
					scrollY > anchor &&
						scrollY > 160 &&
						!nav.current.querySelector("[aria-expanded=true]"),
				);
				anchor = scrollY;
			}
			const y = document.documentElement.scrollHeight - innerHeight;
			document.documentElement.style.setProperty(
				"--progress",
				`${(scrollY / y) * 100}%`,
			);
			nav.current?.classList.toggle("compact", scrollY > 60);
			set(
				scrollY >= y - 2
					? "contact"
					: Object.keys(links)
							.filter(
								(id) =>
									(document.getElementById(id)?.getBoundingClientRect().top ??
										Infinity) <
									innerHeight * 0.4,
							)
							.pop() || "home",
			);
		}
		function close(e: Event) {
			if (
				!nav.current?.contains(e.target as Node) ||
				(e as KeyboardEvent).key === "Escape"
			) {
				show(false);
				expand(false);
			}
		}
		scroll();
		window.addEventListener("scroll", scroll);
		document.addEventListener("pointerdown", close);
		document.addEventListener("keydown", close);
		return () => {
			clearTimeout(reveal);
			window.removeEventListener("scroll", scroll);
			document.removeEventListener("pointerdown", close);
			document.removeEventListener("keydown", close);
		};
	}, []);
	const items = Object.entries(links).map(([id, name], i) => (
		<a
			key={id}
			href={`#${id}`}
			aria-current={active === id ? "location" : undefined}
			onClick={() => {
				show(false);
				expand(false);
			}}
		>
			{lang ? tamilLinks[i] : name}
		</a>
	));
	return (
		<header ref={nav}>
			<Brand />
			<nav className={menu ? "open" : ""}>
				{items.slice(0, 5)}
				<button
					type="button"
					aria-expanded={more}
					onClick={() => expand(!more)}
				>
					{t("More", "மேலும்")}
					<ChevronDown />
				</button>
				<div className={`dropdown ${more ? "visible" : ""}`}>
					{items.slice(5)}
				</div>
			</nav>
			<button className="language" type="button" onClick={flip}>
				{lang ? "EN" : "தமிழ்"}
			</button>
			<button
				type="button"
				className="icon"
				aria-label={t("Toggle dark theme", "நிறம் மாற்று")}
				aria-pressed={dark}
				onClick={() =>
					"startViewTransition" in document &&
					!matchMedia("(prefers-reduced-motion:reduce)").matches
						? document.startViewTransition(() => {
								theme(!dark);
							})
						: theme(!dark)
				}
			>
				{dark ? <Sun /> : <Moon />}
			</button>
			<a className="btn solid" href="#contact">
				{t("Contact", "தொடர்பு")}
				<ArrowUpRight />
			</a>
			<button
				type="button"
				className="mobile icon"
				aria-expanded={menu}
				aria-label={t("Menu", "பட்டி")}
				onClick={() => show(!menu)}
			>
				{menu ? <X /> : <Menu />}
			</button>
		</header>
	);
}
function Site({ lang, flip }: { lang: number; flip: () => void }) {
	const t = useText();
	const [mode, change] = useState(0);
	const card = location.pathname.startsWith("/card");
	useEffect(() => {
		document.documentElement.lang = lang ? "ta" : "en";
		localStorage.lang = String(lang);
	}, [lang]);
	useEffect(() => {
		const observer = new IntersectionObserver((entries) => {
			for (const e of entries)
				if (e.isIntersecting) e.target.classList.add("in");
		});
		for (const el of document.querySelectorAll("article,form,.book,section h2"))
			observer.observe(el);
		if (location.hash)
			document.getElementById(location.hash.slice(1))?.scrollIntoView();
		return () => observer.disconnect();
	}, []);
	if (card)
		return (
			<main className="cardPage grid">
				<div className="wrap row">
					<a href="/">← BVS Construction</a>
					<button type="button" onClick={flip}>
						{lang ? "EN" : "தமிழ்"}
					</button>
				</div>
				<Card />
			</main>
		);
	return (
		<>
			<Nav lang={lang} flip={flip} />
			<main>
				<section id="home" className="grid">
					<div className="hero wrap">
						<div className="intro">
							<div className="eyebrow">
								<MapPin />
								{t("Virudhachalam, Tamil Nadu", "விருத்தாசலம், தமிழ்நாடு")}
							</div>
							<h1 lang="en">
								BVS
								<br />
								<b>
									Construction<span>.</span>
								</b>
							</h1>
							<p>
								{t(
									"From foundation to handover, plan your home with Balu.",
									"அடித்தளம் முதல் சாவி பெறும் வரை, பாலுவுடன் உங்கள் வீட்டைத் திட்டமிடுங்கள்.",
								)}{" "}
								<strong>
									{t("25+ years of experience.", "25+ ஆண்டுகள் அனுபவம்.")}
								</strong>
							</p>
							<a href="#consultancy" className="btn solid primary">
								{t("Tell us your requirements", "தேவைகளைப் பகிருங்கள்")}
								<ArrowUpRight />
							</a>
							<Actions />
						</div>
						<figure>
							<img
								src="/house16.svg"
								alt={t(
									"Concept home with roof terrace",
									"மொட்டை மாடியுடன் மாதிரி வீடு",
								)}
							/>
							<figcaption>
								{t("Fig. 01 / Concept residence", "01 / மாதிரி வீடு")}
							</figcaption>
						</figure>
						<a className="explore" href="#journey">
							<ArrowDown />
							{t("Explore the 16 stages", "16 கட்டங்களைப் பார்க்க")}
						</a>
					</div>
				</section>
				<section id="about" className="wrap split">
					<div>
						<div className="eyebrow">{t("Meet Balu", "பாலு அறிமுகம்")}</div>
						<Experience />
					</div>
					<div>
						<h2>{t("Years of experience", "ஆண்டுகள் அனுபவம்")}</h2>
						<p>
							{t(
								"Balu is the builder at BVS Construction. Start with your plot, your priorities and your budget. Discuss plans, costs and each stage before work begins.",
								"BVS Construction கட்டுநர் பாலுவிடம் உங்கள் மனை, தேவைகள், செலவுத் திட்டம் பற்றிப் பேசுங்கள். பணிக்கு முன் ஒவ்வொரு கட்டத்தையும் அறியுங்கள்.",
							)}
						</p>
						<b>{c.area[lang]}</b>
					</div>
				</section>
				<section id="services" className="wrap">
					<div className="eyebrow">{t("Services", "சேவைகள்")}</div>
					<h2>{t("Where shall we start?", "எங்கிருந்து தொடங்கலாம்?")}</h2>
					<div className="cards">
						{[House, Compass, Layers].map((Icon, i) => (
							<article key={links[(["home", "about", "services"] as const)[i]]}>
								<Icon />
								<h3>
									{
										[
											t("Full construction", "முழுக் கட்டுமானம்"),
											t("Online floor planning", "இணையவழித் திட்டம்"),
											t("Consultation", "ஆலோசனை"),
										][i]
									}
								</h3>
								<p>
									{
										[
											t(
												"Discuss your plot, site assessment, plans and estimate before construction, finishing and handover.",
												"மனை ஆய்வு, திட்டம், மதிப்பீடு முதல் கட்டுமானம், ஒப்படைப்பு வரை பேசலாம்.",
											),
											t(
												"Share your dimensions, room ideas, parking and reference plans.",
												"அளவு, அறைகள், வாகன நிறுத்தம், மாதிரி வரைபடம் பகிருங்கள்.",
											),
											t(
												"Explore materials, layout, budget and future expansion.",
												"பொருட்கள், அமைப்பு, செலவு, எதிர்கால விரிவாக்கம் பற்றி அறியுங்கள்.",
											),
										][i]
									}
								</p>
								<button
									className="btn"
									type="button"
									onClick={() => {
										change([0, 2, 0][i]);
										location.hash = "consultancy";
									}}
								>
									{t("Get started", "தொடங்க")}
									<ArrowUpRight />
								</button>
							</article>
						))}
					</div>
				</section>
				<Journey />
				<section id="consultancy" className="wrap block">
					<div className="eyebrow">
						{t("Customer requirements", "வாடிக்கையாளர் தேவைகள்")}
					</div>
					<h2>{t("Discuss your project", "உங்கள் வீட்டுத் தேவைகள்")}</h2>
					<p>
						{t(
							"Full construction around Virudhachalam is subject to site confirmation. Skip optional questions and review before sending.",
							"விருத்தாசலம் அருகே இடத்தை உறுதி செய்த பின் கட்டுமானம். விருப்பக் கேள்விகளைத் தவிர்த்து அனுப்பும் முன் சரிபார்க்கவும்.",
						)}
					</p>
					<div className="paths">
						{[
							t("Construction", "கட்டுமானம்"),
							t("Online planning", "இணையவழித் திட்டம்"),
							t("Request a callback", "அழைக்கக் கோருக"),
							t("Guided brief & PDF", "வழிகாட்டி & PDF"),
						].map((label, i) => (
							<button
								type="button"
								key={label}
								aria-pressed={mode === [0, 2, 4, 5][i]}
								onClick={() => change([0, 2, 4, 5][i])}
							>
								{label}
							</button>
						))}
					</div>
					{mode === 5 ? (
						<Wizard />
					) : (
						<>
							<p>
								{mode === 4
									? t(
											"Choose when Balu can call you.",
											"பாலு உங்களை அழைக்க ஏற்ற நேரத்தைக் குறிப்பிடவும்.",
										)
									: t(
											"Only your name and project location are required.",
											"பெயரும் திட்ட இடமும் மட்டும் அவசியம்.",
										)}{" "}
								{t(
									"Drafts stay in this tab until you close it. Attach files directly in WhatsApp.",
									"இந்தத் தாவலை மூடும் வரை வரைவு இருக்கும். கோப்புகளை வாட்ஸ்அப்பில் இணைக்கவும்.",
								)}
							</p>
							<Enquiry
								key={mode}
								mode={mode}
								planning={mode === 2}
								t={t}
								lang={lang}
								inquiry={
									mode === 4
										? t(
												"Hello Balu, please call me about my project.",
												"வணக்கம் பாலு, எனது திட்டம் குறித்து என்னை அழைக்கவும்.",
											)
										: mode === 2
											? t(
													"Hello Balu, I would like to discuss online floor planning with BVS Construction.",
													"வணக்கம் பாலு, இணையவழி வீட்டு வரைபடம் குறித்து பேச விரும்புகிறேன்.",
												)
											: t(
													"Hello Balu, I would like to discuss construction with BVS Construction.",
													"வணக்கம் பாலு, வீடு கட்டுவது குறித்து பேச விரும்புகிறேன்.",
												)
								}
								wa={(msg) => wa + encodeURIComponent(msg)}
							/>
						</>
					)}
				</section>
				<section id="planning" className="wrap split">
					<h2>{t("Online planning", "இணைய ஆலோசனை")}</h2>
					<div>
						<p>
							{t(
								"Discuss your plot from anywhere. Bring a sketch or describe your rooms. Preliminary guidance requires professional approval before building.",
								"எங்கிருந்தும் உங்கள் வரைபடம் அல்லது அறைத் தேவைகளைப் பகிரலாம். கட்டும் முன் நிபுணர் ஒப்புதல் அவசியம்.",
							)}
						</p>
						<button
							className="btn"
							type="button"
							onClick={() => {
								change(2);
								location.hash = "consultancy";
							}}
						>
							{t("Start online planning", "திட்டமிடத் தொடங்க")}
						</button>
					</div>
				</section>
				<Tools />
				<section id="portfolio" className="wrap split">
					<div className="book">
						<Brand />
						<strong>{t("Residential guide", "வீடு கட்டும் வழிகாட்டி")}</strong>
						<img src={t("/detail16.svg", "/ta16.svg")} alt="" />
					</div>
					<div>
						<div className="eyebrow">
							{t("Illustrated portfolio", "விளக்கக் கையேடு")}
						</div>
						<h2>{t("From plot to keys", "மனை முதல் சாவி வரை")}</h2>
						<p>
							{t(
								"Our project portfolio is being prepared. Explore 16 illustrated stages and discuss your own requirements with Balu.",
								"பணித்தொகுப்பு தயாராகிறது. 16 மாதிரிக் கட்டங்களைப் பார்த்து உங்கள் தேவைகளை பாலுவிடம் பகிருங்கள்.",
							)}
						</p>
						<div className="choices">
							{["English", "தமிழ்"].map((x, i) => (
								<a
									key={x}
									className="btn solid"
									download
									href={i ? "/BVS-ta.pdf" : "/BVS.pdf"}
								>
									<Download />
									{x} PDF
								</a>
							))}
						</div>
					</div>
				</section>
				<FAQ />
				<Card />
				<section id="contact" className="grid">
					<div className="wrap">
						<div className="eyebrow">
							{t("Contact Balu", "பாலுவைத் தொடர்புகொள்ள")}
						</div>
						<h2>{c.phone}</h2>
						<Actions />
						<div className="choices">
							<button type="button" onClick={() => {change(4);location.hash="consultancy"}}>
								{t("Request a callback", "அழைக்கக் கோருக")}
							</button>
							<a href="/card/">{t("Visiting card", "தொடர்பு அட்டை")}</a>
							<a href="#consultancy">{t("Enquire", "விசாரிக்க")}</a>
						</div>
					</div>
				</section>
			</main>
			<footer className="wrap row">
				<Brand />
				{c.area[lang]}
				<a href="#home">{t("Top", "மேலே")} ↑</a>
			</footer>
			<aside>
				<a
					href={wa + encodeURIComponent(t("Hello Balu", "வணக்கம் பாலு"))}
					aria-label="WhatsApp"
				>
					<MessageCircle />
				</a>
				<a href={tel} aria-label={t("Call", "அழைக்க")}>
					<Phone />
				</a>
				<a href="#consultancy" aria-label={t("Requirements", "தேவைகள்")}>
					<House />
				</a>
			</aside>
		</>
	);
}
function App() {
	const [lang, set] = useState(localStorage.lang === "1" ? 1 : 0);
	return (
		<Language.Provider value={lang}>
			<Site lang={lang} flip={() => set(1 - lang)} />
		</Language.Provider>
	);
}
createRoot(document.getElementById("root") as HTMLElement).render(<App />);

function Wizard() {
	const [mode, change] = useState(0);
	return <Brief mode={mode} change={change} />;
}
