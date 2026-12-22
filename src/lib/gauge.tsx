import type { ReactNode } from "react";
import "./gauge.css";

/** Point on a circle, clockwise from the top. */
const at = (r: number, deg: number) => { const a = (deg - 90) * Math.PI / 180; return `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`; };
const arc = (r: number, from: number, to: number) => `M${at(r, from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${at(r, to)}`;

/** Ring gauge. With no value it turns, for work of unknown length. */
export function Gauge({ value, label, children }: { value?: number; label: string; children?: ReactNode }) {
  const busy = value === undefined;
  const share = Math.min(0.9999, Math.max(0, (value ?? 28) / 100));
  return (
    <div className="ns-gauge" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} data-busy={busy || undefined}>
      <svg viewBox="0 0 100 100" aria-hidden>
        <path className="ns-gauge__ticks" d={Array.from({ length: 24 }, (_, i) => `M${at(45, i * 15)}L${at(i % 6 ? 47.5 : 50, i * 15)}`).join("")} />
        <path className="ns-gauge__track" d={[0, 90, 180, 270].map((q) => arc(36, q + 4, q + 86)).join("")} />
        <path className="ns-gauge__value" d={arc(36, 0, share * 360)} />
        <path className="ns-gauge__inner" d={arc(27, 200, 340) + arc(27, 20, 160)} />
      </svg>
      <span className="ns-type-code">{children ?? (busy ? "" : `${value}%`)}</span>
    </div>
  );
}
