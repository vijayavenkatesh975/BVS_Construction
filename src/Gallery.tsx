import { useRef, useState } from "react";
type Media = { src: string; caption: string; stage?: number } & (
	| { type: "photo" }
	| { type: "video"; poster: string }
);
export type Project = {
	name: string;
	type: string;
	bhk: number;
	floors: number;
	sqFt: number;
	media: Media[];
};
export function Gallery({ projects }: { projects: Project[] }) {
	const modal = useRef<HTMLDialogElement>(null);
	const [item, set] = useState<Media>();
	if (!projects.some((p) => p.media.length)) return null;
	return (
		<section>
			{projects
				.filter((p) => p.media.length)
				.map((p) => (
					<article key={p.name}>
						<h3>{p.name}</h3>
						{p.type} · {p.bhk} BHK · {p.floors} floors · {p.sqFt} sq ft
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
