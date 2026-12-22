import { useEffect, useState } from "react";
import { accents, IconButton, Shell, type AccentName, type Theme } from "../lib";
import { ContractsScreen } from "./contracts";
import { EverydayApp } from "./everyday";
import { AssetsPage, ComponentsPage, RulesPage } from "./pages";
import { HudScreen, LoadoutScreen } from "./screens";
import "./site.css";

const pages = { screens: "Examples", components: "Components", assets: "Assets", rules: "Rules" };
type Page = keyof typeof pages;
const read = (): Page => { const p = location.hash.slice(1).split("/")[0]; return p in pages ? (p as Page) : "screens"; };

export function App() {
  const [page, setPage] = useState(read), [accent, setAccent] = useState<AccentName>("orange"), [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const onHash = () => setPage(read());
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);
  // The target may only exist after the page has rendered
  useEffect(() => {
    const target = location.hash.includes("/") && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView(); else scrollTo(0, 0);
  }, [page]);

  return (
    <Shell accent={accent} theme={theme} className="site">
      <header className="site__top">
        <a href="#screens" className="site__mark ns-type-code ns-type-split" aria-label="Negative Split, home">Negative split</a>
        <div className="site__set">
          <div className="swatches" role="group" aria-label="Accent">{accents.map((a) => <button key={a} type="button" data-accent={a} aria-pressed={a === accent} aria-label={a} title={a} onClick={() => setAccent(a)}><i /></button>)}</div>
          <IconButton icon={theme === "dark" ? "sun" : "moon"} label={theme === "dark" ? "Use the light theme" : "Use the dark theme"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} />
        </div>
        <nav aria-label="Main">{Object.entries(pages).map(([id, label]) => <a key={id} href={`#${id}`} aria-current={id === page ? "page" : undefined}>{label}</a>)}</nav>
      </header>
      <main>
        <h1 className="ns-sr">Negative Split: {pages[page]}</h1>
        {page === "screens" && <>
          <EverydayApp />
          <div className="page intro"><p className="ns-type-wide">An interface kit for your own apps, with the nerve of a game menu.</p>
            <p>Components, icons, decals, patterns and a typeface, drawn after Bungie's Marathon and the designers it learned from. It works with plain HTML or React. Unofficial, and all original art. Everything here is live: tick a task, change the accent, switch the theme.</p></div>
          <section className="page"><h2 className="ns-type-wide">Or a job board</h2></section><ContractsScreen />
          <section className="page"><h2 className="ns-type-wide">Or a backpack</h2><LoadoutScreen /></section>
          <section className="page page--bleed"><h2 className="ns-type-wide">Or a heads-up display</h2><HudScreen /></section>
        </>}
        {page === "components" && <ComponentsPage />}
        {page === "assets" && <AssetsPage />}
        {page === "rules" && <RulesPage />}
      </main>
      <footer className="site__foot"><p>An unofficial fan project. Marathon and Bungie are trademarks of Bungie, Inc., which has no part in this.</p></footer>
    </Shell>
  );
}
