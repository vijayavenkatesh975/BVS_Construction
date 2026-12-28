export async function download(node: HTMLElement) {
	const [{ jsPDF }, { default: canvas }] = await Promise.all([
		import("jspdf"),
		import("html2canvas"),
	]);
	await document.fonts.ready;
	const pdf = new jsPDF();
	const page = document.createElement("div");
	page.className = "sheet";
	page.style.left = "0";
	page.style.zIndex = "-1";
	document.body.append(page);
	let count = 0;
	async function render() {
		const image = await canvas(page, {
			scale: 2,
			backgroundColor: "#ffffff",
			logging: false,
			ignoreElements: (el) => el.id === "root",
		});
		if (count++) pdf.addPage();
		pdf.addImage(
			image.toDataURL("image/png"),
			"PNG",
			13,
			12,
			184,
			(image.height / image.width) * 184,
			undefined,
			"FAST",
		);
		page.replaceChildren();
	}
	try {
		for (const block of Array.from(node.children)) {
			const copy = block.cloneNode(true) as HTMLElement;
			page.append(copy);
			if (page.offsetHeight > 995 && page.childElementCount > 1) {
				copy.remove();
				await render();
				page.append(copy);
			}
		}
		await render();
		pdf.save("BVS-requirements.pdf");
	} finally {
		page.remove();
	}
}
