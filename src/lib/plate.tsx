import type { CSSProperties, ReactNode } from "react";
import { Mark, type MarkName } from "./art";
import { cx } from "./cx";
import { accentProps, type Accent } from "./shell";
import "./plate.css";

/** Standing in one thing over time: a course, a habit, a savings goal. The heading fills towards the next step. */
export function LevelPlate({ title, value, max, unit = "", mark, accent }: { title: string; value: number; max: number; unit?: string; mark: MarkName; accent?: Accent }) {
  const tint = accentProps(accent);
  return (
    <div className="ns-plate" {...tint} style={{ ...tint.style, "--share": value / max } as CSSProperties}>
      <div className="ns-plate__head"><span className="ns-type-code ns-plate__no">{title}</span><span>{value}/{max} {unit}</span></div>
      <div className="ns-plate__mark ns-marks"><Mark name={mark} /></div>
    </div>
  );
}

/** Panel for a named person: a contact, an author, an artist. The only place the serif is used. */
export function Profile({ name, role, children, accent, className }: { name: string; role?: string; children?: ReactNode; accent?: Accent; className?: string }) {
  return (
    <section className={cx("ns-profile", className)} aria-label={name} {...accentProps(accent)}>
      <h2 className="ns-type-name">{name}</h2>
      {role && <p className="ns-profile__role">{role}</p>}
      {children}
    </section>
  );
}

/** Large text on signal blocks. Each line is as wide as its words, so the outline steps. */
export function StepLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("ns-steplabel ns-type-wide", className)}>{children}</span>;
}
