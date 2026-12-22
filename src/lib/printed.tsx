import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon, Mark, type MarkName } from "./art";
import { cx } from "./cx";
import { drawSwarm } from "./draw";
import { accentProps, type Accent } from "./shell";
import "./printed.css";

export type TerminalPage = { heading: string; body: ReactNode };
/** Text on a dark screen, a page at a time: logs, journals, long answers. Page Up, Page Down and the arrow keys turn them while it has focus. */
export function Terminal({ title, note, pages }: { title: string; note?: string; pages: TerminalPage[] }) {
  const [page, setPage] = useState(0);
  const turn = (by: number) => setPage((p) => Math.min(pages.length - 1, Math.max(0, p + by)));
  return (
    <section className="ns-terminal" aria-label={title} tabIndex={0} onKeyDown={(e) => {
      const by = ({ PageDown: 1, ArrowRight: 1, PageUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
      if (by) { e.preventDefault(); turn(by); }
    }}>
      <header><span>{title}</span>{note && <span>{note}</span>}</header>
      <div className="ns-terminal__page" aria-live="polite"><h3>{pages[page].heading}</h3>{pages[page].body}</div>
      <footer>
        <button type="button" onClick={() => turn(-1)} disabled={page === 0}>Previous</button>
        <span>Page {page + 1} of {pages.length}</span>
        <button type="button" onClick={() => turn(1)} disabled={page === pages.length - 1}>Next</button>
      </footer>
    </section>
  );
}

export type Step = { figure: ReactNode; text: string; parts?: { count: number; name: string }[]; avoid?: ReactNode };
/** Instruction sheet: numbered drawings first, few words, and what not to do crossed out. */
export function StepSheet({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <section className="ns-assembly ns-paper" aria-label={title}>
      <h3 className="ns-type-wide">{title}</h3>
      <ol>
        {steps.map((s, i) => (
          <li key={s.text}>
            <span className="ns-assembly__no" aria-hidden>{i + 1}</span>
            {s.parts && <ul>{s.parts.map((p) => <li key={p.name}><b>{p.count}×</b> {p.name}</li>)}</ul>}
            <div className="ns-assembly__figure" aria-hidden>{s.figure}</div>
            {s.avoid && <div className="ns-assembly__avoid" aria-hidden>{s.avoid}</div>}
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Introduces a project or a brand: the mark, two notes on it with leader lines, and its colours. */
export function MarkSheet({ name, about, mark, accent, notes, chips }: { name: string; about: string; mark: MarkName; accent?: Accent; notes: [string, string]; chips: { name: string; value: string }[] }) {
  return (
    <section className="ns-sheet" aria-label={`${name} identity sheet`} {...accentProps(accent)}>
      <div className="ns-sheet__mark"><Mark name={mark} /></div>
      <p className="ns-sheet__note">{notes[0]}</p><p className="ns-sheet__note">{notes[1]}</p>
      <h3 className="ns-type-wide">{name}</h3>
      <div className="ns-sheet__foot">
        <Mark name={mark} /><p>{about}</p>
        <ul>{chips.map((c) => <li key={c.name} style={{ background: c.value }}><span>{c.name}</span></li>)}</ul>
      </div>
    </section>
  );
}

/** Size label in the manner of a shoe box: one large value, the same value in other systems beneath. */
export function SizeTag({ title, value, unit, also, code }: { title: string; value: string; unit: string; also: { unit: string; value: string }[]; code?: string }) {
  return (
    <div className="ns-size ns-paper">
      <p>{title}</p>
      <p className="ns-size__value ns-type-wide">{value}<small>{unit}</small></p>
      <dl>{also.map((a) => <div key={a.unit}><dt>{a.unit}</dt><dd>{a.value}</dd></div>)}</dl>
      {code && <><span className="ns-size__bars" aria-hidden /><span className="ns-type-code">{code}</span></>}
    </div>
  );
}

/** A flock of small triangles that thickens along a curve. For covers and empty space, not behind text. */
export function Swarm({ seed = 4, count = 900, className }: { seed?: number; count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => drawSwarm(ref.current!, { seed, count }), [seed, count]);
  return <canvas ref={ref} aria-hidden className={cx("ns-swarm", className)} />;
}

/** Running strip of short facts. Set still by default; `moving` scrolls it and can be paused by hovering. */
export function Ticker({ items, moving }: { items: string[]; moving?: boolean }) {
  const run = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>{items.map((t) => <li key={t}>{t}<Icon name="plus" /></li>)}</ul>
  );
  return <div className="ns-ticker ns-type-code" data-moving={moving || undefined}>{run(false)}{run(true)}</div>;
}
