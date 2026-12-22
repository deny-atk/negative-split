import type { ReactNode } from "react";
import { Icon, type IconName } from "./art";
import { cx } from "./cx";
import "./list.css";

/** A panel with a heading strip. `loud` fills the strip with the accent; use it once or twice in a view. */
export function Panel({ title, actions, loud, children, className }: { title: string; actions?: ReactNode; loud?: boolean; children: ReactNode; className?: string }) {
  return (
    <section className={cx("ns-panel", className)} aria-label={title} data-loud={loud || undefined}>
      <header><h2 className="ns-type-wide">{title}</h2>{actions}</header>
      <div className="ns-panel__body">{children}</div>
    </section>
  );
}

/** Rows with thin rules between them. */
export function List({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return <ul className={cx("ns-list", className)} aria-label={label}>{children}</ul>;
}

type RowProps = { title: ReactNode; note?: ReactNode; lead?: ReactNode; trail?: ReactNode; selected?: boolean; onSelect?: () => void; href?: string };
/** One row. With `onSelect` or `href` the whole row is pressable, and controls in `trail` stay separate. */
export function Row({ title, note, lead, trail, selected, onSelect, href }: RowProps) {
  const text = <><span className="ns-row__title">{title}</span>{note && <span className="ns-row__note">{note}</span>}</>;
  const current = selected || undefined;
  return (
    <li className="ns-row" data-selected={current}>
      {lead && <span className="ns-row__lead">{lead}</span>}
      {href ? <a className="ns-row__text ns-row__hit" href={href} aria-current={current}>{text}</a>
        : onSelect ? <button type="button" className="ns-row__text ns-row__hit" aria-current={current} onClick={onSelect}>{text}</button>
        : <span className="ns-row__text">{text}</span>}
      {trail && <span className="ns-row__trail">{trail}</span>}
    </li>
  );
}

/** A row that can be ticked off. */
export function TaskRow({ title, note, trail, done, onChange }: { title: string; note?: ReactNode; trail?: ReactNode; done: boolean; onChange: (done: boolean) => void }) {
  return (
    <li className="ns-row ns-task">
      <label className="ns-task__label"><input type="checkbox" data-look="box" checked={done} onChange={(e) => onChange(e.target.checked)} />
        <span className="ns-row__text"><span className="ns-row__title">{title}</span>{note && <span className="ns-row__note">{note}</span>}</span></label>
      {trail && <span className="ns-row__trail">{trail}</span>}
    </li>
  );
}

/** A short label. `tone` is for state; leave it out for plain categories. */
export function Tag({ tone, children }: { tone?: "accent" | "signal" | "danger" | "ok"; children: ReactNode }) {
  return <span className="ns-tag" data-tone={tone}>{children}</span>;
}

/** Shows and hides detail in place, on the browser's own disclosure element. */
export function Disclosure({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return <details className="ns-disclosure" open={open}><summary><span>{title}</span></summary><div>{children}</div></details>;
}

/** Says what will appear here and offers the first step. */
export function Empty({ icon = "plus", title, children, action }: { icon?: IconName; title: string; children?: ReactNode; action?: ReactNode }) {
  return <div className="ns-empty"><Icon name={icon} /><h3 className="ns-type-wide">{title}</h3>{children && <p>{children}</p>}{action}</div>;
}
