import o from "./options.json";
import { units, type Values } from "./core";
type Choices = string[][];
export type Field = {
	id: string;
	label: string[];
	options?: Choices;
	kind?: string;
};
const opts = (s: string) => s.split("|").map((pair) => pair.split("/"));
const unsure = ["Not sure yet", "இன்னும் முடிவாகவில்லை"],
	help = ["Need guidance", "ஆலோசனை தேவை"],
	other = ["Other", "மற்றவை"];
const add = (s: string) => [...opts(s), help, unsure];
const f = (
	id: string,
	label: string,
	options?: Choices,
	kind?: string,
): Field => ({ id, label: label.split("/"), options, kind });
export const headings = opts(
	"Your details/உங்கள் விவரங்கள்|Service/சேவை|Your plot/மனை விவரம்|Building & floors/கட்டிடமும் தளங்களும்|Rooms/அறைகள்|Access & terrace/வாகன வசதியும் மொட்டை மாடியும்|Design/வடிவமைப்பு|Budget & timing/செலவும் காலமும்|Plans & notes/வரைபடமும் குறிப்புகளும்|Review/சரிபார்க்கவும்",
);
export const modes = opts(
	"Quick enquiry/விரைவு விசாரணை|Detailed brief/விரிவான தேவைகள்|Online planning/இணையவழித் திட்டமிடல்",
);
export const services = add(
	"Full construction/முழுக் கட்டுமானம்|Online floor plan/இணையவழி வீட்டுத் திட்டம்|Planning consultation/திட்ட ஆலோசனை|Construction consultation/கட்டுமான ஆலோசனை",
);
export function fields(v: Values): Field[][] {
	const multi = [
		"Residential apartment",
		"Multiple homes",
		"Rental units",
	].includes(v.building);
	const floors =
		multi ||
		v.building === "Duplex house" ||
		(v.floors && v.floors !== "Ground floor only");
	const odd = ["Irregular", "Not sure yet"].includes(v.shape);
	const rooms = [
		...o.ROOM_OPTS,
		...opts(
			"Main bedroom/முதன்மைப் படுக்கையறை|Children’s bedroom/குழந்தைகள் அறை|Dressing room/உடை மாற்றும் அறை|Open terrace/திறந்த மொட்டை மாடி|Garden/தோட்டம்",
		),
	];
	const files = opts(
		"PDF/PDF|Image/படம்|CAD/CAD|Sketch/கையால் வரைந்த படம்|Video/காணொளி|Other/மற்றவை",
	);
	const chips = (list: Choices, prefix: string) =>
		list.map((label, i) => ({ label, id: prefix + i, kind: "check" }));
	return [
		[
			f("name", "Name */பெயர் *"),
			f("phone", "Phone (optional)/தொலைபேசி (விருப்பம்)", undefined, "tel"),
			f(
				"method",
				"Contact by/தொடர்பு முறை",
				opts("WhatsApp/வாட்ஸ்அப்|Call/அழைப்பு|Either/ஏதேனும் ஒன்று"),
			),
			f(
				"language",
				"Preferred language/விருப்ப மொழி",
				opts("Tamil/தமிழ்|English/ஆங்கிலம்|Either/இரண்டும்"),
			),
			f("place", "Village, town or city/ஊர் அல்லது நகரம்"),
			f("district", "District/மாவட்டம்"),
			f("pin", "PIN code/அஞ்சல் குறியீடு"),
		],
		[
			f("service", "What service do you need?/என்ன சேவை தேவை?", services),
			...(v.service === "Full construction"
				? [f("site", "Site location */கட்டுமான இடம் *")]
				: []),
		],
		[
			f(
				"land",
				"Own the plot?/மனை உங்களுடையதா?",
				opts(
					"Yes/ஆம்|Purchase in progress/வாங்கி வருகிறேன்|Planning to buy/வாங்கத் திட்டம்|Undecided/முடிவாகவில்லை",
				),
			),
			f("condition", "Site condition/மனையின் நிலை", [
				...opts(
					"Vacant/காலி மனை|Existing building/கட்டிடம் உள்ளது|Partly built/பாதிக் கட்டிடம்|Needs preparation/தயார்படுத்த வேண்டும்",
				),
				other,
				unsure,
			]),
			f("road", "Road access/சாலை வசதி", [
				...opts("One side/ஒரு பக்கம்|Corner/மூலை மனை|Several sides/பல பக்கங்கள்"),
				unsure,
			]),
			f("shape", "Plot shape/மனை வடிவம்", [
				...opts("Rectangular/செவ்வகம்|Square/சதுரம்|Irregular/ஒழுங்கற்ற வடிவம்"),
				unsure,
			]),
			f("area", "Plot area/மனைப் பரப்பு", o.PLOT_AREA_PRESETS),
			...(v.area === "Custom area"
				? [
						f("custom", "Area value/பரப்பு அளவு", undefined, "number"),
						f("unit", "Area unit/பரப்பு அலகு", units),
					]
				: []),
			...(!odd
				? [
						f("length", "Length/நீளம்", undefined, "number"),
						f("width", "Width/அகலம்", undefined, "number"),
						f("dim", "Length unit/நீள அலகு", o.DIM_UNITS),
					]
				: [
						f(
							"sides",
							"Known sides or sketch details/பக்க அளவுகள் அல்லது வரைபட விவரம்",
						),
					]),
			f("face", "Facing/முகப்பு", o.FACING_OPTS),
			f("siteNotes", "Site notes/மனை குறிப்புகள்"),
		],
		[
			f("building", "Building type/கட்டிட வகை", [
				...o.BUILDING_TYPES,
				...opts(
					"Single storey/ஒரு தளம்|Multiple homes/பல வீடுகள்|Rental units/வாடகை வீடுகள்",
				),
			]),
			...(multi
				? [
						f("units", "Number of units/வீடுகளின் எண்ணிக்கை", undefined, "count"),
						f("each", "BHK per unit/ஒவ்வொரு வீட்டின் அறைகள்"),
					]
				: []),
			f("floors", "Floors/தளங்கள்", [
				...o.FLOOR_OPTS,
				...opts(
					"Parking below homes/கீழே வாகன நிறுத்தம்|Future expansion/பிற்கால விரிவாக்கம்",
				),
			]),
			...(floors
				? [
						f(
							"perFloor",
							"Rooms on each floor/தளம் வாரியாக அறைகள்",
							undefined,
							"notes",
						),
					]
				: []),
		],
		[
			f("bhk", "BHK/படுக்கையறைகள்", o.BHK_OPTS),
			f(
				"kitchen",
				"Kitchen/சமையலறை",
				add(
					"Standard/சாதாரணம்|Open/திறந்தது|Closed/தனி அறை|L-shaped/L வடிவம்|U-shaped/U வடிவம்|Parallel/இணையாக|With utility/பயன்பாட்டுப் பகுதியுடன்",
				),
			),
			...chips(rooms, "room").flatMap((x, i) =>
				v[x.id]
					? [
							x,
							f(
								`qty${i}`,
								`${x.label[0]} count/${x.label[1]} எண்ணிக்கை`,
								undefined,
								"count",
							),
						]
					: [x],
			),
		],
		[
			f("parking", "Parking/வாகன நிறுத்தம்", [
				...o.PARKING_OPTS,
				["Cars and bikes", "கார் மற்றும் இருசக்கரம்"],
			]),
			...(v.parking &&
			!["No parking required", "Not sure yet"].includes(v.parking)
				? [
						f("cars", "Cars/கார்கள்", undefined, "count"),
						f("bikes", "Two-wheelers/இருசக்கர வாகனங்கள்", undefined, "count"),
						f(
							"cover",
							"Parking style/நிறுத்தும் இடம்",
							opts("Covered/கூரையுடன்|Open/திறந்தவெளி"),
						),
					]
				: []),
			...(floors
				? [
						f("stairs", "Staircase/படிக்கட்டு", [
							...o.STAIR_OPTS,
							help,
							...(multi ? [["Common staircase", "பொதுப் படிக்கட்டு"]] : []),
						]),
						f("lift", "Lift/மின்தூக்கி", [
							...o.REQ_BOOL_OPTS,
							help,
							["Future provision", "பிற்கால வசதி"],
						]),
					]
				: []),
			f(
				"terrace",
				"Terrace/மொட்டை மாடி",
				add(
					"Open/திறந்தது|Utility/பயன்பாட்டுப் பகுதி|Garden/தோட்டம்|Future expansion/விரிவாக்கம்|Partial/பகுதி மட்டும்|No preference/விருப்பம் இல்லை",
				),
			),
		],
		[
			f("vastu", "Vastu/வாஸ்து", [...o.VASTU_OPTS, help]),
			f("vastuNotes", "Vastu notes/வாஸ்து குறிப்புகள்"),
			f(
				"style",
				"Exterior/வெளித்தோற்றம்",
				add(
					"Modern/நவீனம்|Contemporary/இன்றைய பாணி|Traditional/பாரம்பரியம்|Minimal/எளிமை|Premium bungalow/உயர்தர பங்களா|Economical/சிக்கனமானது|Reference image/மாதிரிப் படம்",
				),
			),
			f(
				"finish",
				"Finish/தர விருப்பம்",
				add(
					"Budget/சிக்கனம்|Standard/சாதாரணம்|Premium/உயர்தரம்|Custom/தனிப்பட்ட விருப்பம்",
				),
			),
			f(
				"material",
				"Flooring, doors, windows, paint, kitchen and bath finishes/தரை, கதவு, சன்னல், வண்ணம், சமையல் மற்றும் குளியலறை விருப்பங்கள்",
				undefined,
				"notes",
			),
		],
		[
			f("budget", "Preferred budget/எதிர்பார்க்கும் செலவு", [
				...o.BUDGET_OPTS,
				unsure,
			]),
			...(v.budget === "Custom budget"
				? [f("amount", "Custom budget/செலவுத் தொகை")]
				: []),
			f("start", "Preferred start/தொடங்க விரும்பும் நேரம்", o.TIMELINE_OPTS),
		],
		[
			f(
				"drawing",
				"Existing plan/தற்போதைய வரைபடம்",
				add(
					"Approved/அங்கீகரிக்கப்பட்டது|Preliminary/முதற்கட்டம்|Sketch/கை வரைபடம்|Reference photo/மாதிரிப் படம்|None/இல்லை|Need planning/திட்டமிடல் தேவை",
				),
			),
			...chips(files, "file"),
			f("notes", "Other requirements/கூடுதல் தேவைகள்", undefined, "notes"),
		],
		[],
	].map((group) =>
		group.flatMap((x) =>
			/^(Other|Custom|Custom parking requirements)$/.test(v[x.id])
				? [x, f(`${x.id}Extra`, "Specify/விவரம்")]
				: [x],
		),
	);
}
