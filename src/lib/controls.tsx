import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { useId } from "react";
import { Icon, type IconName } from "./art";
import { cx } from "./cx";
import "./controls.css";

/** Set `quiet` when the place already says what the field is for: the label is then only read out. */
type Named = { quiet?: boolean; label: string; hint?: string; error?: string };

function Field({ id, label, quiet, hint, error, children }: Named & { id: string; children: ReactNode }) {
  return (
    <div className="ns-field" data-invalid={error ? true : undefined}>
      <label htmlFor={id} className={quiet ? "ns-sr" : undefined}>{label}</label>
      {children}
      {(error ?? hint) && <p id={`${id}-note`}>{error ? <><Icon name="alert" />{error}</> : hint}</p>}
    </div>
  );
}

/** One line of text. `icon` sits inside the box; use type="search" with the search icon for a search field. */
export function TextField({ label, quiet, hint, error, icon, className, ...rest }: Named & ComponentProps<"input"> & { icon?: IconName }) {
  const id = useId();
  return (
    <Field {...{ id, label, quiet, hint, error }}>
      <span className="ns-inputbox">{icon && <Icon name={icon} />}<input id={id} className={cx("ns-input", className)} aria-invalid={error ? true : undefined} aria-describedby={error ?? hint ? `${id}-note` : undefined} {...rest} /></span>
    </Field>
  );
}

/** Several lines. Grows with its text where the browser can. */
export function TextArea({ label, quiet, hint, error, className, ...rest }: Named & ComponentProps<"textarea">) {
  const id = useId();
  return (
    <Field {...{ id, label, quiet, hint, error }}>
      <textarea id={id} className={cx("ns-input ns-textarea", className)} aria-invalid={error ? true : undefined} aria-describedby={error ?? hint ? `${id}-note` : undefined} {...rest} />
    </Field>
  );
}

export function Select({ label, quiet, hint, error, className, children, ...rest }: Named & ComponentProps<"select">) {
  const id = useId();
  return (
    <Field {...{ id, label, quiet, hint, error }}>
      <span className="ns-select">
        <select id={id} className={cx("ns-input", className)} aria-invalid={error ? true : undefined} aria-describedby={error ?? hint ? `${id}-note` : undefined} {...rest}>{children}</select>
        <Icon name="down" />
      </span>
    </Field>
  );
}

type Tick = Omit<ComponentProps<"input">, "type"> & { label: string };
const tick = (type: "checkbox" | "radio", look: string, role?: "switch") => function TickControl({ label, className, ...rest }: Tick) {
  return <label className={cx("ns-tick", className)}><input type={type} role={role} data-look={look} {...rest} /><span>{label}</span></label>;
};
export const Checkbox = tick("checkbox", "box");
export const Radio = tick("radio", "radio");
export const Switch = tick("checkbox", "switch", "switch");

export function Slider({ label, value, min = 0, max = 100, unit = "", ...rest }: Omit<ComponentProps<"input">, "value" | "min" | "max"> & { label: string; value: number; min?: number; max?: number; unit?: string }) {
  const id = useId();
  return (
    <div className="ns-slider" style={{ "--share": (value - min) / (max - min) } as CSSProperties}>
      <label htmlFor={id}>{label}</label><output htmlFor={id}>{value}{unit}</output>
      <input id={id} type="range" {...{ value, min, max }} aria-valuetext={`${value}${unit}`} {...rest} />
    </div>
  );
}
