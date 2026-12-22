import type { ComponentProps, CSSProperties } from "react";
import { cx } from "./cx";
import "./tokens.css";
import "./base.css";
import "./patterns.css";

export const accents = ["orange", "sky", "pink", "red", "violet", "mint"] as const;
export type AccentName = (typeof accents)[number];
/** A named accent, or any CSS colour light enough for black text. */
export type Accent = AccentName | (string & {});
export type Theme = "dark" | "light" | "auto";

/** Attributes that recolour one element and everything in it. Spread them on any element inside a Shell. */
export function accentProps(accent?: Accent): { "data-accent"?: string; style?: CSSProperties } {
  if (!accent) return {};
  return (accents as readonly string[]).includes(accent) ? { "data-accent": accent } : { "data-accent": "custom", style: { "--ns-accent": accent } as CSSProperties };
}

/** Put one around your app: it loads the tokens and fonts, and sets the theme and accent. */
export function Shell({ accent, theme = "dark", className, style, ...rest }: ComponentProps<"div"> & { accent?: Accent; theme?: Theme }) {
  const tint = accentProps(accent);
  return <div className={cx("ns-shell", className)} data-theme={theme} {...tint} style={{ ...tint.style, ...style }} {...rest} />;
}
