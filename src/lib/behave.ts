// Behaviour that needs no framework.

/** Shows a short message at the bottom of the screen. Give `undo` when the action can be taken back. */
export function toast(text: string, { undo, seconds = undo ? 8 : 4 }: { undo?: () => void; seconds?: number } = {}) {
  const home = document.querySelector(".ns-shell") ?? document.body;
  let region = home.querySelector<HTMLElement>(":scope > .ns-toasts");
  if (!region) {
    region = Object.assign(document.createElement("div"), { className: "ns-toasts", role: "status", popover: "manual" });
    home.append(region);
  }
  // Reopened each time, so it sits above any dialog opened since
  if (region.matches(":popover-open")) region.hidePopover();
  region.showPopover();
  const item = Object.assign(document.createElement("p"), { className: "ns-toast", textContent: text });
  let timer: ReturnType<typeof setTimeout>;
  const close = () => { clearTimeout(timer); item.remove(); if (!region.childElementCount) region.hidePopover(); };
  if (undo) item.append(Object.assign(document.createElement("button"), { type: "button", textContent: "Undo", onclick: () => { undo(); close(); } }));
  const wait = () => { timer = setTimeout(close, seconds * 1000); };
  item.onpointerenter = () => clearTimeout(timer);
  item.onpointerleave = wait;
  region.append(item);
  wait();
}

/** Makes a button fire only after being held. For things that cannot be undone. Returns a stop function. */
export function hold(button: HTMLElement, onConfirm: () => void, duration = 900) {
  const events = new AbortController(), on = <K extends keyof HTMLElementEventMap>(types: K[], fn: (e: HTMLElementEventMap[K]) => void) =>
    types.forEach((t) => button.addEventListener(t, fn, { signal: events.signal }));
  let timer: ReturnType<typeof setTimeout> | undefined;
  const release = () => { clearTimeout(timer); timer = undefined; delete button.dataset.held; };
  const press = () => { if (timer) return; button.dataset.held = ""; timer = setTimeout(() => { release(); onConfirm(); }, duration); };
  const pressKey = (e: KeyboardEvent) => e.key === "Enter" || e.key === " ";
  button.style.setProperty("--ns-hold", `${duration}ms`);
  on(["pointerdown"], press);
  on(["pointerup", "pointerleave", "pointercancel", "blur"], release);
  on(["keydown"], (e) => { if (pressKey(e)) { e.preventDefault(); if (!e.repeat) press(); } });
  on(["keyup"], (e) => { if (pressKey(e)) { e.preventDefault(); release(); } });
  // Screen readers send a bare click with no pointer or key press, and cannot hold.
  on(["click"], (e) => { if (e.detail === 0) onConfirm(); });
  return () => { release(); events.abort(); };
}

/** Arrow keys, Home and End inside an open menu. Down on the closed button opens it. */
export function menuKeys(e: KeyboardEvent, menu: HTMLElement) {
  const list = menu.querySelector<HTMLElement>(".ns-menu__list"), items = [...menu.querySelectorAll<HTMLElement>(".ns-menu__list button")];
  if (e.defaultPrevented || !list || !items.length || !["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
  const open = list.matches(":popover-open"), at = items.indexOf(document.activeElement as HTMLElement);
  if (!open && e.key !== "ArrowDown") return;
  e.preventDefault();
  if (!open) list.showPopover();
  const to = e.key === "Home" ? 0 : e.key === "End" ? -1 : e.key === "ArrowDown" ? (at + 1) % items.length : at <= 0 ? -1 : at - 1;
  items.at(to)?.focus();
}
