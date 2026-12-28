import { useEffect, useState } from "react";
const preference = matchMedia("(prefers-reduced-motion: reduce)");
export const motion = {
	duration: 460,
	ease: "cubic-bezier(.18,.78,.22,1)",
	threshold: 58,
};
export function useMotion() {
	const [off, set] = useState(preference.matches);
	useEffect(() => {
		const sync = () => set(preference.matches);
		preference.addEventListener("change", sync);
		return () => preference.removeEventListener("change", sync);
	}, []);
	return off;
}
