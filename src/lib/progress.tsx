import type { CSSProperties } from "react";
import { Icon, type IconName } from "./art";
import { cx } from "./cx";
import "./progress.css";

/** The count sits inside the bar and inverts where the fill passes under it. */
export function Bar({ value, max, label, className }: { value: number; max: number; label: string; className?: string }) {
  const share = max ? Math.min(1, Math.max(0, value / max)) : 0;
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}
      className={cx("ns-bar", className)} data-done={share === 1 || undefined} style={{ "--share": share } as CSSProperties}>
      <span aria-hidden>{value}/{max}</span>
      <span aria-hidden className="ns-bar__fill">{value}/{max}</span>
    </div>
  );
}

export type CapsuleCell = { label: string; value: string | number; icon?: IconName; tone?: "signal" | "dark" | "paper" | "danger"; share?: number };

/** Resource readout: one capsule cut into cells. `share` fills a cell from the left. */
export function Capsule({ cells, label }: { cells: CapsuleCell[]; label: string }) {
  return (
    <ul className="ns-capsule" aria-label={label}>
      {cells.map((c) => (
        <li key={c.label} data-tone={c.tone ?? "paper"} style={{ "--share": c.share ?? 1 } as CSSProperties}>
          {c.icon && <Icon name={c.icon} />}<span className="ns-sr">{c.label}: </span>{c.value}
        </li>
      ))}
    </ul>
  );
}
