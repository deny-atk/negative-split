import type { ReactNode } from "react";
import { Icon, type IconName } from "./art";
import { cx } from "./cx";
import "./frame.css";

export type Place = { id: string; label: string; icon: IconName; count?: number };
/** The outside of an app: a rail of places beside the page, which becomes a bar along the bottom when the frame is narrow. */
export function AppFrame({ name, places, value, onChange, title, actions, children, titleAs: Title = "h1", className }:
  { name: ReactNode; places: Place[]; value: string; onChange: (id: string) => void; title: ReactNode; actions?: ReactNode; children: ReactNode; titleAs?: "h1" | "h2"; className?: string }) {
  return (
    <div className={cx("ns-frame", className)}>
      <div className="ns-frame__in">
        <nav className="ns-frame__rail" aria-label="Places">
          <p className="ns-frame__name ns-type-code">{name}</p>
          {places.map((p) => (
            <button key={p.id} type="button" aria-current={p.id === value ? "page" : undefined} onClick={() => onChange(p.id)}>
              <Icon name={p.icon} /><span>{p.label}</span>{p.count ? <b><span className="ns-sr">, </span>{p.count}</b> : null}
            </button>
          ))}
        </nav>
        <div className="ns-frame__page">
          <header><Title className="ns-type-wide">{title}</Title>{actions && <div className="ns-frame__acts">{actions}</div>}</header>
          {children}
        </div>
      </div>
    </div>
  );
}
