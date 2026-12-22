// For pages without React: registers the drawn parts as custom elements and exports the two behaviours.
//   <ns-icon name="home"></ns-icon>  <ns-mark name="orbit"></ns-mark>  <ns-tear seed="7"></ns-tear>
//   <ns-mosaic src="photo.jpg" alt="…" inks="#0b0c0b, var(--ns-accent)"></ns-mosaic>  <ns-swarm seed="4" count="900"></ns-swarm>
import { icons, type IconName } from "./art/icons";
import { marks, type MarkName } from "./art/marks";
import { seedOf } from "./cx";
import { drawSwarm, printMosaic, tearPath } from "./draw";

import { menuKeys } from "./behave";

export { hold, toast } from "./behave";
export { icons, marks, seedOf };

const svg = (box: string, attrs: string, body: string) => `<svg viewBox="${box}" aria-hidden="true" ${attrs}>${body}</svg>`;

/** Draws when attached and again when an attribute changes. */
abstract class Drawn extends HTMLElement {
  stop?: () => void;
  connectedCallback() { this.stop?.(); this.stop = this.draw() ?? undefined; }
  disconnectedCallback() { this.stop?.(); this.stop = undefined; }
  attributeChangedCallback() { if (this.isConnected) this.connectedCallback(); }
  num(name: string) { const v = this.getAttribute(name); return v === null ? undefined : Number(v); }
  canvas() { this.innerHTML = "<canvas></canvas>"; return this.firstElementChild as HTMLCanvasElement; }
  abstract draw(): (() => void) | void;
}

const parts: Record<string, CustomElementConstructor> = {
  "ns-icon": class extends Drawn {
    static observedAttributes = ["name"];
    draw() { this.innerHTML = svg("0 0 24 24", 'class="ns-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="10"', icons[this.getAttribute("name") as IconName] ?? ""); }
  },
  "ns-mark": class extends Drawn {
    static observedAttributes = ["name"];
    draw() { this.innerHTML = svg("0 0 96 96", 'class="ns-mark" fill="currentColor"', marks[this.getAttribute("name") as MarkName] ?? ""); }
  },
  "ns-tear": class extends Drawn {
    static observedAttributes = ["seed"];
    draw() { this.innerHTML = svg("0 0 16 4", 'class="ns-tear" preserveAspectRatio="none" shape-rendering="crispEdges"', `<path d="${tearPath(this.num("seed") ?? 1)}"/>`); }
  },
  "ns-mosaic": class extends Drawn {
    static observedAttributes = ["src", "dot", "shift", "seed", "inks", "alt"];
    draw() {
      const canvas = this.canvas(), alt = this.getAttribute("alt");
      canvas.className = "ns-mosaic";
      if (alt) { canvas.role = "img"; canvas.ariaLabel = alt; } else canvas.ariaHidden = "true";
      return printMosaic(canvas, { src: this.getAttribute("src") ?? "", dot: this.num("dot"), shift: this.num("shift"), seed: this.num("seed"), inks: this.getAttribute("inks")?.split(",").map((s) => s.trim()) });
    }
  },
  "ns-swarm": class extends Drawn {
    static observedAttributes = ["seed", "count"];
    draw() { const canvas = this.canvas(); canvas.className = "ns-swarm"; canvas.ariaHidden = "true"; return drawSwarm(canvas, { seed: this.num("seed"), count: this.num("count") }); }
  },
};
for (const [name, part] of Object.entries(parts)) if (!customElements.get(name)) customElements.define(name, part);

document.addEventListener("keydown", (e) => { const menu = (e.target as Element).closest?.<HTMLElement>(".ns-menu"); if (menu) menuKeys(e, menu); });
