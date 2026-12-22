import { useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { Icon, type IconName } from "./art";
import { hold } from "./behave";
import { cx } from "./cx";
import "./button.css";

/** signal: the main action, one per view. solid: strong but not main. soft: everything else. ghost: outline. bare: no box until pointed at. */
type Tone = "signal" | "solid" | "soft" | "ghost" | "bare" | "danger";
type Props = ComponentProps<"button"> & { tone?: Tone; icon?: IconName; keycap?: string };

export function Keycap({ children }: { children: ReactNode }) {
  return <kbd className="ns-keycap">{children}</kbd>;
}

/** Use one `signal` button per view: it marks the main action. */
export function Button({ tone = "soft", icon, keycap, className, children, ...rest }: Props) {
  return (
    <button type="button" className={cx("ns-button", className)} data-tone={tone} {...rest}>
      {keycap && <Keycap>{keycap}</Keycap>}
      <span className="ns-button__label">{children}</span>
      {icon && <Icon name={icon} />}
    </button>
  );
}

/** An icon alone. `label` is read out and shown on hover. */
export function IconButton({ icon, label, tone = "bare", className, ...rest }: Omit<Props, "children" | "keycap"> & { icon: IconName; label: string }) {
  return <button type="button" className={cx("ns-button", className)} data-tone={tone} aria-label={label} title={label} {...rest}><Icon name={icon} /></button>;
}

/** For actions that cannot be undone: fires only after being held for `duration` ms. */
export function HoldButton({ onConfirm, duration = 900, tone = "danger", className, children, ...rest }: Omit<Props, "onClick" | "icon" | "keycap"> & { onConfirm: () => void; duration?: number }) {
  const ref = useRef<HTMLButtonElement>(null), latest = useRef(onConfirm);
  latest.current = onConfirm;
  useEffect(() => hold(ref.current!, () => latest.current(), duration), [duration]);
  return (
    <button ref={ref} type="button" className={cx("ns-button ns-hold", className)} data-tone={tone} {...rest}>
      <span className="ns-button__label">{children}</span><span aria-hidden className="ns-hold__hint">Hold</span>
    </button>
  );
}
