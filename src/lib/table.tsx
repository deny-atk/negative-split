import { useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./cx";
import { accentProps, type Accent } from "./shell";
import "./table.css";

export type Column<T> = { key: string; label: string; end?: boolean; /** What to sort by. Leave out for a column that cannot be sorted. */ sort?: (row: T) => string | number; cell: (row: T) => ReactNode };

/** Rows of records. Sortable headings are real buttons; wide tables scroll sideways inside their own frame. */
export function DataTable<T extends { id: string }>({ caption, columns, rows, start, className }:
  { caption: string; columns: Column<T>[]; rows: T[]; start?: { key: string; down?: boolean }; className?: string }) {
  const [by, setBy] = useState<{ key: string; down?: boolean } | undefined>(start);
  const sort = columns.find((c) => c.key === by?.key)?.sort;
  const shown = sort ? [...rows].sort((a, b) => {
    const x = sort(a), y = sort(b);
    return (typeof x === "string" ? x.localeCompare(String(y)) : x - Number(y)) * (by?.down ? -1 : 1);
  }) : rows;
  return (
    <div className={cx("ns-table", className)} tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption className="ns-sr">{caption}</caption>
        <thead><tr>{columns.map((c) => (
          <th key={c.key} scope="col" data-end={c.end || undefined} aria-sort={by?.key === c.key ? (by.down ? "descending" : "ascending") : undefined}>
            {c.sort ? <button type="button" onClick={() => setBy({ key: c.key, down: by?.key === c.key && !by.down })}>{c.label}</button> : c.label}
          </th>))}</tr></thead>
        <tbody>{shown.map((r) => <tr key={r.id}>{columns.map((c) => <td key={c.key} data-end={c.end || undefined}>{c.cell(r)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export type Comparison = { label: string; value: number; was?: number; max: number; unit?: string; lowerIsBetter?: boolean };
/** One set of figures against another: this month and last, this phone and that. Direction is written out, not only coloured. */
export function CompareTable({ rows, caption }: { rows: Comparison[]; caption: string }) {
  return (
    <table className="ns-compare">
      <caption className="ns-sr">{caption}</caption>
      <tbody>
        {rows.map((s) => {
          const change = s.was === undefined ? 0 : Math.round((s.value - s.was) * 100) / 100, better = s.lowerIsBetter ? change < 0 : change > 0;
          return (
            <tr key={s.label}>
              <th scope="row">{s.label}</th>
              <td className="ns-compare__track" aria-hidden><i style={{ inlineSize: `${(s.value / s.max) * 100}%` }} />{s.was !== undefined && <em style={{ insetInlineStart: `${(s.was / s.max) * 100}%` }} />}</td>
              <td className="ns-compare__value">{s.value}{s.unit}</td>
              <td className="ns-compare__change" data-better={change ? better : undefined}>{change ? <>{change > 0 ? "+" : "−"}{Math.abs(change)}<span className="ns-sr">{better ? " better" : " worse"}</span></> : "="}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export type Standing = { name: string; accent?: Accent; values: { text: string; mark?: "best" | "own" }[]; total: string; out?: boolean };
/** Ranked rows, for anything with an order. The best figure in a column is filled; a row's own best is outlined. */
export function Standings({ caption, rows, columns, nameLabel = "Name", totalLabel = "Total" }: { caption: string; rows: Standing[]; columns: string[]; nameLabel?: string; totalLabel?: string }) {
  return (
    <div className="ns-standings" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption>{caption}</caption>
        <thead><tr><th scope="col"><span className="ns-sr">Position</span></th><th scope="col">{nameLabel}</th>{columns.map((s) => <th key={s} scope="col">{s}</th>)}<th scope="col">{totalLabel}</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.name} data-out={r.out || undefined} {...accentProps(r.accent) as { style?: CSSProperties }}>
              <td className="ns-type-code">{r.out ? "–" : i + 1}</td>
              <th scope="row"><i /><span>{r.name}</span></th>
              {r.values.map((s, j) => <td key={j}><span data-mark={s.mark}>{s.text}{s.mark && <span className="ns-sr">{s.mark === "best" ? ", best of all" : ", own best"}</span>}</span></td>)}
              <td>{r.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
