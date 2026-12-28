import { useContext, useState } from "react";
import {
	Language,
	calc,
	format,
	factors,
	units,
	useText,
	type Values,
} from "./core";
import { fields } from "./schema";
export function Results({ area }: { area: number }) {
	const l = useContext(Language);
	return (
		<div className="conversions">
			{units.map((u, i) => (
				<span key={u[0]}>
					<b>{format(area / factors[i])}</b> {u[l]}
				</span>
			))}
		</div>
	);
}
export function Plot({ v }: { v: Values }) {
	const t = useText();
	const { area, chosen } = calc(v);
	const ratio = Math.max(+v.width, +v.length);
	const w = (170 * +v.width) / ratio,
		h = (170 * +v.length) / ratio;
	const a = [
		"North",
		"North-East",
		"East",
		"South-East",
		"South",
		"South-West",
		"West",
		"North-West",
	].indexOf(v.face);
	const unit = v.dim === "Metres" ? t("m", "மீ") : t("ft", "அடி");
	return (
		<div className="plot">
			<svg
				viewBox="0 0 340 240"
				role="img"
				aria-label={t("Concept plot", "மனை மாதிரி")}
			>
				<defs>
					<marker
						id="tip"
						markerWidth="5"
						markerHeight="5"
						refX="5"
						refY="2.5"
						orient="auto-start-reverse"
					>
						<path d="M0 0L5 2.5L0 5" fill="#995023" />
					</marker>
				</defs>
				{area > 0 && (
					<g transform="translate(130,111)">
						<rect
							x={-w / 2}
							y={-h / 2}
							width={w}
							height={h}
							fill="#dae8de"
							stroke="#235359"
							strokeWidth="2"
						/>
						<path
							d={`M${-w / 2} ${-h / 2 - 7}h${w}`}
							stroke="#995023"
							markerStart="url(#tip)"
							markerEnd="url(#tip)"
						/>
						<path
							d={`M${-w / 2 - 7} ${-h / 2}v${h}`}
							stroke="#995023"
							markerStart="url(#tip)"
							markerEnd="url(#tip)"
						/>
						<text y={-h / 2 - 13}>
							{v.width} {unit}
						</text>
						<text transform="rotate(-90)" y={-w / 2 - 14}>
							{v.length} {unit}
						</text>
						{v.road === "One side" && (
							<>
								<rect
									x={-w / 2}
									y={h / 2 + 4}
									width={w}
									height="6"
									fill="#778792"
								/>
								<text y={h / 2 + 27}>{t("Road", "சாலை")}</text>
							</>
						)}
					</g>
				)}
				<g transform="translate(277 106)">
					<circle r="36" fill="none" stroke="#526770" />
					<text y="-44">{t("N", "வ")}</text>
					{a >= 0 && (
						<path
							style={{ transform: `rotate(${a * 45}deg)` }}
							fill="#a34c25"
							d="M0 -32L10 19L0 12L-10 19Z"
						/>
					)}
				</g>
			</svg>
			{area > 0 ? (
				<Results area={area} />
			) : (
				<p>
					{t(
						"Enter rectangular dimensions, or share a sketch for other shapes.",
						"செவ்வக அளவுகளை உள்ளிடவும். வேறு வடிவமெனில் வரைபடத்தைப் பகிரவும்.",
					)}
				</p>
			)}
			{chosen > 0 && <Results area={chosen} />}
			{area > 0 && chosen > 0 && Math.abs(area - chosen) > 0.01 && (
				<p role="status">
					{t(
						"Selected area differs from dimensions.",
						"பரப்பும் பக்க அளவுகளும் மாறுபடுகின்றன.",
					)}
				</p>
			)}
			<small>
				{t(
					"Illustrative only. Road shown at front if single-sided. Arrow shows facing from north. This is not an approved plan.",
					"விளக்கத்திற்கு மட்டும். ஒரு சாலை எனில் முன்புறம் காட்டப்படும். அம்பு வடக்கிலிருந்து முகப்புத் திசையைக் காட்டும். இது அங்கீகரிக்கப்பட்ட வரைபடம் அல்ல.",
				)}
			</small>
		</div>
	);
}
export default function Tools() {
	const l = useContext(Language),
		t = useText();
	const [v, set] = useState<Values>({
		length: "40",
		width: "30",
		face: "North",
		road: "One side",
	});
	const controls = fields(v)[2].filter((x) =>
		["length", "width", "face", "dim", "road", "shape"].includes(x.id),
	);
	const num = (id: string, label: string) => (
		<label key={id}>
			{label}
			<input
				type="number"
				min="0"
				value={v[id] || ""}
				onChange={(e) => set({ ...v, [id]: e.target.value })}
			/>
		</label>
	);
	return (
		<section className="wrap block" id="tools">
			<div className="eyebrow">BVS / {t("Planning", "திட்டமிடல்")}</div>
			<h2>{t("Customer tools", "பயனுள்ள கருவிகள்")}</h2>
			<div className="toolbox">
				<article>
					<h3>{t("Plot calculator", "மனை கணக்கீடு")}</h3>
					<div className="pair">
						{controls.map((x) =>
							x.options ? (
								<label key={x.id}>
									{x.label[l]}
									<select
										value={v[x.id]}
										onChange={(e) => set({ ...v, [x.id]: e.target.value })}
									>
										{x.options.map((o) => (
											<option key={o[0]} value={o[0]}>
												{o[l]}
											</option>
										))}
									</select>
								</label>
							) : (
								num(x.id, x.label[l])
							),
						)}
					</div>
					<Plot v={v} />
				</article>
				<div>
					<article>
						<h3>{t("Land converter", "நில அளவு மாற்றி")}</h3>
						<div className="pair">
							{num("value", t("Area", "பரப்பு"))}
							<label>
								{t("Unit", "அலகு")}
								<select onChange={(e) => set({ ...v, index: e.target.value })}>
									{units.map((u, i) => (
										<option key={u[0]} value={i}>
											{u[l]}
										</option>
									))}
								</select>
							</label>
						</div>
						<Results
							area={
								Math.max(0, Number(v.value || 0)) *
								factors[Number(v.index || 0)]
							}
						/>
					</article>
					<article>
						<h3>{t("Budget planning", "செலவுத் திட்டம்")}</h3>
						<div className="pair">
							{num("built", t("Built area (sq ft)", "கட்டிடப் பரப்பு (ச.அடி)"))}
							{num("rate", t("Your ₹ per sq ft", "ச.அடிக்கு உங்கள் விலை ₹"))}
						</div>
						<output>
							₹ {format(Math.max(0, +v.built || 0) * Math.max(0, +v.rate || 0))}
						</output>
						<small>
							{t(
								"Illustrative only. Ask for a site-specific quotation.",
								"உதாரணம் மட்டும். உங்கள் மனைக்கான மதிப்பீட்டைக் கேட்கவும்.",
							)}
						</small>
					</article>
					<details>
						<summary>{t("Planning checklist", "தயாரிப்புப் பட்டியல்")}</summary>
						{[
							"Land details",
							"Plans",
							"Rooms",
							"Floors",
							"Parking",
							"Budget",
							"Vastu",
							"Site visit",
							"Approvals",
							"Consultation",
						].map((s, i) => (
							<label key={s}>
								<input type="checkbox" />
								{t(
									s,
									[
										"மனை",
										"வரைபடம்",
										"அறைகள்",
										"தளங்கள்",
										"வாகன நிறுத்தம்",
										"செலவு",
										"வாஸ்து",
										"இடப் பார்வை",
										"அனுமதி",
										"ஆலோசனை",
									][i],
								)}
							</label>
						))}
					</details>
					<a className="btn" href="#consultancy">
						{t("Prepare a summary", "சுருக்கம் தயாரிக்க")}
					</a>
				</div>
			</div>
		</section>
	);
}
