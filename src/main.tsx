import { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
	ArrowDown,
	ArrowUpRight,
	Copy,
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
import Brief, { phone, wa } from "./Brief";
import "./style.css";
const links = {
	home: "Home",
	about: "About",
	services: "Services",
	journey: "Construction Journey",
	consultancy: "Consultancy",
	portfolio: "Portfolio",
	faq: "FAQ",
	contact: "Contact",
};
const chat =
	wa +
	encodeURIComponent(
		"Hello Balu, I would like to discuss a home with BVS Construction.",
	);
function Actions() {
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
				WhatsApp Balu
				<ArrowUpRight />
			</a>
			<a className="btn" href="tel:+916384016953">
				<Phone />
				Call Balu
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
function Nav() {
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
		function scroll() {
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
			window.removeEventListener("scroll", scroll);
			document.removeEventListener("pointerdown", close);
			document.removeEventListener("keydown", close);
		};
	}, []);
	const items = Object.entries(links).map(([id, name]) => (
		<a
			key={id}
			href={`#${id}`}
			aria-current={active === id ? "location" : undefined}
			onClick={() => {
				show(false);
				expand(false);
			}}
		>
			{name}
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
					More
					<ChevronDown />
				</button>
				<div className={`dropdown ${more ? "visible" : ""}`}>
					{items.slice(5)}
				</div>
			</nav>
			<button
				type="button"
				className="icon"
				aria-label="Toggle dark theme"
				aria-pressed={dark}
				onClick={() => theme(!dark)}
			>
				{dark ? <Sun /> : <Moon />}
			</button>
			<a className="btn solid" href="#contact">
				Contact
				<ArrowUpRight />
			</a>
			<button
				type="button"
				className="mobile icon"
				aria-expanded={menu}
				aria-label="Menu"
				onClick={() => show(!menu)}
			>
				{menu ? <X /> : <Menu />}
			</button>
		</header>
	);
}
const faq = [
	[
		"Where does BVS build?",
		"Full construction is available in Virudhachalam and surrounding areas, Tamil Nadu. Share your location to check consultation availability.",
	],
	[
		"What determines the cost?",
		"Site conditions, built-up area, floor count, materials and finishes all affect cost. Send your brief to discuss a site-specific estimate.",
	],
	[
		"Can I share an existing plan?",
		"Yes. Complete the brief and attach your plan directly in the WhatsApp conversation.",
	],
	[
		"Are these completed BVS homes?",
		"All visuals are educational concepts. For an actual build, use drawings approved for your site.",
	],
];
function App() {
	const [copy, status] = useState("Copy number");
	useEffect(() => {
		const observer = new IntersectionObserver((entries) => {
			for (const e of entries)
				if (e.isIntersecting) e.target.classList.add("in");
		});
		for (const el of document.querySelectorAll("article, form, .book"))
			observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return (
		<>
			<Nav />
			<main>
				<section id="home" className="grid">
					<div className="hero wrap">
						<div className="intro">
							<div className="eyebrow">
								<MapPin />
								Virudhachalam, Tamil Nadu
							</div>
							<h1>
								BVS
								<br />
								Construction<span>.</span>
							</h1>
							<p>
								Build your home with Balu.{" "}
								<strong>25+ years of experience</strong> in construction,
								serving Virudhachalam and surrounding areas.
							</p>
							<Actions />
						</div>
						<figure>
							<img
								src="/house17.svg"
								alt="Concept of a single-storey home with a shaded entrance and terrace"
							/>
							<figcaption>Fig. 01　/　Concept residence</figcaption>
						</figure>
						<a className="explore" href="#journey">
							<ArrowDown />
							Explore the 17 stages
						</a>
					</div>
				</section>
				<section id="about" className="wrap split">
					<div>
						<div className="eyebrow">About the builder</div>
						<h2>Meet Balu</h2>
					</div>
					<p>
						With 25+ years of construction experience, Balu is your contact at
						BVS Construction. Start with your plot, the rooms you need and what
						you’d like to spend. Discuss the work in stages before deciding how
						to proceed.
					</p>
				</section>
				<section id="services" className="wrap">
					<div className="eyebrow">Services</div>
					<h2>Building your home</h2>
					<div className="cards">
						{[House, Compass, Layers].map((Icon, i) => (
							<article key={["build", "plan", "site"][i]}>
								<Icon />
								<h3>
									{
										[
											"Residential construction",
											"Planning & consultation",
											"Site coordination",
										][i]
									}
								</h3>
								<p>
									{
										[
											"Full construction for homes in and around Virudhachalam.",
											"Discuss layouts, material choices and options for renovating an existing home.",
											"Ask about site supervision and coordination of structural work with your engineer.",
										][i]
									}
								</p>
							</article>
						))}
					</div>
					<p>
						Confirm service scope and availability with Balu before proceeding.
					</p>
				</section>
				<Journey />
				<div className="wrap notes">
					<p>
						Soil, methods and approved drawings determine the sequence. Material
						grades, depths, reinforcement schedules, spacing and structural
						decisions require project-specific approval by a qualified engineer.
					</p>
					<details>
						<summary>Construction glossary</summary>
						<p>
							PCC is plain cement concrete. Shuttering is temporary moulding for
							concrete. A plinth is the raised base of a building. A sill sits
							below a window and a lintel spans an opening. Curing maintains
							conditions for concrete or plaster to gain strength.
						</p>
					</details>
				</div>
				<section id="consultancy" className="wrap split">
					<div>
						<div className="eyebrow">Consultancy</div>
						<h2>
							Tell us about
							<br />
							your home
						</h2>
						<p>
							Prepare a brief in three steps, then review and send it to Balu on
							WhatsApp.
						</p>
					</div>
					<Brief />
				</section>
				<section id="portfolio" className="wrap split">
					<div className="book">
						<Brand />
						<strong>
							Residential
							<br />
							construction
						</strong>
						<img src="/detail17.svg" alt="Concept elevation" />
					</div>
					<div>
						<div className="eyebrow">Illustrated portfolio</div>
						<h2>Your construction guide</h2>
						<p>
							Take all 17 stages offline with labelled drawings, material checks
							and a checklist for your first conversation.
						</p>
						<a className="btn solid" download href="/BVS.pdf">
							<Download />
							Download PDF · 22 pages
						</a>
					</div>
				</section>
				<section id="faq" className="wrap split">
					<h2>Common questions</h2>
					<div>
						{faq.map(([q, a]) => (
							<details key={q}>
								<summary>{q}</summary>
								<p>{a}</p>
							</details>
						))}
					</div>
				</section>
				<section id="contact" className="grid">
					<div className="wrap">
						<div className="eyebrow">Contact Balu</div>
						<h2>{phone}</h2>
						<Actions />
						<button
							type="button"
							onClick={async () => {
								try {
									await navigator.clipboard.writeText(phone);
									status("Number copied");
								} catch {
									status("Select the number above to copy");
								}
							}}
						>
							<Copy />
							{copy}
						</button>
					</div>
				</section>
			</main>
			<footer className="wrap row">
				<Brand />
				Virudhachalam & surrounding areas, Tamil Nadu, India
				<a href="#home">Back to top ↑</a>
			</footer>
		</>
	);
}
createRoot(document.getElementById("root") as HTMLElement).render(<App />);
