import { wa } from "./core";
import { useRef, useState } from "react";
type Media = {
	src: string;
	caption: string;
	stage?: number;
	phase?: "before" | "after" | "progress";
} & ({ type: "photo" } | { type: "video"; poster: string });
export type Project = {
	id: string;
	name: string;
	location?: string;
	description?: string;
	areaType?: string;
	terrace?: string;
	parking?: string;
	lift?: string;
	stairs?: string;
	exterior?: string;
	palette?: string[];
	status?: string;
	type: string;
	bhk?: number;
	floors?: number;
	sqFt?: number;
	media: Media[];
};
export function Gallery({ projects }: { projects: Project[] }) {
	const modal = useRef<HTMLDialogElement>(null);
	const [item, set] = useState<Media>();
	const [type, filter] = useState("");
	const [saved, save] = useState<string[]>(() =>
		JSON.parse(localStorage.bvsSaved || "[]"),
	);
	const [only, limit] = useState(false);
	if (!projects.some((p) => p.media.length)) return null;
	return (
		<section>
			<label>
				Project type
				<select value={type} onChange={(e) => filter(e.target.value)}>
					<option value="">All</option>
					{Array.from(new Set(projects.map((p) => p.type))).map((x) => (
						<option key={x}>{x}</option>
					))}
				</select>
			</label>
			<button type="button" aria-pressed={only} onClick={() => limit(!only)}>
				Shortlist
			</button>
			{projects
				.filter(
					(p) =>
						p.media.length &&
						(!type || p.type === type) &&
						(!only || saved.includes(p.id)),
				)
				.map((p) => (
					<article key={p.id} id={`project-${p.id}`}>
						<h3>{p.name}</h3>
						{[
							p.type,
							p.location,
							p.status,
							p.bhk && `${p.bhk} BHK`,
							p.floors && `${p.floors} floors`,
							p.sqFt && `${p.sqFt} sq ft`,
							p.areaType,
							p.terrace,
							p.parking,
							p.lift,
							p.stairs,
						]
							.filter(Boolean)
							.join(" · ")}
						<details>
							<summary>Project details</summary>
							{p.description}
							<p>
								{p.exterior} {p.palette?.join(", ")}
							</p>
						</details>
						<button
							type="button"
							aria-pressed={saved.includes(p.id)}
							onClick={() => {
								const next = saved.includes(p.id)
									? saved.filter((id) => id !== p.id)
									: [...saved, p.id];
								save(next);
								localStorage.bvsSaved = JSON.stringify(next);
							}}
						>
							Favourite
						</button>
						<button
							type="button"
							onClick={() => {
								const url = `${location.origin}/#project-${p.id}`;
								if (navigator.share)
									navigator.share({ url, title: p.name }).catch(() => {});
								else navigator.clipboard.writeText(url);
							}}
						>
							Share
						</button>
						<a
							href={
								wa +
								encodeURIComponent(
									`Please advise on a home similar to ${p.name}`,
								)
							}
						>
							Similar home
						</a>
						{p.media.map((m) => (
							<button
								type="button"
								key={m.src}
								onClick={() => {
									set(m);
									modal.current?.showModal();
								}}
							>
								<img
									loading="lazy"
									width="96"
									src={m.type === "photo" ? m.src : m.poster}
									alt=""
								/>
								{m.caption} {m.stage && `Stage ${m.stage}`}
							</button>
						))}
					</article>
				))}
			<dialog
				ref={modal}
				style={{
					width: "100vw",
					height: "100dvh",
					maxWidth: "100%",
					maxHeight: "100%",
				}}
				onClose={() => set(undefined)}
			>
				<button type="button" onClick={() => modal.current?.close()}>
					Close
				</button>
				{item &&
					(item.type === "photo" ? (
						<img width="100%" src={item.src} alt={item.caption} />
					) : (
						<video width="100%" controls poster={item.poster} src={item.src}>
							<track kind="captions" src={`${item.src}.vtt`} />
						</video>
					))}
			</dialog>
		</section>
	);
}
