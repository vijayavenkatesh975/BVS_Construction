import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
const pages = [
	[
		["Name"],
		["Phone"],
		["Construction location"],
		["Service", "Full construction", "Consultancy"],
	],
	[
		["Plot dimensions (ft)"],
		["Land area (sq ft)"],
		["Required floors"],
		["Layout", "1BHK", "2BHK", "3BHK", "4BHK", "Custom"],
		["Property type", "Individual house", "Duplex", "Flat", "Renovation"],
	],
	[
		["Budget range"],
		["Vastu preference"],
		["Expected start"],
		["Additional notes"],
	],
];
export const phone = "+91 63840 16953",
	wa = "https://wa.me/916384016953?text=";
export default function Brief() {
	const [page, set] = useState(0);
	const [values, save] = useState<Record<string, string>>({});
	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				if (page < 2) {
					set(page + 1);
					return;
				}
				const text = [
					"Hello Balu, I would like to discuss my requirements with BVS Construction.",
					...pages
						.flat()
						.map(([k]) =>
							values[k]?.trim() ? `${k}: ${values[k].trim()}` : "",
						)
						.filter(Boolean),
				].join("\n");
				window.open(
					wa + encodeURIComponent(text),
					"_blank",
					"noopener,noreferrer",
				);
			}}
		>
			<strong aria-live="polite">
				0{page + 1} / 03　{" "}
				{["Contact details", "Your home", "Preferences (optional)"][page]}
			</strong>
			{pages[page].map(([k, ...opts]) => {
				const props = {
					id: k.replaceAll(" ", "-"),
					required: page !== 2,
					value: values[k] ?? "",
					onChange: (
						e: React.ChangeEvent<
							HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
						>,
					) => save({ ...values, [k]: e.target.value }),
				};
				return (
					<label key={k} htmlFor={k.replaceAll(" ", "-")}>
						{k}
						{opts.length ? (
							<select {...props}>
								<option value="">Choose…</option>
								{opts.map((o) => (
									<option key={o}>{o}</option>
								))}
							</select>
						) : k === "Additional notes" ? (
							<textarea maxLength={400} {...props} />
						) : (
							<input
								{...props}
								type={
									k === "Phone"
										? "tel"
										: k.startsWith("Land")
											? "number"
											: "text"
								}
								min="1"
								step="any"
								maxLength={80}
								pattern={
									k === "Phone"
										? String.raw`(?:\+91[ ]?)?(?:[0-9][ ]?){10}`
										: ".*\\S.*"
								}
								title={
									k === "Phone"
										? "10 digits, optionally prefixed with +91"
										: undefined
								}
							/>
						)}
					</label>
				);
			})}
			{page === 2 && (
				<label>
					Floor plan (optional)
					<input type="file" accept="image/*,.pdf" />
					<small>
						Attach your file manually in WhatsApp. This site saves no enquiries
						and uploads no files. Review your message there before sending.
					</small>
				</label>
			)}
			<div className="row">
				{page > 0 && (
					<button type="button" onClick={() => set(page - 1)}>
						Back
					</button>
				)}
				<button type="submit" className="solid">
					{page === 2 ? (
						<>
							WhatsApp
							<MessageCircle />
						</>
					) : (
						<>
							Continue
							<ArrowRight />
						</>
					)}
				</button>
			</div>
		</form>
	);
}
