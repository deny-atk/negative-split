// src/lib/art/icons.ts
var f = "fill=\"currentColor\" stroke=\"none\"";
var icons = {
	weapon: `<path ${f} d="M2 7h17v3h3v3h-9l-1 2H9l-2 4H3l2-6H2z"/>`,
	ammo: `<path ${f} d="M4 9l2-5 2 5v8H4zM10 9l2-5 2 5v8h-4zM16 9l2-5 2 5v8h-4zM4 19h4v2H4zM10 19h4v2h-4zM16 19h4v2h-4z"/>`,
	shield: `<path d="M4 4h16v9l-5 7H9l-5-7z"/><path ${f} d="M9 8h6v4l-2 3h-2l-2-3z"/>`,
	core: `<path d="M4 4h16v16H4z"/><path ${f} d="M9 9h6v6H9z"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>`,
	implant: `<path ${f} d="M9 2h6v5H9zM5 9h14v3H5z"/><path d="M8 12v9M16 12v9M12 12v5"/>`,
	medical: `<path ${f} d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>`,
	battery: `<path d="M3 7h15v10H3z"/><path ${f} d="M20 10h2v4h-2zM6 10h4v4H6zM11 10h2v4h-2z"/>`,
	key: `<path d="M3 5h8v8H3z"/><path d="M11 9h11M18 9v6M22 9v4"/><path ${f} d="M6 8h2v2H6z"/>`,
	file: `<path d="M4 3h11l5 5v13H4z"/><path ${f} d="M8 12h8v2H8zM8 16h5v2H8zM8 6h4v3H8z"/>`,
	ration: `<path d="M5 8h14v13H5z"/><path ${f} d="M8 2h8v4H8zM8 12h8v5H8z"/>`,
	tool: `<path ${f} d="M3 3h5v4l12 12-2 3L6 9H3z"/><path d="M15 3h6v6M9 15l-6 6"/>`,
	pack: `<path d="M5 8h14v13H5zM9 8V3h6v5"/><path ${f} d="M8 13h8v4H8z"/>`,
	credit: `<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path ${f} d="M8 9h8v2H8zM8 13h8v2H8z"/>`,
	weight: `<path ${f} d="M6 8h12l3 13H3z"/><path d="M9 8V3h6v5"/>`,
	upload: `<path d="M4 13v8h16v-8"/><path d="M12 17V3M7 8l5-5 5 5"/>`,
	download: `<path d="M4 13v8h16v-8"/><path d="M12 2v13M7 10l5 5 5-5"/>`,
	scan: `<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5"/><path ${f} d="M6 11h12v2H6z"/>`,
	target: `<circle cx="12" cy="12" r="7"/><path d="M12 1v6M12 17v6M1 12h6M17 12h6"/><path ${f} d="M11 11h2v2h-2z"/>`,
	lock: `<path ${f} d="M4 10h16v11H4z"/><path d="M8 10V3h8v7"/>`,
	unlock: `<path ${f} d="M4 10h16v11H4z"/><path d="M8 10V3h8v2"/>`,
	alert: `<path ${f} d="M9 2h6l-1 13h-4zM10 18h4v4h-4z"/>`,
	info: `<path ${f} d="M10 2h4v4h-4zM8 9h6v10h3v3H7v-3h3v-7H8z"/>`,
	check: `<path d="M3 12l6 7L21 5"/>`,
	close: `<path d="M4 4l16 16M20 4L4 20"/>`,
	plus: `<path d="M12 3v18M3 12h18"/>`,
	minus: `<path d="M3 12h18"/>`,
	left: `<path d="M15 3l-9 9 9 9"/>`,
	right: `<path d="M9 3l9 9-9 9"/>`,
	up: `<path d="M3 15l9-9 9 9"/>`,
	down: `<path d="M3 9l9 9 9-9"/>`,
	swap: `<path d="M3 8h17M15 3l5 5-5 5M21 16H4M9 11l-5 5 5 5"/>`,
	search: `<path d="M3 3h12v12H3z"/><path d="M15 15l7 7"/>`,
	settings: `<path d="M3 7h18M3 17h18"/><path ${f} d="M6 3h5v8H6zM14 13h5v8h-5z"/>`,
	mail: `<path d="M2 5h20v14H2zM2 6l10 8L22 6"/>`,
	chat: `<path d="M2 4h20v12H11l-5 5v-5H2z"/><path ${f} d="M6 9h3v2H6zM11 9h3v2h-3zM16 9h2v2h-2z"/>`,
	people: `<path ${f} d="M9 3h6v6H9zM7 11h10v10H7zM2 6h4v4H2zM18 6h4v4h-4zM1 12h4v7H1zM19 12h4v7h-4z"/>`,
	timer: `<path d="M5 3h14M5 21h14M7 3v4l10 10v4M17 3v4L7 17v4"/>`,
	drone: `<path ${f} d="M8 9h8v6H8zM11 15h2v5h-2z"/><path d="M2 5h7M15 5h7M5 5l4 5M19 5l-4 5"/>`,
	camo: `<path ${f} d="M3 3h4v4H3zM11 3h4v4h-4zM7 7h4v4H7zM15 7h4v4h-4zM3 11h4v4H3zM11 11h4v4h-4zM7 15h4v4H7zM15 15h4v4h-4z"/>`,
	sprint: `<path d="M10 4l8 8-8 8"/><path ${f} d="M2 5h5v2H2zM5 11h5v2H5zM2 17h5v2H2z"/>`,
	home: `<path d="M3 11l9-8 9 8v10H3z"/><path ${f} d="M10 14h4v7h-4z"/>`,
	calendar: `<path d="M3 5h18v16H3zM8 1v4M16 1v4"/><path ${f} d="M3 8h18v3H3zM12 14h5v4h-5z"/>`,
	clock: `<circle cx="12" cy="12" r="9"/><path d="M12 6v7h5"/>`,
	bell: `<path d="M5 17V9l3-5h8l3 5v8M2 17h20"/><path ${f} d="M9 19h6v3H9z"/>`,
	user: `<path ${f} d="M8 3h8v8H8zM4 13h16v8H4z"/>`,
	heart: `<path ${f} d="M3 4h6l3 3 3-3h6v8l-9 9-9-9z"/>`,
	star: `<path ${f} d="M12 1l3.2 7.500H23l-6 5L19 22l-7-5-7 5 2-8.5-6-5h7.800z"/>`,
	bookmark: `<path ${f} d="M5 2h14v20l-7-6-7 6z"/>`,
	book: `<path d="M2 4h8l2 2 2-2h8v15h-8l-2 2-2-2H2zM12 6v15"/>`,
	edit: `<path d="M4 20l1-6L16 3l5 5L10 19z"/><path ${f} d="M13 20h8v2h-8z"/>`,
	trash: `<path d="M5 9h14l-1 12H6z"/><path ${f} d="M3 5h18v2H3zM9 2h6v3H9z"/>`,
	copy: `<path d="M8 8h13v13H8zM16 8V3H3v13h5"/>`,
	link: `<path d="M9 7H2v10h7M15 7h7v10h-7M7 12h10"/>`,
	share: `<path d="M8 11l8-5M8 13l8 5"/><path ${f} d="M2 9h6v6H2zM15 2h6v6h-6zM15 16h6v6h-6z"/>`,
	folder: `<path d="M3 4h7l2 4h9v12H3z"/><path ${f} d="M3 8h18v3H3z"/>`,
	image: `<path d="M3 4h18v16H3z"/><path ${f} d="M5 18l5-7 4 4 2-2 3 5zM15 7h3v3h-3z"/>`,
	camera: `<path d="M2 7h5l2-3h6l2 3h5v13H2z"/><path ${f} d="M9 10h6v6H9z"/>`,
	music: `<path d="M8 18V4h12v12"/><path ${f} d="M2 16h7v5H2zM14 14h7v5h-7zM8 3h12v4H8z"/>`,
	play: `<path ${f} d="M6 3l15 9-15 9z"/>`,
	pause: `<path ${f} d="M5 3h5v18H5zM14 3h5v18h-5z"/>`,
	cart: `<path d="M1 4h4l3 11h11l2-8H6"/><path ${f} d="M8 18h3v3H8zM16 18h3v3h-3z"/>`,
	wallet: `<path d="M3 7h18v13H3zM3 7l14-4v4"/><path ${f} d="M14 11h7v5h-7z"/>`,
	chart: `<path ${f} d="M3 13h4v8H3zM10 8h4v13h-4zM17 3h4v18h-4z"/>`,
	trend: `<path d="M2 18l7-7 4 4 8-10M14 5h7v7"/>`,
	grid: `<path ${f} d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>`,
	list: `<path ${f} d="M3 4h4v4H3zM3 10h4v4H3zM3 16h4v4H3zM9 5h12v2H9zM9 11h12v2H9zM9 17h12v2H9z"/>`,
	menu: `<path d="M3 6h18M3 12h18M3 18h18"/>`,
	more: `<path ${f} d="M3 10h4v4H3zM10 10h4v4h-4zM17 10h4v4h-4z"/>`,
	filter: `<path d="M3 4h18l-7 9v8l-4-3v-5z"/>`,
	sort: `<path d="M7 3v17M3 16l4 4 4-4M13 5h9M13 11h7M13 17h5"/>`,
	refresh: `<path d="M20 9a8.5 8.5 0 1 0 0 6M20 2v7h-7"/>`,
	undo: `<path d="M8 3L3 8l5 5M3 8h12a6 6 0 0 1 0 12H8"/>`,
	eye: `<path d="M1 12l6-6h10l6 6-6 6H7z"/><path ${f} d="M10 10h4v4h-4z"/>`,
	sun: `<path ${f} d="M8 8h8v8H8z"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3"/>`,
	moon: `<path ${f} d="M10 3a9 9 0 1 0 11 11h-5a6 6 0 0 1-6-6z"/>`,
	pin: `<path d="M12 22L5 12V3h14v9z"/><path ${f} d="M10 7h4v4h-4z"/>`,
	phone: `<path d="M6 2h12v20H6z"/><path ${f} d="M10 17h4v2h-4z"/>`,
	globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/>`,
	tag: `<path d="M3 3h9l9 9-9 9-9-9z"/><path ${f} d="M6 6h4v4H6z"/>`,
	food: `<path d="M4 2v7h6V2M7 2v20"/><path ${f} d="M15 2h4v20h-2v-8h-2z"/>`,
	cup: `<path d="M4 8h13v12H4zM17 11h4v6h-4M8 1v4M13 1v4"/>`,
	plant: `<path ${f} d="M3 3h9v8H8zM21 6h-8v8h3z"/><path d="M12 22V10M7 22h10"/>`,
	exercise: `<path ${f} d="M1 9h3v6H1zM5 5h4v14H5zM15 5h4v14h-4zM20 9h3v6h-3zM9 11h6v2H9z"/>`,
	sleep: `<path d="M2 4v16M22 20v-8H2M2 17h20"/><path ${f} d="M5 6h7v4H5z"/>`,
	leave: `<path d="M14 3H4v18h10M10 12h11M17 8l4 4-4 4"/>`
};
// src/lib/art/marks.ts
var marks = {
	quarters: `<path d="M8 8h36v36H8zM52 52h36v36H52z"/><path d="M52 8a36 36 0 0 1 36 36H52zM44 88A36 36 0 0 1 8 52h36z"/>`,
	clover: `<path fill-rule="evenodd" d="M28 8h40a20 20 0 0 1 14 34v12a20 20 0 0 1-14 34H28a20 20 0 0 1-14-34V42A20 20 0 0 1 28 8zm8 28v24h24V36z"/>`,
	orbit: `<path d="M48 4a44 44 0 0 1 44 44H76a28 28 0 0 0-28-28z"/><path d="M48 92A44 44 0 0 1 4 48h16a28 28 0 0 0 28 28z"/><circle cx="48" cy="48" r="14"/><path d="M4 4h22v22H4zM70 70h22v22H70z"/>`,
	bird: `<path d="M4 20h44l16 16h28L64 64H36z"/><path d="M36 72h28L48 88H20z"/>`,
	slash: `<path d="M8 8h56L8 64zM88 88H32l56-56z"/><path d="M72 8h16v16zM8 72v16h16z"/>`,
	cloud: `<path d="M4 56a20 20 0 0 1 18-20 27 27 0 0 1 52 0 20 20 0 0 1 18 20z"/><path d="M12 64h16v24H12zM40 64h16v16H40zM68 64h16v24H68z"/>`
};
// src/lib/cx.ts
/** Small seeded generator (mulberry32), so the same seed always draws the same thing. */
function random(seed) {
	let a = seed >>> 0;
	return () => {
		a = a + 0x6d2b79f5 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
/** A stable seed from text, so a thing named the same is always drawn the same. */
var seedOf = (text) => [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 0x811c9dc5) >>> 0;
// src/lib/draw.ts
/** Runs `draw` now and whenever the canvas changes size or the theme or accent around it changes. Returns a stop function. */
function redraw(canvas, draw) {
	const size = new ResizeObserver(draw), attrs = new MutationObserver(draw), scheme = matchMedia("(prefers-color-scheme: dark)");
	size.observe(canvas);
	attrs.observe(document.documentElement, {
		subtree: true,
		attributeFilter: ["data-theme", "data-accent"]
	});
	scheme.addEventListener("change", draw);
	return () => {
		size.disconnect();
		attrs.disconnect();
		scheme.removeEventListener("change", draw);
	};
}
var COLS = 16;
var ROWS = 4;
/** Path of the stepped seam on a 16 x 4 grid. One seed always gives the same steps. */
function tearPath(seed) {
	const next = random(seed);
	let level = 1 + Math.floor(next() * 2), path = `M0 ${ROWS}V${level}`, loose = "";
	for (let x = 0; x < COLS;) {
		const run = 1 + Math.floor(next() * 4), end = Math.min(COLS, x + run);
		path += `H${end}`;
		if (level > 1 && next() > .45) loose += `M${x} ${level - 2}h${end - x}v1H${x}z`;
		level = Math.max(0, Math.min(3, level + (next() > .5 ? 1 : -1)));
		if (end < COLS) path += `V${level}`;
		x = end;
	}
	return `${path}V${ROWS}z${loose}`;
}
var BAYER = [
	0,
	8,
	2,
	10,
	12,
	4,
	14,
	6,
	3,
	11,
	1,
	9,
	15,
	7,
	13,
	5
];
/** Prints any image in a few flat inks with an ordered dither, then shifts some blocks sideways. */
function printMosaic(canvas, { src, dot = 2, shift = .12, seed = 7, inks = ["var(--ns-ink)", "var(--ns-accent)"] }) {
	const image = new Image();
	image.crossOrigin = "anonymous";
	const draw = () => {
		const w = Math.ceil(canvas.clientWidth / dot), h = Math.ceil(canvas.clientHeight / dot);
		if (!w || !h || !image.naturalWidth) return;
		canvas.width = w;
		canvas.height = h;
		const ctx = canvas.getContext("2d", { willReadFrequently: true });
		const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
		const iw = image.naturalWidth * scale, ih = image.naturalHeight * scale;
		ctx.drawImage(image, (w - iw) / 2, (h - ih) / 2, iw, ih);
		const grey = ctx.getImageData(0, 0, w, h), out = ctx.createImageData(w, h);
		const palette = inks.map((ink) => toBytes(canvas, ink));
		const next = random(seed), block = Math.max(8, Math.round(w / 14)), cols = Math.ceil(w / block), rows = Math.ceil(h / block);
		const moves = Array.from({ length: cols * rows }, () => next() < shift ? {
			dx: Math.round((next() - .5) * block * 1.6),
			coarse: next() > .55 ? 4 : 1
		} : {
			dx: 0,
			coarse: 1
		});
		for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
			const { dx, coarse } = moves[Math.floor(y / block) * cols + Math.floor(x / block)];
			const sx = Math.min(w - 1, Math.max(0, x - x % coarse + dx)), at = ((y - y % coarse) * w + sx) * 4;
			const level = (grey.data[at] * .3 + grey.data[at + 1] * .59 + grey.data[at + 2] * .11) / 255 * (palette.length - 1);
			const threshold = (BAYER[Math.floor(y / coarse) % 4 * 4 + Math.floor(x / coarse) % 4] + .5) / 16;
			out.data.set(palette[Math.min(palette.length - 1, Math.floor(level) + (level % 1 > threshold ? 1 : 0))], (y * w + x) * 4);
		}
		ctx.putImageData(out, 0, 0);
	};
	image.onload = draw;
	image.src = src;
	const stop = redraw(canvas, draw);
	return () => {
		image.onload = null;
		stop();
	};
}
/** A canvas understands plain colours only, so custom properties and light-dark() are worked out by the page first. */
function resolve(el, colour) {
	el.style.color = colour;
	const computed = getComputedStyle(el).color;
	el.style.color = "";
	return computed;
}
/** Turns any CSS colour, custom properties included, into RGBA bytes. */
function toBytes(el, colour) {
	const computed = resolve(el, colour);
	const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
	ctx.fillStyle = computed;
	ctx.fillRect(0, 0, 1, 1);
	return ctx.getImageData(0, 0, 1, 1).data;
}
/** A flock of small triangles that thickens along a curve. A few are filled. */
function drawSwarm(canvas, { seed = 4, count = 900 }) {
	return redraw(canvas, () => {
		const { clientWidth: w, clientHeight: h } = canvas, ratio = devicePixelRatio || 1, next = random(seed);
		canvas.width = w * ratio;
		canvas.height = h * ratio;
		const ctx = canvas.getContext("2d");
		ctx.scale(ratio, ratio);
		ctx.strokeStyle = resolve(canvas, "var(--swarm-line)");
		ctx.fillStyle = resolve(canvas, "var(--swarm-fill)");
		for (let i = 0; i < count; i++) {
			const t = next(), spread = (next() + next() - 1) * h * (.1 + .42 * t);
			const x = w * (.04 + .92 * t) + (next() - .5) * 30, y = h * (.86 - .62 * t ** 1.6) + spread;
			const solid = next() > .95, size = solid ? 12 + next() * 10 : 5 + next() * 5, turn = -.6 - t + (next() - .5) * .5;
			ctx.setTransform(ratio * Math.cos(turn), ratio * Math.sin(turn), -ratio * Math.sin(turn), ratio * Math.cos(turn), x * ratio, y * ratio);
			ctx.beginPath();
			ctx.moveTo(size, 0);
			ctx.lineTo(-size * .7, size * .6);
			ctx.lineTo(-size * .7, -size * .6);
			ctx.closePath();
			if (solid) ctx.fill();
			else ctx.stroke();
		}
	});
}
// src/lib/behave.ts
/** Shows a short message at the bottom of the screen. Give `undo` when the action can be taken back. */
function toast(text, { undo, seconds = undo ? 8 : 4 } = {}) {
	const home = document.querySelector(".ns-shell") ?? document.body;
	let region = home.querySelector(":scope > .ns-toasts");
	if (!region) {
		region = Object.assign(document.createElement("div"), {
			className: "ns-toasts",
			role: "status",
			popover: "manual"
		});
		home.append(region);
	}
	if (region.matches(":popover-open")) region.hidePopover();
	region.showPopover();
	const item = Object.assign(document.createElement("p"), {
		className: "ns-toast",
		textContent: text
	});
	let timer;
	const close = () => {
		clearTimeout(timer);
		item.remove();
		if (!region.childElementCount) region.hidePopover();
	};
	if (undo) item.append(Object.assign(document.createElement("button"), {
		type: "button",
		textContent: "Undo",
		onclick: () => {
			undo();
			close();
		}
	}));
	const wait = () => {
		timer = setTimeout(close, seconds * 1e3);
	};
	item.onpointerenter = () => clearTimeout(timer);
	item.onpointerleave = wait;
	region.append(item);
	wait();
}
/** Makes a button fire only after being held. For things that cannot be undone. Returns a stop function. */
function hold(button, onConfirm, duration = 900) {
	const events = new AbortController(), on = (types, fn) => types.forEach((t) => button.addEventListener(t, fn, { signal: events.signal }));
	let timer;
	const release = () => {
		clearTimeout(timer);
		timer = void 0;
		delete button.dataset.held;
	};
	const press = () => {
		if (timer) return;
		button.dataset.held = "";
		timer = setTimeout(() => {
			release();
			onConfirm();
		}, duration);
	};
	const pressKey = (e) => e.key === "Enter" || e.key === " ";
	button.style.setProperty("--ns-hold", `${duration}ms`);
	on(["pointerdown"], press);
	on([
		"pointerup",
		"pointerleave",
		"pointercancel",
		"blur"
	], release);
	on(["keydown"], (e) => {
		if (pressKey(e)) {
			e.preventDefault();
			if (!e.repeat) press();
		}
	});
	on(["keyup"], (e) => {
		if (pressKey(e)) {
			e.preventDefault();
			release();
		}
	});
	on(["click"], (e) => {
		if (e.detail === 0) onConfirm();
	});
	return () => {
		release();
		events.abort();
	};
}
/** Arrow keys, Home and End inside an open menu. Down on the closed button opens it. */
function menuKeys(e, menu) {
	const list = menu.querySelector(".ns-menu__list"), items = [...menu.querySelectorAll(".ns-menu__list button")];
	if (e.defaultPrevented || !list || !items.length || ![
		"ArrowDown",
		"ArrowUp",
		"Home",
		"End"
	].includes(e.key)) return;
	const open = list.matches(":popover-open"), at = items.indexOf(document.activeElement);
	if (!open && e.key !== "ArrowDown") return;
	e.preventDefault();
	if (!open) list.showPopover();
	const to = e.key === "Home" ? 0 : e.key === "End" ? -1 : e.key === "ArrowDown" ? (at + 1) % items.length : at <= 0 ? -1 : at - 1;
	items.at(to)?.focus();
}
// src/lib/elements.ts
var svg = (box, attrs, body) => `<svg viewBox="${box}" aria-hidden="true" ${attrs}>${body}</svg>`;
/** Draws when attached and again when an attribute changes. */
var Drawn = class extends HTMLElement {
	stop;
	connectedCallback() {
		this.stop?.();
		this.stop = this.draw() ?? void 0;
	}
	disconnectedCallback() {
		this.stop?.();
		this.stop = void 0;
	}
	attributeChangedCallback() {
		if (this.isConnected) this.connectedCallback();
	}
	num(name) {
		const v = this.getAttribute(name);
		return v === null ? void 0 : Number(v);
	}
	canvas() {
		this.innerHTML = "<canvas></canvas>";
		return this.firstElementChild;
	}
};
var parts = {
	"ns-icon": class extends Drawn {
		static observedAttributes = ["name"];
		draw() {
			this.innerHTML = svg("0 0 24 24", "class=\"ns-icon\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-miterlimit=\"10\"", icons[this.getAttribute("name")] ?? "");
		}
	},
	"ns-mark": class extends Drawn {
		static observedAttributes = ["name"];
		draw() {
			this.innerHTML = svg("0 0 96 96", "class=\"ns-mark\" fill=\"currentColor\"", marks[this.getAttribute("name")] ?? "");
		}
	},
	"ns-tear": class extends Drawn {
		static observedAttributes = ["seed"];
		draw() {
			this.innerHTML = svg("0 0 16 4", "class=\"ns-tear\" preserveAspectRatio=\"none\" shape-rendering=\"crispEdges\"", `<path d="${tearPath(this.num("seed") ?? 1)}"/>`);
		}
	},
	"ns-mosaic": class extends Drawn {
		static observedAttributes = [
			"src",
			"dot",
			"shift",
			"seed",
			"inks",
			"alt"
		];
		draw() {
			const canvas = this.canvas(), alt = this.getAttribute("alt");
			canvas.className = "ns-mosaic";
			if (alt) {
				canvas.role = "img";
				canvas.ariaLabel = alt;
			} else canvas.ariaHidden = "true";
			return printMosaic(canvas, {
				src: this.getAttribute("src") ?? "",
				dot: this.num("dot"),
				shift: this.num("shift"),
				seed: this.num("seed"),
				inks: this.getAttribute("inks")?.split(",").map((s) => s.trim())
			});
		}
	},
	"ns-swarm": class extends Drawn {
		static observedAttributes = ["seed", "count"];
		draw() {
			const canvas = this.canvas();
			canvas.className = "ns-swarm";
			canvas.ariaHidden = "true";
			return drawSwarm(canvas, {
				seed: this.num("seed"),
				count: this.num("count")
			});
		}
	}
};
for (const [name, part] of Object.entries(parts)) if (!customElements.get(name)) customElements.define(name, part);
document.addEventListener("keydown", (e) => {
	const menu = e.target.closest?.(".ns-menu");
	if (menu) menuKeys(e, menu);
});
export { hold, icons, marks, seedOf, toast };
