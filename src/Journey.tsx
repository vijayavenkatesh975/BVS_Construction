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
	const [previous, remember] = useState(0);
	const [last, record] = useState(step);
	if (last !== step) {
		remember(last);
		record(step);
	}
	const [detail, toggle] = useState(false);
	const [name, desc, check, key] = stages[step];
	useEffect(() => {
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
									onUpdate: (self) => set(Math.round(self.progress * 16)),
								});
								set(Math.round(trigger.progress * 16));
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
	}, []);
	function go(n: number) {
		const el = track.current;
		if (!el) return;
		const distance = el.offsetHeight - innerHeight;
		if (
			distance > 100 &&
			matchMedia(
				"(min-height:720px) and (prefers-reduced-motion:no-preference)",
			).matches
		)
			window.scrollTo({
				top: scrollY + el.getBoundingClientRect().top + (distance * n) / 16,
				behavior: "instant",
			});
		set(n);
	}
	return (
		<section id="journey" ref={track}>
			<div className="sticky">
				<div className="wrap">
					<div className="row">
						<h2>Construction journey</h2>
						<button type="button" onClick={() => go(0)}>
							<RotateCcw />
							Replay
						</button>
					</div>
					<progress
						value={step + 1}
						max="17"
						aria-label="Construction progress"
					/>
					<div className="scene">
						<div className="model grid">
							<img
								aria-hidden="true"
								className="under"
								src={`/${detail ? "detail" : "house"}${previous + 1}.svg`}
								alt=""
							/>
							<img
								key={step + String(detail)}
								className={step > previous ? "assemble" : "reverse"}
								src={`/${detail ? "detail" : "house"}${step + 1}.svg`}
								alt={`Concept • ${key}`}
							/>
							<button
								type="button"
								aria-pressed={detail}
								onClick={() => toggle(!detail)}
							>
								<ScanLine />
								{detail ? "House view" : "Section detail"}
							</button>
						</div>
						<div className="info">
							<select
								aria-label="Choose stage"
								value={step}
								onChange={(e) => go(+e.target.value)}
							>
								{stages.map(([title], i) => (
									<option key={title} value={i}>
										Stage {String(i + 1).padStart(2, "0")} / 17 · {title}
									</option>
								))}
							</select>
							<div aria-live="polite">
								<h3>{name}</h3>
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
									Previous
								</button>
								<button
									type="button"
									className="solid"
									disabled={step === 16}
									onClick={() => go(step + 1)}
								>
									Next stage
									<ArrowRight />
								</button>
							</div>
						</div>
					</div>
					<small>
						Concept only · {key} · Sequence varies by site and design.
					</small>
				</div>
			</div>
		</section>
	);
}
