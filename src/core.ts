import { createContext, useContext } from "react";
import c from "./company.json";
export const Language = createContext(0);
export function useText() {
	const lang = useContext(Language);
	return (en: string, ta: string) => (lang ? ta : en);
}
export const tel = `tel:${c.phone.replaceAll(" ", "")}`;
export const wa = `https://wa.me/${tel.slice(5)}?text=`;
export const factors = [1, 1 / 0.09290304, 435.6, 2400, 43560];
export const units = [
	["Square feet", "சதுர அடி"],
	["Square metres", "சதுர மீட்டர்"],
	["Cents", "சென்ட்"],
	["Grounds", "கிரவுண்ட்"],
	["Acres", "ஏக்கர்"],
];
export type Values = Record<string, string>;
export function calc(v: Values) {
	const measured =
		+v.length > 0 &&
		+v.width > 0 &&
		!["Irregular", "Not sure yet"].includes(v.shape);
	const area = measured
		? +v.length * +v.width * (v.dim === "Metres" ? factors[1] : 1)
		: 0;
	const chosen =
		v.area === "Custom area"
			? Number(v.custom) *
				factors[
					Math.max(
						0,
						units.findIndex((x) => x[0] === v.unit),
					)
				]
			: parseFloat(v.area?.replaceAll(",", ""));
	return { area, chosen };
}
export function format(n: number) {
	return n.toLocaleString("en-IN", { maximumSignificantDigits: 6 });
}
