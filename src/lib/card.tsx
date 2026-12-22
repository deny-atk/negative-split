import { useMemo, useState, type ReactNode } from "react";
import { Button } from "./button";
import { cx, seedOf } from "./cx";
import { tearPath } from "./draw";
import { Bar } from "./progress";
import { accentProps, type Accent } from "./shell";
import "./card.css";

/** The stepped seam. The seed decides the steps, so one card always tears the same way. */
export function Tear({ seed }: { seed: number }) {
  const d = useMemo(() => tearPath(seed), [seed]);
  return <svg className="ns-tear" viewBox="0 0 16 4" preserveAspectRatio="none" aria-hidden shapeRendering="crispEdges"><path d={d} /></svg>;
}

export type CardStep = { id: string; label: string; value: number; max: number; /** Small square at the end of the row: a reward, a due day, a cost. */ note?: ReactNode };
type SplitCardProps = {
  title: string; tag?: string; accent?: Accent; className?: string;
  /** Place in a series, printed after the title. */
  part?: [number, number];
  /** Heading without the accent fill, for everything but the few that matter most. */
  plain?: boolean;
  children: ReactNode;
  /** A second side to the upper half, and the two button labels that turn it over and back. */
  back?: { open: string; close: string; content: ReactNode };
  steps?: CardStep[]; actions?: ReactNode; seed?: number;
};

/** Something with a goal: a project, a trip, a course, a recipe. What it is sits above the tear, what is left to do below. */
export function SplitCard({ title, tag, accent, className, part, plain, children, back, steps = [], actions, seed = seedOf(title) }: SplitCardProps) {
  const [turned, setTurned] = useState(false);
  return (
    <article className={cx("ns-split", className)} data-plain={plain || undefined} {...accentProps(accent)}>
      <div className="ns-split__top ns-paper">
        <h3 className="ns-split__title ns-type-wide">{title}{part && <span> [{part[0]}/{part[1]}]</span>}</h3>
        <div className="ns-split__body">{tag && <span className="ns-split__tag">{tag}</span>}<div>{turned ? back?.content : children}</div></div>
      </div>
      <div className="ns-split__bottom ns-paper">
        <Tear seed={seed} />
        {steps.map((s) => (
          <div key={s.id} className="ns-split__step">
            <p>{s.label}</p><Bar value={s.value} max={s.max} label={s.label} />
            {s.note !== undefined && <span className="ns-split__note">{s.note}</span>}
          </div>
        ))}
        {(back || actions) && <div className="ns-split__acts">
          {back && <Button tone="solid" icon={turned ? "left" : "info"} onClick={() => setTurned(!turned)}>{turned ? back.close : back.open}</Button>}{actions}
        </div>}
      </div>
    </article>
  );
}
