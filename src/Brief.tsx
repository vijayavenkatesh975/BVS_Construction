import { useContext, useRef, useState } from "react";
import { Language, calc, format, wa, useText, type Values } from "./core";
import c from "./company.json";
import { fields, headings, modes, services } from "./schema";
import { Plot } from "./Tools";
import { MessageCircle, Download } from "lucide-react";
export default function Brief({
	mode,
	change,
}: {
	mode: number;
	change: (n: number) => void;
}) {
	const [at, set] = useState(0),
		[v, save] = useState<Values>({}),
		[draft, edit] = useState<string>(),
		[feedback, say] = useState("");
	const l = useContext(Language),
		t = useText(),
		paper = useRef<HTMLDivElement>(null);
	const [currentMode, trackMode] = useState(mode);
	if (currentMode !== mode) {
		trackMode(mode);
		set(0);
		edit(undefined);
		say("");
	}
	const data = mode === 2 ? { ...v, service: services[1][0] } : v;
	const groups = fields(data);
	const route =
		mode === 0
			? [0, 1, 8, 9]
			: mode === 2
				? [0, 2, 4, 3, 5, 6, 8, 7, 9]
				: headings.map((_, i) => i);
	const index = Math.min(at, route.length - 1),
		page = route[index];
	const pages = mode === 2 ? [...route, 1] : route;
	const { area } = calc(data);
	const sections = groups.map((group, i) => {
		const lines = group
			.filter((x) => data[x.id]?.trim())
			.map((x) =>
				x.kind === "check"
					? x.label[l]
					: x.label[l].replace(" *", "") +
						": " +
						(x.options?.find((o) => o[0] === data[x.id])?.[l] ?? data[x.id]),
			);
		if (
			i === 2 &&
			!["Irregular", "Not sure yet"].includes(data.shape) &&
			!data.dim &&
			(data.length || data.width)
		)
			lines.push(t("Length unit: Feet", "நீள அலகு: அடி"));
		if (i === 2 && data.area === "Custom area" && !data.unit)
			lines.push(t("Area unit: Square feet", "பரப்பு அலகு: சதுர அடி"));
		if (i === 2 && area > 0)
			lines.push(
				`${t("Rectangle (sq ft)", "செவ்வகம் (ச. அடி)")}: ${format(area)}`,
			);
		return pages.includes(i) && lines.length
			? [headings[i][l], ...lines].join("\n")
			: "";
	});
	const msg = [
		t(
			"Hello Balu, please advise on my requirements.",
			"வணக்கம் பாலு, என் தேவைகள் குறித்து ஆலோசனை வழங்கவும்.",
		),
		...sections.filter(Boolean),
	].join("\n\n");
	const move = (n: number) => {
		set(n);
		say("");
		document.getElementById("brief")?.scrollIntoView();
	};
	const reset = () => {
		save({});
		edit(undefined);
		move(0);
	};
	async function pdf() {
		if (!paper.current) return;
		try {
			say(t("Preparing…", "தயாராகிறது…"));
			await (await import("./export")).download(paper.current);
			say("");
		} catch (error) {
			console.error(error);
			say(
				t(
					"PDF failed. Copy your summary instead.",
					"PDF உருவாகவில்லை. சுருக்கத்தை நகலெடுக்கவும்.",
				),
			);
		}
	}
	return (
		<form
			id="brief"
			noValidate
			onSubmit={(e) => {
				e.preventDefault();
				if (page === 0 && !v.name?.trim())
					return say(t("Enter your name", "பெயரை உள்ளிடவும்"));
				if (
					page === 0 &&
					v.phone &&
					!/^([+]91)?[0-9]{10}$/.test(v.phone.replaceAll(" ", ""))
				)
					return say(
						t(
							"Enter 10 digits, optionally with +91",
							"10 இலக்கங்களை உள்ளிடவும். +91 சேர்க்கலாம்.",
						),
					);
				if (page === 0 && v.pin && !/^\d{6}$/.test(v.pin))
					return say(t("Use six digits for PIN", "அஞ்சல் குறியீடு ஆறு இலக்கங்கள்"));
				if (
					page === 1 &&
					data.service === "Full construction" &&
					!v.site?.trim()
				)
					return say(
						t("Please enter the site location", "கட்டுமான இடத்தை உள்ளிடவும்"),
					);
				if (!e.currentTarget.checkValidity())
					return say(t("Check the numeric inputs", "எண் மதிப்புகளை சரிபார்க்கவும்"));
				if (page !== 9) move(index + 1);
			}}
		>
			<div className="choices">
				{modes.map(([en, ta], i) => (
					<button
						type="button"
						key={en}
						aria-pressed={i === mode}
						onClick={() => {
							change(i);
							move(0);
							edit(undefined);
						}}
					>
						{t(en, ta)}
					</button>
				))}
			</div>
			<progress
				aria-label={t("Step", "படி")}
				value={index + 1}
				max={route.length}
			/>
			<h3 aria-live="polite">
				{index + 1} / {route.length}　{headings[page][l]}
			</h3>
			<div className="pair rise" key={page}>
				{groups[page].map((x) => {
					const id = x.id,
						field = {
							id: `brief-${id}`,
							value: data[id] ?? "",
							onChange: (
								e: React.ChangeEvent<
									HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
								>,
							) => {
								edit(undefined);
								save({ ...v, [id]: e.target.value });
							},
						};
					return (
						<label
							className={x.kind === "notes" ? "wide" : ""}
							key={id}
							htmlFor={field.id}
						>
							{x.kind === "check" && (
								<input
									type="checkbox"
									id={field.id}
									checked={!!v[id]}
									onChange={(e) => {
										edit(undefined);
										save({ ...v, [id]: e.target.checked ? "yes" : "" });
									}}
								/>
							)}
							{x.label[l]}
							{x.options ? (
								<select {...field}>
									<option value="">
										{id === "dim"
											? t("Feet", "அடி")
											: id === "unit"
												? t("Square feet", "சதுர அடி")
												: t("Choose…", "தேர்வு…")}
									</option>
									{x.options.map((o) => (
										<option value={o[0]} key={o[0]}>
											{o[l]}
										</option>
									))}
								</select>
							) : x.kind === "notes" ? (
								<textarea {...field} maxLength={500} />
							) : x.kind === "check" ? null : (
								<input
									{...field}
									maxLength={90}
									type={x.kind === "count" ? "number" : x.kind || "text"}
									min={x.kind === "count" ? 1 : 0.001}
									step={x.kind === "count" ? 1 : "any"}
									required={id === "name" || id === "site"}
								/>
							)}
						</label>
					);
				})}
			</div>
			{page === 2 && <Plot v={data} />}
			{page === 3 && (
				<p>
					{t(
						"Feasibility depends on site assessment, local rules and approved design.",
						"மனை ஆய்வு, உள்ளூர் விதிகள், அங்கீகரிக்கப்பட்ட திட்டத்தைப் பொறுத்தே சாத்தியம்.",
					)}
				</p>
			)}
			{page === 7 && (
				<p>
					{t(
						"Preferences only. Costs and dates need discussion.",
						"விருப்பங்கள் மட்டும். செலவும் தேதியும் பேசி முடிவு செய்யப்படும்.",
					)}
				</p>
			)}
			{page === 8 && (
				<p>
					{t(
						"Select available file types above. Attach files yourself in WhatsApp.",
						"கோப்பு வகைகளைத் தேர்வு செய்து வாட்ஸ்அப்பில் நீங்களே இணைக்கவும்.",
					)}
				</p>
			)}
			{page === 9 && (
				<>
					<div className="choices">
						{route.slice(0, -1).map((i, n) => (
							<button type="button" key={i} onClick={() => move(n)}>
								✎ {headings[i][l]}
							</button>
						))}
					</div>
					<label>
						{t("Edit WhatsApp draft", "வாட்ஸ்அப் செய்தியைத் திருத்தவும்")}
						<textarea
							rows={12}
							value={draft ?? msg}
							onChange={(e) => edit(e.target.value)}
						/>
					</label>
					<small>
						{t(
							"Only you can send this message. Attach files in WhatsApp. PDF uses form entries. Editing fields regenerates the draft.",
							"நீங்கள் அனுப்பினால் மட்டுமே செய்தி பகிரப்படும். கோப்புகளை வாட்ஸ்அப்பில் இணைக்கவும். படிவ விவரங்களே PDF இல் வரும். விவரங்களை மாற்றினால் செய்தி புதுப்பிக்கப்படும்.",
						)}
					</small>
					<div className="choices">
						<button
							type="button"
							onClick={() =>
								navigator.clipboard.writeText(draft ?? msg).then(
									() => say(t("Copied", "நகலெடுக்கப்பட்டது")),
									() =>
										say(
											t("Select and copy the text", "தேர்வு செய்து நகலெடுக்கவும்"),
										),
								)
							}
						>
							{t("Copy", "நகல்")}
						</button>
						<button type="button" onClick={pdf}>
							<Download />
							PDF
						</button>
						<button
							type="button"
							disabled={!(draft ?? msg).trim()}
							className="solid"
							onClick={() =>
								window.open(
									wa + encodeURIComponent(draft ?? msg),
									"_blank",
									"noopener,noreferrer",
								)
							}
						>
							<MessageCircle />
							WhatsApp
						</button>
					</div>
					<div className="sheet" ref={paper} aria-hidden="true">
						<div>
							<b>
								{c.brand} / {c.builder}
							</b>
							<br />
							{t("Customer requirements", "வாடிக்கையாளர் தேவைகள்")}
							<br />
							{c.phone} · {c.url}
						</div>
						{sections
							.filter(Boolean)
							.flatMap((s) =>
								s
									.split("\n")
									.map((line, position) => ({
										line,
										id: s.slice(0, 25) + position,
									})),
							)
							.map(({ line, id }) => (
								<div key={id}>{line}</div>
							))}
						{mode !== 0 && <Plot v={data} />}
						<div>
							<img width="112" src="/wa.png" alt="" />
							WhatsApp ·{" "}
							{t(
								"Requirements only. No quotation, approved plan or contract.",
								"தேவைகள் மட்டும். விலைப்புள்ளி, அங்கீகரித்த வரைபடம் அல்லது ஒப்பந்தம் அல்ல.",
							)}
						</div>
					</div>
				</>
			)}
			<p role="status">{feedback}</p>
			<div className="choices">
				{index > 0 && (
					<button type="button" onClick={() => move(index - 1)}>
						{t("Back", "பின்")}
					</button>
				)}
				<button type="button" onClick={reset}>
					{t("Reset", "மீட்டமை")}
				</button>
				{page !== 9 && (
					<button className="solid" type="submit">
						{page >= 2 && groups[page].every((x) => !v[x.id])
							? t("Skip / Next", "தவிர்த்து செல்க")
							: t("Continue", "தொடர்க")}
					</button>
				)}
			</div>
		</form>
	);
}
