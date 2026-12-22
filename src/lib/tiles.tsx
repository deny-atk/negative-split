import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./art";
import { cx } from "./cx";
import { accentProps, type Accent } from "./shell";
import "./tiles.css";

export type Level = 1 | 2 | 3 | 4 | 5;

/** A step from 1 to 5, shown three ways: hue, number of notches, and the figure. Use it for priority, rating or rarity. */
export function LevelTag({ level, label = `Level ${level} of 5`, prefix = "" }: { level: Level; label?: string; prefix?: string }) {
  return (
    <span className="ns-level" data-level={level} role="img" aria-label={label} title={label}>
      <span className="ns-type-code">{prefix}{level}</span>
      <span className="ns-level__notches">{Array.from({ length: level }, (_, i) => <i key={i} />)}</span>
    </span>
  );
}

type TileProps = Omit<ComponentProps<"button">, "name"> & {
  name: string; icon: IconName;
  /** The one fact that separates this tile from its neighbours. */
  fact?: ReactNode; count?: number; art?: ReactNode;
  /** Colours the tile by level. Without one it takes the accent. */
  level?: Level; levelLabel?: string; accent?: Accent;
  /** Columns and rows the tile covers. */
  size?: [number, number]; selected?: boolean;
};

/** One thing in a collection: a book, a tool, a file, a plant. The name and one fact are always printed. */
export function Tile({ name, icon, fact, count, art, level, levelLabel, accent, size = [1, 1], selected, className, ...rest }: TileProps) {
  const tint = accentProps(accent);
  return (
    <button type="button" className={cx("ns-tile", className)} data-level={level} aria-pressed={selected} {...tint}
      style={{ ...tint.style, "--w": size[0], "--h": size[1] } as CSSProperties} {...rest}>
      <span className="ns-tile__strip"><Icon name={icon} />{level && <LevelTag level={level} label={levelLabel} />}</span>
      <span className="ns-tile__art">{art ?? <Icon name={icon} />}</span>
      <span className="ns-tile__foot"><span className="ns-tile__name">{name}</span>{fact !== undefined && <b>{fact}</b>}{count !== undefined && <b><span className="ns-sr">, quantity </span>×{count}</b>}</span>
    </button>
  );
}

/** Holds tiles on a fixed grid. Give `rows` to draw the empty slots, when room is limited. */
export function TileGrid({ label, note, columns = 4, rows, children, className }:
  { label: string; note?: ReactNode; columns?: number; rows?: number; children: ReactNode; className?: string }) {
  return (
    <section className={cx("ns-tiles", className)} aria-label={label}>
      <header><h3 className="ns-type-wide">{label}</h3>{note !== undefined && <span>{note}</span>}</header>
      <div className="ns-tiles__grid" data-slots={rows ? true : undefined} style={{ "--cols": columns, "--rows": rows } as CSSProperties}>{children}</div>
    </section>
  );
}
