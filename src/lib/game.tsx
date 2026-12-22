// Heads-up parts for games. Nothing else in the kit needs this file, so leave it out of an ordinary app.
import type { CSSProperties, ReactNode } from "react";
import "./button.css";
import "./game.css";

/** Point on a circle, clockwise from the top. */
const at = (r: number, deg: number) => { const a = (deg - 90) * Math.PI / 180; return `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`; };

export type Blip = { id: string; kind: "hostile" | "crew"; bearing: number; range: number };
/** Motion tracker. Hostiles are red triangles and crew are green squares; range runs from 0 (you) to 1. */
export function Tracker({ blips, label = "Motion tracker" }: { blips: Blip[]; label?: string }) {
  const hostile = blips.filter((b) => b.kind === "hostile").length;
  return (
    <div className="ns-tracker" role="img" aria-label={`${label}: ${hostile} hostile, ${blips.length - hostile} crew`}>
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="49" className="ns-tracker__field" />
        <path d="M50 1v98M1 50h98" /><circle cx="50" cy="50" r="33" /><circle cx="50" cy="50" r="17" /><circle cx="50" cy="50" r="17" className="ns-tracker__ping" />
        <path className="ns-tracker__self" d="M50 45l4 9h-8z" />
        {blips.map((b) => (
          <g key={b.id} transform={`translate(${at(b.range * 45, b.bearing)})`} data-kind={b.kind}>
            {b.kind === "hostile" ? <path d="M0-4L4 3.5H-4z" /> : <path d="M-3-3h6v6h-6z" />}
          </g>
        ))}
      </svg>
    </div>
  );
}

const points: Record<number, string> = { 0: "N", 45: "NE", 90: "E", 135: "SE", 180: "S", 225: "SW", 270: "W", 315: "NW" };
/** Heading strip. Shows 90 degrees either side of the bearing. */
export function Compass({ bearing, place }: { bearing: number; place?: string }) {
  const ticks = Array.from({ length: 13 }, (_, i) => Math.round(bearing / 15) * 15 + (i - 6) * 15);
  return (
    <div className="ns-compass" role="img" aria-label={`Heading ${bearing} degrees${place ? `, near ${place}` : ""}`}>
      <div className="ns-compass__strip">
        {ticks.map((t) => {
          const offset = (t - bearing) / 90, name = points[((t % 360) + 360) % 360];
          return Math.abs(offset) <= 1 && Math.abs(offset) > 0.24 ? <span key={t} style={{ insetInlineStart: `${50 + offset * 50}%` }} data-name={name ? true : undefined}>{name}</span> : null;
        })}
        <b className="ns-type-code">{bearing}°</b>
      </div>
      {place && <p>{place}</p>}
    </div>
  );
}

export type Mate = { slot: "A1" | "B2" | "C3"; name: string; health: number; shield: number; down?: boolean };
/** Crew list for a heads-up display. The slot code repeats what the colour says. */
export function CrewList({ crew }: { crew: Mate[] }) {
  return (
    <ul className="ns-crew" aria-label="Crew">
      {crew.map((m) => (
        <li key={m.slot} data-slot={m.slot} data-down={m.down || undefined}>
          <span className="ns-crew__slot ns-type-code">{m.slot}</span><span>{m.name}</span>
          <span className="ns-crew__state">{m.down ? "Down" : <span className="ns-sr">health {m.health}%, shield {m.shield}%</span>}</span>
          <span className="ns-crew__bars" aria-hidden style={{ "--hp": m.health / 100, "--sh": m.shield / 100 } as CSSProperties}><i /><i /></span>
        </li>
      ))}
    </ul>
  );
}

/** Ability slot. `charge` from 0 to 1; at 1 it is ready and hatched. */
export function AbilityChip({ label, charge, children, keycap }: { label: string; charge: number; children: ReactNode; keycap: string }) {
  return (
    <div className="ns-ability" data-ready={charge >= 1 || undefined} style={{ "--share": charge } as CSSProperties} role="img" aria-label={`${label}, key ${keycap}, ${charge >= 1 ? "ready" : `${Math.round(charge * 100)}% charged`}`}>
      <span>{children}</span><kbd className="ns-keycap">{keycap}</kbd>
    </div>
  );
}
