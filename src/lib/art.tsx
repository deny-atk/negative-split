import type { SVGProps } from "react";
import { icons, type IconName } from "./art/icons";
import { marks, type MarkName } from "./art/marks";
import { cx } from "./cx";

export type { IconName, MarkName };
export { icons, marks };

type Svg = Omit<SVGProps<SVGSVGElement>, "name">;
// Decorative unless named: pass aria-label when the picture is the only thing carrying the meaning.
const naming = (label?: string) => (label ? { role: "img" } : { "aria-hidden": true });

export function Icon({ name, className, ...rest }: Svg & { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeMiterlimit={10} {...naming(rest["aria-label"])}
      className={cx("ns-icon", className)} dangerouslySetInnerHTML={{ __html: icons[name] }} {...rest} />
  );
}

export function Mark({ name, className, ...rest }: Svg & { name: MarkName }) {
  return (
    <svg viewBox="0 0 96 96" fill="currentColor" {...naming(rest["aria-label"])}
      className={cx("ns-mark", className)} dangerouslySetInnerHTML={{ __html: marks[name] }} {...rest} />
  );
}
