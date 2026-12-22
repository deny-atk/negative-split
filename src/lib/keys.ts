import { useEffect, useRef } from "react";

/** Binds single keys while the page has focus. Ignores typing, open dialogs and modified presses. */
export function useKeys(bindings: Record<string, () => void>) {
  const latest = useRef(bindings);
  latest.current = bindings;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || document.querySelector("dialog[open]")) return;
      if ((e.target as Element).closest?.("input, textarea, select, [contenteditable]")) return;
      const hit = Object.keys(latest.current).find((k) => k.toLowerCase() === e.key.toLowerCase());
      if (hit) latest.current[hit]();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
}
