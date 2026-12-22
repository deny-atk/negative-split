import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon, type IconName } from "./art";
import { cx } from "./cx";
import "./dialog.css";

/** Window over the page, on a native modal dialog, so focus trapping, Escape and return focus come from the browser. */
export function Dialog({ open, onClose, title, icon, tone = "system", children, figure, actions, className }:
  { open: boolean; onClose: () => void; title: string; icon?: IconName; /** system: the app itself is speaking. plain: an ordinary window, such as a form. */ tone?: "system" | "plain"; className?: string; children: ReactNode; figure?: ReactNode; actions?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current!;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} className={cx("ns-dialog", className)} data-tone={tone} aria-labelledby={id} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className={cx("ns-dialog__sheet", figure ? "ns-dialog__sheet--figure" : null)}>
        <header>
          {icon && <Icon name={icon} />}<h2 id={id} className="ns-type-wide">{title}</h2>
          <button type="button" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
        </header>
        <div className="ns-dialog__body">{children}{actions && <div className="ns-dialog__actions">{actions}</div>}</div>
        {figure && <div className="ns-dialog__figure">{figure}</div>}
      </div>
    </dialog>
  );
}

type NoticeTone = "system" | "signal" | "danger" | "plain";
/** A message in the page. `danger` is announced at once; the others wait their turn. */
export function Notice({ tone = "plain", title, children, onDismiss }: { tone?: NoticeTone; title: string; children?: ReactNode; onDismiss?: () => void }) {
  return (
    <div className="ns-notice" data-tone={tone} role={tone === "danger" ? "alert" : "status"}>
      <Icon name={{ system: "info", signal: "check", danger: "alert", plain: "mail" }[tone] as "info"} />
      <div><strong>{title}</strong>{children && <p>{children}</p>}</div>
      {onDismiss && <button type="button" aria-label={`Dismiss: ${title}`} onClick={onDismiss}><Icon name="close" /></button>}
    </div>
  );
}
