import { useId, useRef, type ReactNode } from "react";
import { Icon, type IconName } from "./art";
import { menuKeys } from "./behave";
import { cx } from "./cx";
import "./button.css";
import "./overlay.css";

export type MenuItem = { id: string; label: string; icon?: IconName; danger?: boolean; onSelect: () => void };
/** A button that opens a short list of actions. The browser's popover handles Escape, outside clicks and focus. */
export function Menu({ label, icon = "more", showLabel, items, className }: { label: string; icon?: IconName; showLabel?: boolean; items: MenuItem[]; className?: string }) {
  const id = useId(), list = useRef<HTMLDivElement>(null);
  return (
    <span className={cx("ns-menu", className)} onKeyDown={(e) => menuKeys(e.nativeEvent, e.currentTarget)}>
      <button type="button" className="ns-button" data-tone="bare" popoverTarget={id} aria-label={showLabel ? undefined : label}>{showLabel && <span className="ns-button__label">{label}</span>}<Icon name={icon} /></button>
      <div ref={list} id={id} popover="auto" className="ns-menu__list" role="group" aria-label={label}>
        {items.map((i) => <button key={i.id} type="button" data-danger={i.danger || undefined} onClick={() => { list.current?.hidePopover(); i.onSelect(); }}>{i.icon && <Icon name={i.icon} />}{i.label}</button>)}
      </div>
    </span>
  );
}

/** A few words of help on something that has no room for them. Never put anything here that people need. */
export function Hint({ text, children }: { text: string; children: ReactNode }) {
  const id = useId();
  return <span className="ns-hint" aria-describedby={id}>{children}<span role="tooltip" id={id}>{text}</span></span>;
}

export { toast } from "./behave";
