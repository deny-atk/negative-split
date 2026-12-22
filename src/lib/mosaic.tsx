import { useEffect, useRef } from "react";
import { cx } from "./cx";
import { printMosaic, type MosaicOptions } from "./draw";
import "./mosaic.css";

/** Any picture in a few flat inks, with some blocks out of place. Pass alt="" when it is decoration. */
export function MosaicPlate({ src, alt, className, dot, shift, seed, inks }: MosaicOptions & { alt: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null), inkList = inks?.join("|");
  useEffect(() => printMosaic(ref.current!, { src, dot, shift, seed, inks: inkList?.split("|") }), [src, dot, shift, seed, inkList]);
  return <canvas ref={ref} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className={cx("ns-mosaic", className)} />;
}
