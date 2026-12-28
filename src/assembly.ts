// World coordinates: x across the frontage, y toward the street, z above grade.
type Point = [number, number, number];
const clamp = (v: number) => Math.max(0, Math.min(1, v));
function ease(v: number) {
	const u = clamp(v);
	return u * u * (3 - 2 * u);
}
export function draw(
	canvas: HTMLCanvasElement,
	p: number,
	spatial: boolean,
	blue: boolean,
) {
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	const c = ctx,
		d = Math.min(2, devicePixelRatio),
		w = canvas.clientWidth,
		h = canvas.clientHeight;
	if (!w || !h) return;
	if (
		canvas.width !== Math.round(w * d) ||
		canvas.height !== Math.round(h * d)
	) {
		canvas.width = Math.round(w * d);
		canvas.height = Math.round(h * d);
	}
	c.setTransform(d, 0, 0, d, 0, 0);
	c.clearRect(0, 0, w, h);
	const stage = (n: number) => ease(p - n + 1);
	const angle = spatial ? 0.49 + 0.19 * Math.sin(p * 0.88) : 0;
	const pitch = spatial
		? 0.48 +
			0.34 * (1 - stage(5)) +
			0.31 * Math.exp(-((p - 8) ** 2) / 2) -
			0.22 * stage(13) +
			0.16 * stage(15)
		: 0;
	const co = Math.cos(angle),
		si = Math.sin(angle),
		cp = Math.cos(pitch),
		sp = Math.sin(pitch);
	const scale =
		Math.min(w / (spatial ? 650 : 515), h / (spatial ? 560 : 365)) *
		(1 + 0.07 * Math.sin(p * 0.9) ** 2);
	const focus = 15 + 71 * stage(5) + 12 * stage(9);
	function project([x, y, z]: Point): [number, number] {
		x -= 180;
		y -= 105;
		return [
			w * 0.49 + scale * (x * co - y * si),
			h * 0.49 + scale * ((x * si + y * co) * sp - (z - focus) * cp),
		];
	}
	function path(points: Point[], color: string, line = 0.55) {
		c.beginPath();
		for (const point of points) c.lineTo(...project(point));
		if (points.length > 2) {
			c.closePath();
			c.fillStyle = blue ? "#e6f2f9" : color;
			c.fill();
		}
		c.strokeStyle = blue
			? "#18567a"
			: points.length === 2
				? color
				: "#283b4277";
		c.lineWidth = line;
		c.stroke();
	}
	function box(
		x: number,
		y: number,
		z: number,
		b: number,
		l: number,
		a: number,
		col = "#ccc5b6",
	) {
		if (a <= 0.001) return;
		const X = x + b,
			Y = y + l,
			Z = z + a;
		if (spatial) {
			path(
				[
					[X, y, z],
					[X, Y, z],
					[X, Y, Z],
					[X, y, Z],
				],
				col,
			);
			if (!blue)
				path(
					[
						[X, y, z],
						[X, Y, z],
						[X, Y, Z],
						[X, y, Z],
					],
					"#10243547",
				);
		}
		path(
			[
				[x, Y, z],
				[X, Y, z],
				[X, Y, Z],
				[x, Y, Z],
			],
			col,
		);
		if (spatial) {
			path(
				[
					[x, y, Z],
					[X, y, Z],
					[X, Y, Z],
					[x, Y, Z],
				],
				col,
			);
			if (!blue)
				path(
					[
						[x, y, Z],
						[X, y, Z],
						[X, Y, Z],
						[x, Y, Z],
					],
					"#ffffff39",
				);
		}
	}
	const steel = "#34434b",
		wood = "#ae6439",
		brick = "#c77b54",
		stone = "#dedbd0",
		white = "#faf6eb";
	c.save();
	c.shadowColor = "#192a3650";
	c.shadowBlur = 8;
	c.shadowOffsetY = 10;
	box(-34, -25, -54, 462, 305, 54, "#b69875");
	c.restore();
	for (let i = 0; i < 3; i++)
		path(
			[
				[-34, 280, -14 - i * 14],
				[428, 280, -14 - i * 14],
			],
			"#80644a",
		);
	const frame = stage(5),
		fill = stage(4),
		coat = stage(13),
		finish = stage(14);
	for (const y of [0, 194])
		for (const x of [0, 166, 338]) {
			if (!spatial && y === 0) continue;
			const depth = 36 * (1 - fill);
			if (depth > 0) {
				if (spatial) {
					const left = x - 19,
						right = x + 37,
						back = y - 16,
						front = y + 36;
					c.save();
					path(
						[
							[left, back, 0],
							[right, back, 0],
							[right, front, 0],
							[left, front, 0],
						],
						"#4b3727",
					);
					c.clip();
					path(
						[
							[left, back, 0],
							[right, back, 0],
							[right, back, -depth],
							[left, back, -depth],
						],
						"#805a3c",
					);
					path(
						[
							[left, back, 0],
							[left, front, 0],
							[left, front, -depth],
							[left, back, -depth],
						],
						"#9d7653",
					);
				} else box(x - 15, y, -depth, 48, 45, depth, "#57493c");
				box(x - 12, y - 9, -depth, 42, 40, stage(1) * 17, "#aaa9a3");
				if (spatial) c.restore();
			}
			for (const u of [3, 14])
				for (const v of [3, 14])
					box(x + u, y + v, -22, 2, 2, stage(1) * 54 + frame * 155, steel);
			for (let k = 0; k < 12; k++)
				box(x, y, 33 + k * 13, 18, 18, 1.5 * ease(frame * 12 - k), steel);
			box(x, y, -20, 18, 18, stage(2) * 49 + ease((p - 4.6) * 2) * 159, stone);
			if (p > 4 && p < 5)
				box(x - 2, y - 2, 28, 22, 22, 144 * Math.sin((p - 4) * Math.PI), wood);
		}
	for (const y of [0, 194]) box(0, y, 14, 356, 18, 15 * stage(2));
	for (const x of [0, 338]) box(x, 0, 14, 18, 212, 15 * stage(2));
	for (let i = 0; i < 4; i++)
		box(0, 0, i * 4, 356, 212, 4 * ease((p - 2) * 4 - i), brick);
	for (let i = 0; i < 4; i++)
		box(1, 1, 15 + i * 4, 354, 210, 4 * ease((p - 3) * 4 - i), "#b89364");
	box(-4, -4, 29, 364, 221, 5 * fill);
	const cut = 1 - stage(12) + stage(13);
	c.globalAlpha = 0.14 + 0.86 * cut;
	for (let j = 0; j < 19; j++) {
		const a = 7.8 * ease(j < 6 ? (p - 5) * 6 - j : (p - 6) * 13 - j + 6);
		if (!a) continue;
		const z = 34 + j * 8;
		for (let y = 0; y < 194; y += 24)
			if (j < 6 || j >= 15 || y < 48 || y >= 120)
				box(338, y, z, 18, 24, a, brick);
		for (const [l, r] of [
			[18, 166],
			[184, 338],
		]) {
			for (let x = l; x < r; x += 20) {
				if (j < 15 && ((x >= 58 && x < 118) || (x >= 204 && x < 324 && j >= 6)))
					continue;
				box(
					x,
					195,
					z,
					Math.min(20, r - x),
					17,
					a,
					(x + j) % 3 ? brick : "#b96040",
				);
			}
		}
	}
	box(0, 193, 154, 356, 21, 10 * ease((p - 6.65) * 4), stone);
	c.globalAlpha = 1;
	if (coat) {
		for (const [x, b, z, a] of [
			[0, 58, 34, 154],
			[118, 86, 34, 154],
			[324, 32, 34, 154],
			[204, 120, 34, 48],
			[58, 60, 154, 34],
			[204, 120, 154, 34],
		]) {
			box(x, 212, z, b, 4, a * coat, stone);
			box(x, 216, z, b, 1, a * finish, white);
		}
		box(356, 0, 34, 3, 212, 154 * coat, stone);
	}
	const slab = stage(9);
	box(-7, -7, 186, 370, 228, 5 * stage(8), wood);
	for (let i = 0; i < 23; i++)
		box(i * 16, 0, 192, 2, 214, ease((p - 7) * 23 - i) * 2, steel);
	for (let i = 0; i < 15; i++)
		box(0, i * 15, 194, 356, 2, ease((p - 7) * 15 - i) * 2, steel);
	box(-9, -9, 185, 374, 232, 16 * slab, stone);
	for (let i = 0; i < 16; i++)
		box(
			361,
			210 - i * 13,
			0,
			39,
			13,
			12.6 * (i + 1) * ease((p - 9) * 16 - i),
			stone,
		);
	for (const y of [-4, 210]) box(-4, y, 201, 364, 7, 23 * stage(11), white);
	for (const x of [-4, 353]) box(x, 3, 201, 7, 207, 23 * stage(11), white);
	if (cut < 1) {
		c.globalAlpha = 1 - cut;
		for (const [x, color] of [
			[38, "#c04915"],
			[200, "#0077a6"],
		] as const) {
			path(
				[
					[x, 218, 34],
					[x, 218, 174],
				],
				color,
				4,
			);
			path(
				[
					[x, 218, 174],
					[x + 85, 218, 174],
				],
				color,
				4,
			);
			path(
				[
					[x + 85, 218, 174],
					[x + 85, 218, 100],
				],
				color,
				4,
			);
			box(x + 80, 218, 94, 10, 5, 12, color);
		}
		c.globalAlpha = 1;
	}
	if (finish) {
		box(56, 217, 34, 64, 3, 120 * finish, steel);
		box(61, 220, 34, 54, 3, 115 * finish, wood);
		box(200, 218, 79, 128, 5, 78 * finish, steel);
		for (let i = 0; i < 4; i++)
			box(204 + 31 * i, 224, 84, 28, 2, 69 * finish, "#64828d");
		box(190, 215, 157, 146, 24, 8 * finish, white);
		box(17, 215, 170, 135, 43, 12 * finish, white);
		box(17, 247, 34, 11, 11, 136 * finish, white);
		for (let i = 0; i < 4; i++)
			box(32 + i * 4, 215, 8 * i, 115 - i * 8, 59 - i * 12, 8 * finish, stone);
	}
	const garden = stage(15);
	for (let i = 0; i < 6; i++) {
		const x = 175 + i * 30;
		box(x, 250, 0, 29, 24, 12 * garden, "#827666");
		box(x + 3, 253, 12, 24, 19, (i % 2 ? 24 : 17) * garden, "#718360");
	}
	if (garden) {
		for (let i = 0; i <= 16; i += 2)
			box(399, 222 - i * 13, 12.6 * i, 2, 2, 31 * garden, steel);
		path(
			[
				[400, 222, 31 * garden],
				[400, 14, 201.6 + 31 * garden],
			],
			steel,
			2,
		);
	}
}
