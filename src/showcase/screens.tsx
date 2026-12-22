import { useState, type ReactNode } from "react";
import { Bar, Button, CompareTable, HoldButton, LevelTag, Tile, TileGrid, type Comparison, type IconName, type Level } from "../lib";
import { AbilityChip, Compass, CrewList, Tracker } from "../lib/game";
import { relay } from "./art";
import { goods } from "./drawings";
import "./screens.css";

type Gear = { id: string; name: string; kind: IconName; tier: Level; stat: string; count?: number; size?: [number, number]; art: ReactNode; note: string; stats: Comparison[] };
const tiers = ["", "Standard", "Enhanced", "Deluxe", "Superior", "Prototype"];
const gun = (damage: number, rate: number, kick: number, weight: number): Comparison[] => [
  { label: "Damage", value: damage, was: 34, max: 60 }, { label: "Fire rate", value: rate, was: 540, max: 900 },
  { label: "Kick", value: kick, was: 41, max: 100, lowerIsBetter: true }, { label: "Weight", value: weight, was: 5, max: 10, unit: " kg", lowerIsBetter: true },
];
const pack: Gear[] = [
  { id: "longhand", name: "Longhand", kind: "weapon", tier: 4, stat: "42 dmg", size: [2, 1], art: goods.rifle, note: "Orrery built it to survey. Someone found out it also points at people.", stats: gun(42, 480, 33, 6) },
  { id: "cobalt", name: "Cobalt", kind: "weapon", tier: 3, stat: "29 dmg", size: [2, 1], art: goods.carbine, note: "Short, loud and cheap to feed.", stats: gun(29, 780, 58, 3) },
  { id: "graft", name: "Skin graft", kind: "medical", tier: 3, stat: "+60", count: 2, art: goods.medkit, note: "Heals 60 over four seconds. Do not peel early.", stats: [{ label: "Heals", value: 60, was: 40, max: 100 }, { label: "Time to use", value: 4, was: 3, max: 8, unit: " s", lowerIsBetter: true }] },
  { id: "milk", name: "Kumo whole", kind: "ration", tier: 2, stat: "+25", count: 3, art: goods.milk, note: "Restores stamina. Best before the end of the world.", stats: [{ label: "Stamina", value: 25, was: 15, max: 50 }] },
  { id: "cell", name: "Shield cell", kind: "battery", tier: 2, stat: "+40", count: 4, art: goods.cell, note: "Refills 40 shield. Hums.", stats: [{ label: "Shield", value: 40, was: 40, max: 100 }] },
  { id: "rounds", name: "Rounds", kind: "ammo", tier: 1, stat: "7 mm", count: 80, art: goods.rounds, note: "Fits Longhand and most things that kick.", stats: [{ label: "Penetration", value: 22, was: 18, max: 40 }] },
  { id: "core", name: "Faulty core", kind: "core", tier: 5, stat: "Quest", art: goods.core, note: "Belongs to Orrery. Insists that you are eleven metres underground.", stats: [{ label: "Worth", value: 4200, max: 5000 }] },
  { id: "tape", name: "Goodnight tape", kind: "file", tier: 4, stat: "1.1k", art: goods.tape, note: "Forty minutes of a town saying goodnight. Nulla pays by the minute.", stats: [{ label: "Worth", value: 1100, max: 5000 }] },
];

export function LoadoutScreen() {
  const [items, setItems] = useState(pack);
  const [picked, setPicked] = useState("longhand");
  const item = items.find((i) => i.id === picked);
  return (
    <div className="loadout">
      <TileGrid label="Backpack" note={`${items.length}/16`} columns={4} rows={4}>
        {items.map((i) => <Tile key={i.id} name={i.name} icon={i.kind} level={i.tier} levelLabel={`${tiers[i.tier]}, tier ${i.tier}`} fact={i.stat} count={i.count} size={i.size} art={i.art} selected={i.id === picked} onClick={() => setPicked(i.id)} />)}
      </TileGrid>
      <section className="loadout__detail" aria-label="Selected item" aria-live="polite">
        {item ? <>
          <div className="loadout__art ns-marks" data-level={item.tier}>{item.art}</div>
          <div className="loadout__title"><h3 className="ns-type-wide">{item.name}</h3><LevelTag level={item.tier} prefix="T" label={`Tier ${item.tier}`} /><span>{tiers[item.tier]}</span></div>
          <p>{item.note}</p>
          <CompareTable caption={`${item.name} compared with what you have equipped`} rows={item.stats} />
          <div className="loadout__acts"><Button tone="signal" icon="swap">Equip</Button>
            <HoldButton key={item.id} onConfirm={() => { setItems(items.filter((i) => i.id !== item.id)); setPicked(""); }}>Drop</HoldButton></div>
        </> : <div className="loadout__empty"><p>Choose an item to compare it with what you have equipped.</p>
          {items.length < pack.length && <Button onClick={() => { setItems(pack); setPicked("longhand"); }}>Restore dropped items</Button>}</div>}
      </section>
    </div>
  );
}

export function HudScreen() {
  return (
    <div className="hud">
      <img className="hud__world" src={relay} alt="" />
      <span className="hud__clock ns-type-code">18:42</span>
      <div className="hud__compass"><Compass bearing={204} place="Low Harbour" /></div>
      <ul className="hud__goals" aria-label="Objectives">
        <li><span data-slot="A1" className="ns-crew__slot ns-type-code">A1</span><div><p>Survey the ridge beacons</p><Bar value={1} max={2} label="Survey the ridge beacons" /></div></li>
        <li><span data-slot="B2" className="ns-crew__slot ns-type-code">B2</span><div><p>Restart the causeway chiller</p><Bar value={0} max={1} label="Restart the causeway chiller" /></div></li>
      </ul>
      <div className="hud__crew"><CrewList crew={[{ slot: "A1", name: "You", health: 72, shield: 40 }, { slot: "B2", name: "Lamplighter", health: 100, shield: 90 }, { slot: "C3", name: "Magpie", health: 0, shield: 0, down: true }]} /></div>
      <div className="hud__abilities"><AbilityChip label="Pulse" keycap="Q" charge={0.55}>9</AbilityChip><AbilityChip label="Flare" keycap="F" charge={0.2}>31</AbilityChip><AbilityChip label="Tow line" keycap="V" charge={1}>Go</AbilityChip></div>
      <div className="hud__ammo"><b className="ns-type-code">27</b><span className="ns-type-code">/160</span><p>Longhand, 7 mm</p></div>
      <div className="hud__tracker"><Tracker blips={[{ id: "1", kind: "hostile", bearing: 40, range: 0.6 }, { id: "2", kind: "hostile", bearing: 62, range: 0.85 }, { id: "3", kind: "crew", bearing: 200, range: 0.4 }, { id: "4", kind: "crew", bearing: 290, range: 0.75 }]} /></div>
    </div>
  );
}
