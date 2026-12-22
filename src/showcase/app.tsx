import { useEffect, useState } from "react";
import { accents, Icon, IconButton, Shell, type AccentName, type Theme } from "../lib";
import { ContractsScreen } from "./contracts";
import { EverydayApp } from "./everyday";
import { AssetsPage, ComponentsPage, RulesPage } from "./pages";
import { HudScreen, LoadoutScreen } from "./screens";
import { ServerScreen } from "./server";
import "./site.css";

const source = "https://github.com/deny-atk/negative-split";
const pages = { screens: "Examples", components: "Components", assets: "Assets", rules: "Rules" };
type Page = keyof typeof pages;
const read = (): Page => { const p = location.hash.slice(1).split("/")[0]; return p in pages ? (p as Page) : "screens"; };

// Storage can be switched off, and a remembered look is not worth an error
const recall = <T extends string>(key: string, allowed: readonly T[], fallback: T) => { try { const v = localStorage.getItem(key) as T; return allowed.includes(v) ? v : fallback; } catch { return fallback; } };
const keep = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* See above */ } };

export function App() {
  const [page, setPage] = useState(read), [accent, setAccent] = useState<AccentName>(() => recall("ns-accent", accents, "orange")), [theme, setTheme] = useState<Theme>(() => recall("ns-theme", ["dark", "light"], "dark"));
  useEffect(() => { keep("ns-accent", accent); keep("ns-theme", theme); }, [accent, theme]);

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
            <div><p>Components, icons, decals, patterns and a typeface, drawn after Bungie's Marathon and the designers it learned from. It works with plain HTML or React. Unofficial, and all original art. Everything here is live: tick a task, change the accent, switch the theme.</p>
              <a className="ns-button" data-tone="signal" href={source}><span className="ns-button__label">Get it on GitHub</span><Icon name="right" /></a></div></div>
          <section className="page"><h2 className="ns-type-wide">The server in the attic</h2><ServerScreen /></section>
          <section className="page"><div className="games"><h2 className="ns-type-wide">Back where it came from</h2><p>The same parts as an actual game, with a few extras that ordinary apps never load.</p></div></section>
          <ContractsScreen />
          <section className="page"><LoadoutScreen /></section>
          <section className="page page--bleed"><h3 className="ns-type-wide">Heads-up display</h3><HudScreen /></section>
        </>}
        {page === "components" && <ComponentsPage />}
        {page === "assets" && <AssetsPage />}
        {page === "rules" && <RulesPage />}
      </main>
      <footer className="site__foot"><p>An unofficial fan project. Marathon and Bungie are trademarks of Bungie, Inc., which has no part in this.</p><p><a href={source}>Source</a>, free to use under <a href={`${source}/blob/main/LICENSE`}>CC0</a>. Three fonts are under the <a href={`${source}#licences`}>Open Font License</a>.</p></footer>
    </Shell>
  );
}
