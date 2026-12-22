import { useState } from "react";
import { Mark } from "../lib/art";
import { SplitCard } from "../lib/card";
import { MosaicPlate } from "../lib/mosaic";
import { FooterBar, NavTabs, SideMenu } from "../lib/nav";
import { LevelPlate, Profile } from "../lib/plate";
import { Capsule } from "../lib/progress";
import { crew, relay } from "./art";
import { accentProps } from "../lib/shell";
import { boards, houses, type House } from "./data";
import "./contracts.css";

const all = Object.keys(houses) as House[];

/** A job board from a made-up game: every part of it is a library component. */
export function ContractsScreen() {
  const [house, setHouse] = useState<House>("orrery");
  const [page, setPage] = useState("contracts");
  const [quiet, setQuiet] = useState(false);
  const board = boards[house], { name, mark, accent } = houses[house];

  return (
    <div className="board" {...accentProps(accent)} data-quiet={quiet || undefined}>
      <MosaicPlate className="board__sky" src={page === "agent" ? crew[board.agent.face] : relay} alt="" dot={2} shift={0.16}
        seed={all.indexOf(house) + 3} inks={["var(--ns-ground)", "var(--ns-system)", "var(--ns-accent)"]} />
      <header className="board__top">
        <Capsule label="Your resources" cells={[
          { label: "Runner level", value: 24, icon: "sprint", tone: "signal", share: 0.7 },
          { label: "Insertion keys", value: 3, icon: "key", tone: "dark" },
          { label: "Vault space", value: "112/140", icon: "pack" },
          { label: "Credits", value: "18,206", icon: "credit" },
        ]} />
        <NavTabs label="Houses" keys={["Q", "E"]} value={house} onChange={(id) => setHouse(id as House)}
          items={all.map((h) => ({ id: h, label: houses[h].code, count: boards[h].fresh }))} />
      </header>
      <div className="board__body">
        <aside className="board__side">
          <LevelPlate title={`Rank ${board.standing.rank}`} value={board.standing.value} max={board.standing.max} unit="rep" mark={mark} />
          <SideMenu label={name} value={page} onChange={setPage}
            items={[{ id: "agent", label: "Agent" }, { id: "contracts", label: "Contracts" }, { id: "upgrades", label: "Upgrades" }]} />
        </aside>
        {page === "contracts" && (
          <div className="board__cards">{board.contracts.map((c) => <SplitCard key={house + c.title} title={c.title} part={c.step} tag={c.kind} plain={c.kind === "Standard"} seed={c.seed} back={{ open: "Show story", close: "Show brief", content: c.story }}
            steps={c.objectives.map((o) => ({ ...o, note: <><Mark name={mark} /><span className="ns-sr">Reputation: </span>{o.reward}</> }))}>{c.brief}</SplitCard>)}</div>
        )}
        {page === "agent" && (
          <Profile className="board__agent" name={board.agent.name} role={`Speaks for ${name}`}><p>{board.agent.about}</p></Profile>
        )}
        {page === "upgrades" && (
          <Profile className="board__agent" name="Closed" role="Upgrades open at rank 5">
            <p>Finish contracts for {name} to raise your rank. You are at rank {board.standing.rank}.</p>
          </Profile>
        )}
      </div>
      <FooterBar hints={[
        { key: "H", label: quiet ? "Show menu" : "Hide menu", onPress: () => setQuiet(!quiet) },
      ]}><span>3 crew online</span></FooterBar>
    </div>
  );
}
