import { useState, type CSSProperties, type PointerEvent } from "react";
import { cx } from "./cx";
import "./charts.css";

type Format = (value: number) => string;
const plain: Format = (v) => v.toLocaleString();
/** The next round number at or above the data, for the top of an axis. */
function ceiling(max: number) {
  if (max <= 0) return 1;
  const unit = 10 ** Math.floor(Math.log10(max));
  return [1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((s) => s * unit >= max)! * unit;
}

export type Point = { label: string; value: number };
type ChartProps = { label: string; data: Point[]; format?: Format; className?: string };

/** The figures behind a chart, for screen readers. */
const Table = ({ label, data, format = plain }: ChartProps) => (
  <table className="ns-sr"><caption>{label}</caption><tbody>{data.map((d) => <tr key={d.label}><th scope="row">{d.label}</th><td>{format(d.value)}</td></tr>)}</tbody></table>
);

/** One figure that matters, with how it moved. Say what it is compared with in `than`. */
export function Stat({ label, value, change, than, good }: { label: string; value: string; change?: string; than?: string; good?: boolean }) {
  return <div className="ns-stat"><p>{label}</p><p className="ns-stat__value ns-type-wide">{value}</p>{change && <p className="ns-stat__change" data-good={good}><b>{change}</b> {than}</p>}</div>;
}

/** Amounts side by side. The one in `focus` takes the accent and prints its value; pointing at another shows the rest. */
export function ColumnChart({ label, data, format = plain, focus, className }: ChartProps & { focus?: string }) {
  const top = ceiling(Math.max(...data.map((d) => d.value)));
  return (
    <figure className={cx("ns-chart ns-columns", className)}>
      <div className="ns-columns__plot" aria-hidden style={{ "--ticks": format(top).length } as CSSProperties}>
        <span className="ns-chart__tick" style={{ insetBlockStart: 0 }}>{format(top)}</span><span className="ns-chart__tick" style={{ insetBlockStart: "50%" }}>{format(top / 2)}</span>
        <div className="ns-columns__bars">{data.map((d) => (
          <div key={d.label} className="ns-column" data-focus={d.label === focus || undefined} style={{ "--share": d.value / top } as CSSProperties}><b>{format(d.value)}</b><i /><span>{d.label}</span></div>))}</div>
      </div>
      <Table {...{ label, data, format }} />
    </figure>
  );
}

/** One measure over time. Point anywhere on it to read the nearest value; the latest is printed at the end. */
export function LineChart({ label, data, format = plain, className }: ChartProps) {
  const [at, setAt] = useState<number>();
  const values = data.map((d) => d.value), low = Math.min(...values), high = Math.max(...values), room = (high - low || 1) * 0.12;
  const x = (i: number) => (i / Math.max(1, data.length - 1)) * 100, y = (v: number) => 100 - ((v - low + room) / (high - low + room * 2)) * 100;
  const read = (e: PointerEvent<HTMLElement>) => { const box = e.currentTarget.getBoundingClientRect(); setAt(Math.round(Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)) * (data.length - 1))); };
  const shown = at ?? data.length - 1, line = data.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(2)} ${y(d.value).toFixed(2)}`).join("");
  return (
    <figure className={cx("ns-chart ns-line", className)}>
      <p className="ns-line__read" aria-hidden><b>{format(data[shown].value)}</b> {data[shown].label}</p>
      <div className="ns-line__plot" aria-hidden onPointerMove={read} onPointerDown={read} onPointerLeave={() => setAt(undefined)}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path className="ns-line__path" d={line} /></svg>
        {at !== undefined && <s style={{ insetInlineStart: `${x(shown)}%` }} />}<i style={{ insetInlineStart: `${x(shown)}%`, insetBlockStart: `${y(data[shown].value)}%` }} />
      </div>
      <div className="ns-line__ends" aria-hidden><span>{data[0].label}, {format(data[0].value)}</span><span>{data[data.length - 1].label}</span></div>
      <Table {...{ label, data, format }} />
    </figure>
  );
}

export type Day = { date: string; /** 0 for nothing, up to 4. */ amount: 0 | 1 | 2 | 3 | 4; note?: string };
/** Days as squares, a week to a column, starting on the weekday of the first date. For habits and journals. */
export function DayGrid({ label, days, className }: { label: string; days: Day[]; className?: string }) {
  const start = (new Date(`${days[0].date}T00:00`).getDay() + 6) % 7, active = days.filter((d) => d.amount).length;
  const name = (d: Day) => `${new Date(`${d.date}T00:00`).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}: ${d.note ?? (d.amount ? `${d.amount} of 4` : "nothing")}`;
  return (
    <figure className={cx("ns-chart ns-days", className)} role="img" aria-label={`${label}: ${active} of ${days.length} days`}>
      <div className="ns-days__scroll"><div className="ns-days__grid">{days.map((d, i) => <i key={d.date} data-amount={d.amount} title={name(d)} style={i ? undefined : { gridRowStart: start + 1 }} />)}</div></div>
      <p><b>{active}</b> of {days.length} days</p>
    </figure>
  );
}
