// Drawing that needs no framework. The React parts and the plain custom elements both call these.
import { random } from "./cx";

/** Runs `draw` now and whenever the canvas changes size or the theme or accent around it changes. Returns a stop function. */
function redraw(canvas: HTMLCanvasElement, draw: () => void) {
  const size = new ResizeObserver(draw), attrs = new MutationObserver(draw), scheme = matchMedia("(prefers-color-scheme: dark)");
  size.observe(canvas);
  attrs.observe(document.documentElement, { subtree: true, attributeFilter: ["data-theme", "data-accent"] });
  scheme.addEventListener("change", draw);
  return () => { size.disconnect(); attrs.disconnect(); scheme.removeEventListener("change", draw); };
}

const COLS = 16, ROWS = 4;
/** Path of the stepped seam on a 16 x 4 grid. One seed always gives the same steps. */
export function tearPath(seed: number) {
  const next = random(seed);
  let level = 1 + Math.floor(next() * 2), path = `M0 ${ROWS}V${level}`, loose = "";
  for (let x = 0; x < COLS;) {
    const run = 1 + Math.floor(next() * 4), end = Math.min(COLS, x + run);
    path += `H${end}`;
    if (level > 1 && next() > 0.45) loose += `M${x} ${level - 2}h${end - x}v1H${x}z`;
    level = Math.max(0, Math.min(ROWS - 1, level + (next() > 0.5 ? 1 : -1)));
    if (end < COLS) path += `V${level}`;
    x = end;
  }
  return `${path}V${ROWS}z${loose}`;
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export type MosaicOptions = {
  src: string;
  /** Size of one printed dot in CSS pixels. */
  dot?: number;
  /** Share of blocks that are knocked out of place, 0 to 1. */
  shift?: number;
  seed?: number;
  /** CSS colours for the picture's darkest to lightest parts. Custom properties are resolved on the canvas. */
  inks?: string[];
};

/** Prints any image in a few flat inks with an ordered dither, then shifts some blocks sideways. */
export function printMosaic(canvas: HTMLCanvasElement, { src, dot = 2, shift = 0.12, seed = 7, inks = ["var(--ns-ink)", "var(--ns-accent)"] }: MosaicOptions) {
  const image = new Image();
  image.crossOrigin = "anonymous";
  const draw = () => {
    const w = Math.ceil(canvas.clientWidth / dot), h = Math.ceil(canvas.clientHeight / dot);
    if (!w || !h || !image.naturalWidth) return;
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
    const iw = image.naturalWidth * scale, ih = image.naturalHeight * scale;
    ctx.drawImage(image, (w - iw) / 2, (h - ih) / 2, iw, ih);
    const grey = ctx.getImageData(0, 0, w, h), out = ctx.createImageData(w, h);
    const palette = inks.map((ink) => toBytes(canvas, ink));
    const next = random(seed), block = Math.max(8, Math.round(w / 14)), cols = Math.ceil(w / block), rows = Math.ceil(h / block);
    const moves = Array.from({ length: cols * rows }, () =>
      next() < shift ? { dx: Math.round((next() - 0.5) * block * 1.6), coarse: next() > 0.55 ? 4 : 1 } : { dx: 0, coarse: 1 });

    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const { dx, coarse } = moves[Math.floor(y / block) * cols + Math.floor(x / block)];
      const sx = Math.min(w - 1, Math.max(0, x - (x % coarse) + dx)), sy = y - (y % coarse), at = (sy * w + sx) * 4;
      const level = (grey.data[at] * 0.3 + grey.data[at + 1] * 0.59 + grey.data[at + 2] * 0.11) / 255 * (palette.length - 1);
      const threshold = (BAYER[(Math.floor(y / coarse) % 4) * 4 + (Math.floor(x / coarse) % 4)] + 0.5) / 16;
      out.data.set(palette[Math.min(palette.length - 1, Math.floor(level) + (level % 1 > threshold ? 1 : 0))], (y * w + x) * 4);
    }
    ctx.putImageData(out, 0, 0);
  };
  image.onload = draw;
  image.src = src;
  const stop = redraw(canvas, draw);
  return () => { image.onload = null; stop(); };
}

/** A canvas understands plain colours only, so custom properties and light-dark() are worked out by the page first. */
function resolve(el: HTMLElement, colour: string) {
  el.style.color = colour;
  const computed = getComputedStyle(el).color;
  el.style.color = "";
  return computed;
}

/** Turns any CSS colour, custom properties included, into RGBA bytes. */
function toBytes(el: HTMLElement, colour: string) {
  const computed = resolve(el, colour);
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = computed;
  ctx.fillRect(0, 0, 1, 1);
  return ctx.getImageData(0, 0, 1, 1).data;
}

/** A flock of small triangles that thickens along a curve. A few are filled. */
export function drawSwarm(canvas: HTMLCanvasElement, { seed = 4, count = 900 }: { seed?: number; count?: number }) {
  return redraw(canvas, () => {
    const { clientWidth: w, clientHeight: h } = canvas, ratio = devicePixelRatio || 1, next = random(seed);
    canvas.width = w * ratio; canvas.height = h * ratio;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(ratio, ratio);
    ctx.strokeStyle = resolve(canvas, "var(--swarm-line)"); ctx.fillStyle = resolve(canvas, "var(--swarm-fill)");
    for (let i = 0; i < count; i++) {
      const t = next(), spread = (next() + next() - 1) * h * (0.1 + 0.42 * t);
      const x = w * (0.04 + 0.92 * t) + (next() - 0.5) * 30, y = h * (0.86 - 0.62 * t ** 1.6) + spread;
      const solid = next() > 0.95, size = solid ? 12 + next() * 10 : 5 + next() * 5, turn = -0.6 - t + (next() - 0.5) * 0.5;
      ctx.setTransform(ratio * Math.cos(turn), ratio * Math.sin(turn), -ratio * Math.sin(turn), ratio * Math.cos(turn), x * ratio, y * ratio);
      ctx.beginPath(); ctx.moveTo(size, 0); ctx.lineTo(-size * 0.7, size * 0.6); ctx.lineTo(-size * 0.7, -size * 0.6); ctx.closePath();
      if (solid) ctx.fill(); else ctx.stroke();
    }
  });
}
