import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { Keycap } from "./button";
import { cx } from "./cx";
import { useKeys } from "./keys";
import "./nav.css";

export type NavItem = { id: string; label: string; count?: number };
type NavProps = { items: NavItem[]; value: string; onChange: (id: string) => void; label: string; className?: string };

/** Top-level tabs. `keys` shows and binds two keyboard shortcuts for previous and next. */
export function NavTabs({ items, value, onChange, label, keys, panelId, className }:
  NavProps & { keys?: [string, string]; panelId?: string }) {
  const list = useRef<HTMLDivElement>(null);
  const move = (by: number, focus: boolean) => {
    const at = items.findIndex((i) => i.id === value);
    const next = (at + by + items.length) % items.length;
    onChange(items[next].id);
    if (focus) list.current?.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus();
  };
  useKeys(keys ? { [keys[0]]: () => move(-1, false), [keys[1]]: () => move(1, false) } : {});

  const onArrow = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (by) { e.preventDefault(); move(by, true); }
  };

  return (
    <div className={cx("ns-tabs", className)}>
      {keys && <Keycap>{keys[0]}</Keycap>}
      <div role="tablist" aria-label={label} ref={list} onKeyDown={onArrow} className="ns-tabs__list">
        {items.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={item.id === value} aria-controls={panelId}
            tabIndex={item.id === value ? 0 : -1} className="ns-tab" onClick={() => onChange(item.id)}>
            {item.label}
            {item.count ? <span className="ns-tab__count"><span className="ns-sr">, new: </span>{item.count}</span> : null}
          </button>
        ))}
      </div>
      {keys && <Keycap>{keys[1]}</Keycap>}
    </div>
  );
}

/** Second-level list. The cross marks the current row, so it does not rely on colour. */
export function SideMenu({ items, value, onChange, label, className }: NavProps) {
  return (
    <nav aria-label={label} className={cx("ns-side", className)}>
      {items.map((item) => (
        <button key={item.id} type="button" className="ns-side__item" aria-current={item.id === value || undefined}
          onClick={() => onChange(item.id)}>
          {item.label}
          {item.count ? <span className="ns-side__count">{item.count}</span> : null}
        </button>
      ))}
    </nav>
  );
}

/** One choice from a few, built on radio inputs. */
export function Segmented({ items, value, onChange, label, className }: NavProps) {
  const name = useId();
  return (
    <fieldset className={cx("ns-segmented", className)}>
      <legend className="ns-sr">{label}</legend>
      {items.map((item) => (
        <label key={item.id}>
          <input type="radio" name={name} checked={item.id === value} onChange={() => onChange(item.id)} />
          <span>{item.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

/** Bottom bar: key hints on the left, status cells on the right. Each hint's key is bound. */
export function FooterBar({ hints, children }: { hints: { key: string; label: string; onPress: () => void }[]; children?: ReactNode }) {
  useKeys(Object.fromEntries(hints.map((h) => [h.key, h.onPress])));
  return (
    <footer className="ns-footer">
      <div className="ns-footer__hints">
        {hints.map((h) => <button key={h.key} type="button" onClick={h.onPress}><Keycap>{h.key}</Keycap>{h.label}</button>)}
      </div>
      <div className="ns-footer__cells">{children}</div>
    </footer>
  );
}
