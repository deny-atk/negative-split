import { useEffect, useRef, useState, type ReactNode } from "react";
import { accents, Icon, icons, Mark, marks, type IconName, type MarkName } from "../lib";
import { patterns, type PatternName } from "../lib/art/patterns";
import { entries } from "./catalogue";
import decals from "./decals.json";

function Copy({ text, label = "Copy" }: { text: string | (() => string); label?: string }) {
  const [state, setState] = useState(label);
  const copy = async () => {
    try { await navigator.clipboard.writeText(typeof text === "string" ? text : text()); setState("Copied"); } catch { setState("Copy blocked"); }
    setTimeout(() => setState(label), 1400);
  };
  return <button type="button" className="copy" onClick={copy}>{state}</button>;
}

/** The demo's own markup, so a page without React can paste it. Drawn canvases become the matching custom element. */
function plainHtml(demo: HTMLElement) {
  const copy = demo.cloneNode(true) as HTMLElement;
  copy.querySelectorAll("canvas").forEach((c) => c.replaceWith(document.createElement(c.className)));
  return copy.innerHTML;
}

function EntryDemo({ children, name, code, file }: { children: ReactNode; name: string; code: string; file: string }) {
  const demo = useRef<HTMLDivElement>(null), install = `npx shadcn add https://deny-atk.github.io/negative-split/r/${file}.json`;
  return <>
    <div className="entry__demo" ref={demo}>{children}</div>
    <div className="entry__code"><pre tabIndex={0} aria-label={`${name} code`}><code>{code}</code></pre><div><Copy text={code} label="Copy JSX" /><Copy text={() => plainHtml(demo.current!)} label="Copy HTML" /></div></div>
    <div className="entry__code"><pre tabIndex={0} aria-label="Install command"><code>{install}</code></pre><Copy text={install} /></div>
  </>;
}

export function ComponentsPage() {
  const [at, setAt] = useState("");
  useEffect(() => {
    // The entry under the top third of the window is the one being read
    const watch = new IntersectionObserver((seen) => { const now = seen.find((s) => s.isIntersecting); if (now) setAt(now.target.id); }, { rootMargin: "-15% 0px -80%" });
    document.querySelectorAll(".entry").forEach((e) => watch.observe(e));
    return () => watch.disconnect();
  }, []);
  return (
    <div className="page page--split">
      <nav className="toc" aria-label="Components">{entries.map((e) => <a key={e.id} href={`#components/${e.id}`} aria-current={at === `components/${e.id}` ? "location" : undefined}>{e.name}</a>)}</nav>
      <div className="entries">
        {entries.map((e) => (
          <section key={e.id} id={`components/${e.id}`} className="entry">
            <h2 className="ns-type-wide">{e.name}</h2><p className="entry__use">{e.use}</p>
            <EntryDemo name={e.name} code={e.code} file={e.file}>{e.demo()}</EntryDemo>
          </section>
        ))}
      </div>
    </div>
  );
}

const stock: Record<string, [string, string]> = {
  "keep-clear": ["#f03a35", "#111211"], "race-number": ["#ecede8", "#1800ff"], "way-up": ["#bbbdc4", "#111211"], "no-stacking": ["#ffd21f", "#111211"], "lift-point": ["#1800ff", "#ecede8"], "part-tag": ["#5fe3b0", "#111211"],
  "register-target": ["#141514", "#c2fe0c"], "finish-run": ["#ecede8", "#111211"], "mark-strip": ["#2d2e32", "#ecede8"], "split-wordmark": ["#c2fe0c", "#111211"], "corner-code": ["#ff86b4", "#111211"], "handle-first": ["#ff9d1c", "#111211"],
};
const title = (s: string) => s[0].toUpperCase() + s.slice(1).replaceAll("-", " ");

