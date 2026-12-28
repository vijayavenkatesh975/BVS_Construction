import { draw } from "./assembly";
import { useText } from "./core";
import tamil from "./tamil.json";
import { useMotion } from "./motion";
import { useEffect, useRef, useState } from "react";
import {
	ArrowLeft,
	ArrowRight,
	RotateCcw,
	ScanLine,
	CheckCircle,
} from "lucide-react";
import stages from "./stages.json";

export default function Journey() {
	const track = useRef<HTMLElement>(null);
	const [step, set] = useState(0);
	const canvas = useRef<HTMLCanvasElement>(null);
	const [spatial, rotate] = useState(true);
	const position = useRef(0);
	const paint = useRef(() => {});
	const [blue, overlay] = useState(false);
	const [detail, toggle] = useState(false);
	const t = useText(),
		off = useMotion();
	const [pause, freeze] = useState(false);
	const [view, pick] = useState(0);
	const dialog = useRef<HTMLDialogElement>(null);
	const start = useRef(0);
	const [name, desc, check] = stages[step].map((s, i) => t(s, tamil[step][i]));
	const label = (i: number) => t(stages[i][0], tamil[i][0]);
	useEffect(() => {
		const el = canvas.current;
		if (!el) return;
		const render = () => draw(el, position.current, spatial, blue);
		paint.current = render;
		const observer = new ResizeObserver(render);
		observer.observe(el);
		render();
		return () => {
			observer.disconnect();
			paint.current = () => {};
		};
	}, [spatial, blue]);
	useEffect(() => {
		if (pause || off) return;
		let stopped = false;
		let dispose = () => {};
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((e) => e.isIntersecting)) return;
				observer.disconnect();
				Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
					([{ gsap }, { ScrollTrigger }]) => {
						if (stopped) return;
						gsap.registerPlugin(ScrollTrigger);
						const ctx = gsap.matchMedia();
						ctx.add(
							"(min-height: 720px) and (prefers-reduced-motion: no-preference)",
							() => {
								const trigger = ScrollTrigger.create({
									trigger: track.current,
									start: "top top",
									end: "bottom bottom",
									onUpdate: (self) => {
										position.current = self.progress * 15;
										paint.current();
										set(Math.round(position.current));
									},
								});
								position.current = trigger.progress * 15;
								paint.current();
								set(Math.round(position.current));
								return () => trigger.kill();
							},
						);
						dispose = () => ctx.revert();
					},
				);
			},
			{ rootMargin: "1200px" },
		);
		if (track.current) observer.observe(track.current);
		return () => {
			stopped = true;
			observer.disconnect();
			dispose();
		};
	}, [pause, off]);
	function go(n: number) {
		const el = track.current;
		if (!el) return;
		const distance = el.offsetHeight - innerHeight;
		if (
			!pause &&
			distance > 100 &&
			matchMedia(
				"(min-height:720px) and (prefers-reduced-motion:no-preference)",
			).matches
		)
			window.scrollTo({
				top: scrollY + el.getBoundingClientRect().top + (distance * n) / 15,
				behavior: "instant",
			});
		position.current = n;
		paint.current();
		set(n);
	}
	return (
		<>
			<section id="journey" ref={track} className={pause ? "manual" : ""}>
				<div className="sticky">
					<div className="wrap">
						<div className="row">
							<h2>{t("Construction journey", "கட்டுமானப் பயணம்")}</h2>
							<a href="#consultancy">{t("Skip animation", "தவிர்க்க")} ↓</a>
						</div>
						<progress
							value={step + 1}
							max="16"
							aria-label={t("Construction progress", "கட்டுமான முன்னேற்றம்")}
						/>
						<div className="scene">
							<div className="model grid">
								<canvas
									ref={canvas}
									role="img"
									aria-label={label(step)}
									style={{ visibility: detail ? "hidden" : "visible" }}
								/>
								{detail && (
									<img
										className="sectionView"
										src={`/${t("detail", "ta")}${step + 1}.svg`}
										alt={label(step)}
									/>
								)}
								<div className="dimensions">
									{[false, true].map((three) => (
										<button
											type="button"
											key={String(three)}
											aria-pressed={!detail && three === spatial}
											onClick={() => {
												toggle(false);
												rotate(three);
											}}
										>
											{three ? "3D" : "2D"}
										</button>
									))}
								</div>
								<button
									type="button"
									aria-pressed={detail}
									onClick={() => toggle(!detail)}
								>
									<ScanLine />
									{detail
										? t("House view", "வீடு")
										: t("Section detail", "வெட்டுத் தோற்றம்")}
								</button>
							</div>
							<div className="info">
								<select
									aria-label={t("Choose stage", "கட்டத்தைத் தேர்ந்தெடுக்க")}
									value={step}
									onChange={(e) => go(+e.target.value)}
								>
									{stages.map(([title], i) => (
										<option key={title} value={i}>
											{i + 1} / 16 · {label(i)}
										</option>
									))}
								</select>
								<div aria-live="polite">
									<h3 key={name} className="rise">
										{name}
									</h3>
									<p>{desc}</p>
									<div className="check">
										<CheckCircle />
										{check}
									</div>
								</div>
								<div className="row">
									<button
										type="button"
										disabled={!step}
										onClick={() => go(step - 1)}
									>
										<ArrowLeft />
										{t("Previous", "முந்தைய")}
									</button>
									{step === 15 ? (
										<a href="#consultancy" className="btn solid">
											{t("Consult", "ஆலோசனை")}
										</a>
									) : (
										<button
											type="button"
											className="solid"
											onClick={() => go(step + 1)}
										>
											{t("Next stage", "அடுத்து")}
											<ArrowRight />
										</button>
									)}
								</div>
							</div>
						</div>
						<div className="choices">
							<button
								type="button"
								aria-pressed={blue}
								onClick={() => {
									toggle(false);
									overlay(!blue);
								}}
							>
								{t("Blueprint", "வரைகோடு")}
							</button>
							<b>{Math.round(((step + 1) * 100) / 16)}%</b>
							<button type="button" onClick={() => go(0)}>
								<RotateCcw />
								{t("Replay", "மீண்டும்")}
							</button>
							{!off && (
								<button
									type="button"
									onClick={() => {
										freeze(!pause);
										requestAnimationFrame(() => {
											const el = track.current;
											if (el)
												window.scrollTo(
													0,
													scrollY +
														el.getBoundingClientRect().top +
														(pause
															? (Math.max(0, el.offsetHeight - innerHeight) *
																	step) /
																15
															: 0),
												);
										});
									}}
								>
									{pause ? t("Resume", "தொடர்க") : t("Pause", "நிறுத்து")}
								</button>
							)}
							<a href="#explorer">{t("All stages", "அனைத்தும்")} ↓</a>
						</div>
					</div>
				</div>
			</section>
			<section className="wrap block" id="explorer">
				<h2>{t("Stage explorer", "கட்டுமானக் கட்டங்கள்")}</h2>
				<p>
					{t(
						"This construction visualization is illustrative. Actual construction methods, dimensions, materials and sequence depend on site conditions, approved drawings and professional assessment. A qualified engineer must approve grades, depths and reinforcement details.",
						"இது விளக்கத்திற்கான மாதிரி. மனை ஆய்வு, அனுமதி பெற்ற வரைபடம் மற்றும் நிபுணர் ஆலோசனைப்படி முறை, அளவு, பொருள், வரிசை மாறும். கம்பி விவரம், ஆழம், தரம் ஆகியவற்றுக்கு பொறியாளர் ஒப்புதல் தேவை.",
					)}
				</p>
				<div className="rail">
					{stages.map(([title, d], i) => (
						<article key={title}>
							<b>{i + 1} / 16</b>
							<img
								loading="lazy"
								width="280"
								height="200"
								src={`/house${i + 1}.svg`}
								alt={label(i)}
							/>
							<h3>{label(i)}</h3>
							<p>{t(d, tamil[i][1])}</p>
							<button
								type="button"
								onClick={() => {
									pick(i);
									dialog.current?.showModal();
								}}
							>
								{t("View details", "விவரம்")}
							</button>
						</article>
					))}
				</div>
				<dialog
					ref={dialog}
					aria-label={label(view)}
					onTouchStart={(e) => {
						start.current = e.touches[0].clientX;
					}}
					onTouchEnd={(e) => {
						const dx = start.current - e.changedTouches[0].clientX;
						if (Math.abs(dx) > 45) pick((view + (dx > 0 ? 1 : 15)) % 16);
					}}
				>
					<div className="row">
						<h3>{label(view)}</h3>
						<button type="button" onClick={() => dialog.current?.close()}>
							{t("Close", "மூடு")}
						</button>
					</div>
					<img
						width="100%"
						src={`/${t("detail", "ta")}${view + 1}.svg`}
						alt={label(view)}
					/>
					<p>{t(stages[view][2], tamil[view][2])}</p>
					<div className="row">
						<button type="button" onClick={() => pick((view + 15) % 16)}>
							← {t("Previous", "பின்")}
						</button>
						<button type="button" onClick={() => pick((view + 1) % 16)}>
							{t("Next", "அடுத்து")} →
						</button>
					</div>
				</dialog>
			</section>
		</>
	);
}