export function AssetsPage() {
  const [icon, setIcon] = useState<IconName>("home");
  return (
    <div className="page assets">
      <section><h2 className="ns-type-wide">Without React</h2><p>One stylesheet and one small script. The <a href="./example.html">example page</a> uses both and nothing else.</p>
        <div className="row"><a href="./assets/kit/negative-split.css" download>All styles</a><a href="./assets/kit/negative-split.js" download>Script</a><a href="./assets/kit/theme.css" download>Colours and type only</a></div></section>
      <section><h2 className="ns-type-wide">Decals</h2><p>Lettering is outlined, so these need no font. They take the current colour when inlined.</p>
        <ul className="decals">{decals.map((d) => <li key={d} data-name={d} style={{ background: stock[d][0], color: stock[d][1] }}>
          <span className="decal" style={{ "--src": `url("./assets/decals/${d}.svg")` } as React.CSSProperties} role="img" aria-label={title(d)} /><a href={`./assets/decals/${d}.svg`} download>{title(d)}</a></li>)}</ul></section>
      <section><h2 className="ns-type-wide">Marks and accents</h2><p>Six marks for projects, lists or app icons, and six accents. Setting <code>data-accent</code> on any element recolours everything inside it. The two are independent.</p>
        <ul className="marks">{(Object.keys(marks) as MarkName[]).map((m, i) => <li key={m} data-accent={accents[i]}><Mark name={m} /><h3 className="ns-type-wide">{title(m)}</h3><p>on {accents[i]}</p><a href={`./assets/marks/${m}.svg`} download>Download<span className="ns-sr"> {m} mark</span></a></li>)}</ul></section>
      <section><h2 className="ns-type-wide">Icons</h2><p>{Object.keys(icons).length} icons on a 24-unit grid. Solid parts carry the shape at small sizes.</p>
        <div className="icons"><ul>{(Object.keys(icons) as IconName[]).map((n) => <li key={n}><button type="button" aria-pressed={n === icon} onClick={() => setIcon(n)}><Icon name={n} /><span>{n}</span></button></li>)}</ul>
          <aside aria-live="polite"><Icon name={icon} /><div className="icons__sizes" aria-hidden>{[16, 24, 40].map((s) => <Icon key={s} name={icon} style={{ inlineSize: s, blockSize: s }} />)}</div><h3 className="ns-type-wide">{title(icon)}</h3><Copy key={icon} text={`<Icon name="${icon}" />`} label="Copy JSX" /><a href={`./assets/icons/${icon}.svg`} download>Download SVG</a></aside></div></section>
      <section><h2 className="ns-type-wide">Patterns</h2><p>Each is a class that prints in the current colour, and a tile you can download.</p>
        <ul className="patterns">{(Object.keys(patterns) as PatternName[]).map((p) => <li key={p}><div className={`ns-pattern-${p}`} /><h3>{title(p)}</h3><p>{patterns[p].use}</p><a href={`./assets/patterns/${p}.svg`} download>Download<span className="ns-sr"> {p} tile</span></a></li>)}</ul></section>
      <section><h2 className="ns-type-wide">Splitgrid</h2><p>A typeface drawn by a script from lines on a grid. Turn on stylistic set 1 and every letter breaks at the same height.</p>
        <div className="specimen ns-type-code"><p>ABCDEFGHIJKLM<br />NOPQRSTUVWXYZ<br />0123456789 &?!#%</p><p className="specimen__heavy ns-type-split">Second half<br />faster</p></div>
        <div className="row"><a href="./assets/fonts/Splitgrid-Regular.ttf" download>Regular, TTF</a><a href="./assets/fonts/Splitgrid-Heavy.ttf" download>Heavy, TTF</a><a href="./assets/tokens.json" download>Design tokens, JSON</a></div></section>
    </div>
  );
}

const colours = [["Ground", "--ns-ground", "The room. Warm black, or near-white in the light theme."], ["Paper", "--ns-paper", "Anything to read and decide on."], ["Signal", "--ns-signal", "The current place or the main action. One per view."], ["System", "--ns-system", "The interface itself speaking. Overlays only."], ["Danger", "--ns-danger", "Loss that cannot be undone."], ["Accent", "--ns-accent", "Whatever this part is about. Swaps by data-accent."]];
const faces = [["ns-type-wide", "Where am I?", "Archivo, 125% wide", "Places, titles and tabs"], ["", "Everything you read, from a brief to a number in a table.", "Chivo Mono", "Text and data"], ["ns-type-code", "Level 4 / 27 / A1-04", "Splitgrid", "Levels, counters and codes of up to about ten characters"], ["ns-type-name", "Marta Oyelaran", "Libre Caslon Condensed", "Names of people"]];
const influences: [string, string, string, string][] = [
  ["Marathon menus, 2026", "Grey contract cards, faction recolouring, tier strips, a blue system overlay", "Split card, accents, tiles and levels, system window", "https://www.gamesradar.com/games/fps/marathon-factions/"],
  ["The Designers Republic", "Flat team marks shown on sheets with leader lines and notched colour chips", "Marks, mark sheet", "https://typeface.agency/design-thought/on-how-the-designers-republic-sculpted-childhoods/"],
  ["Ghost in the Shell, 1995", "Tank sights made of a ticked ring, a heavy inner ring and short broken arcs", "Gauge", "https://scifiinterfaces.com/2013/08/09/r-3000-spider-tank-vision/"],
  ["Marathon, 1994", "Paged terminals between dark red bars; red triangles and green squares on the motion sensor", "Terminal, motion tracker", "https://marathon.bungie.org/story/"],
  ["IKEA", "Joseph Cross kept it in the style guide for its modular, fastener-free furniture", "Step sheet", "https://www.readergrev.com/p/exit-interview-joseph-cross-marathon"],
  ["Formula 1 and MotoGP", "Named by Cross as influences; the timing screen is our own reading", "Standings, race number decal", "https://80.lv/articles/marathon-art-director-shares-the-team-s-creative-influences"],
  ["Sneaker design", "Cross describes being a sneaker head; the box label is our own reading", "Size tag", "https://www.readergrev.com/p/exit-interview-joseph-cross-marathon"],
  ["Kurppa Hosk's launch work", "Stepped lime text blocks and clouds of small triangles", "Step label, swarm", "https://abduzeedo.com/marathon-brand-identity-kurppa-hosk"],
];

export function RulesPage() {
  return (
    <div className="page rules">
      <section><h2 className="ns-type-wide">Colour</h2><ul className="colours">{colours.map(([n, v, u]) => <li key={n}><i style={{ background: `var(${v})` }} /><h3>{n}</h3><code>{v}</code><p>{u}</p></li>)}</ul></section>
      <section><h2 className="ns-type-wide">Type</h2><p>Players called Marathon's menus “fontslop” because one page mixed so many faces and sizes. Here each face has one job, and a view uses three at most.</p>
        <ul className="faces">{faces.map(([c, s, f, u]) => <li key={f}><p className={c}>{s}</p><div><h3>{f}</h3><p>{u}</p></div></li>)}</ul></section>
      <section><h2 className="ns-type-wide">Keep it readable</h2><ul className="keep">
        <li>Nothing meant to be read is smaller than 13 px.</li><li>Colour never works alone. Levels have notches and a number, changes have a plus or minus.</li><li>The split belongs to cards with a goal. Using it everywhere would stop it meaning anything.</li><li>Dither, swarms and patterns stay behind or beside text.</li><li>Movement stops when the reader has asked for less of it.</li></ul></section>
      <section><h2 className="ns-type-wide">Where it comes from</h2><div className="scroll"><table><thead><tr><th scope="col">Source</th><th scope="col">What was there</th><th scope="col">What it became</th></tr></thead><tbody>{influences.map(([n, saw, made, link]) => <tr key={n}><th scope="row"><a href={link}>{n}</a></th><td>{saw}</td><td>{made}</td></tr>)}</tbody></table></div>
        <p>Everything here was drawn for this kit. It contains no Bungie logos, names, fonts or art, and nothing traced from other artists' work.</p></section>
    </div>
  );
}
