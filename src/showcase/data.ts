import type { Day } from "../lib";
import type { MarkName } from "../lib/art";
import type { AccentName } from "../lib/shell";
import type { crew } from "./art";

// Six invented companies, for the game example only
export const houses = {
  meridian: { name: "Meridian Freight", code: "MERI", mark: "quarters", accent: "sky" }, softbody: { name: "Softbody", code: "SOFT", mark: "clover", accent: "pink" }, orrery: { name: "Orrery", code: "ORRE", mark: "orbit", accent: "orange" },
  tanager: { name: "Tanager Works", code: "TANA", mark: "bird", accent: "red" }, nulla: { name: "Nulla", code: "NULL", mark: "slash", accent: "violet" }, kumo: { name: "Kumo Dairy", code: "KUMO", mark: "cloud", accent: "mint" },
} as const satisfies Record<string, { name: string; code: string; mark: MarkName; accent: AccentName }>;
export type House = keyof typeof houses;

type Objective = { id: string; label: string; value: number; max: number; reward: number };
type Contract = { title: string; step?: [number, number]; kind: "Priority" | "Standard"; seed: number; brief: string; story: string; objectives: Objective[] };
type Board = { fresh?: number; standing: { rank: number; value: number; max: number }; agent: { name: string; face: keyof typeof crew; about: string }; contracts: Contract[] };

const goal = (label: string, value: number, max: number, reward: number): Objective => ({ id: label, label, value, max, reward });

export const boards: Record<House, Board> = {
  meridian: {
    standing: { rank: 4, value: 180, max: 300 },
    agent: { name: "Achterberg", face: "ferryman", about: "Ran the lift at Low Harbour for thirty years and still signs for every crate. Pays on delivery, never before, and remembers who dropped what." },
    contracts: [
      { title: "Dead weight", step: [2, 4], kind: "Priority", seed: 11, brief: "A lift went down in the salt flats with its hold still sealed. Find the manifest, then bring out two crates before the tide does.", story: "Achterberg says the hold was empty. The insurance says it was not. One of them is paying you.", objectives: [goal("Read the manifest at Low Harbour", 1, 1, 150), goal("Exfil with sealed crates", 1, 2, 150)] },
      { title: "Milk run", kind: "Standard", seed: 5, brief: "Carry freight for Meridian on any run. Heavier loads count for more.", story: "Somebody has to move the boring things.", objectives: [goal("Carry 40 kg in one run", 12, 40, 60), goal("Exfil without dropping your pack", 2, 3, 60)] },
    ],
  },
  softbody: {
    fresh: 1, standing: { rank: 7, value: 390, max: 450 },
    agent: { name: "Dr. Amable", face: "widow", about: "Grew the shell you are wearing, and would like it back in one piece. Asks how you slept. Writes down the answer." },
    contracts: [
      { title: "Second skin", step: [1, 3], kind: "Priority", seed: 23, brief: "Growth tanks in the east ward kept running after the staff left. Collect three samples and keep them cold.", story: "The tanks were ordered shut eleven years ago. The order was never carried out, and nobody has asked what grew.", objectives: [goal("Take samples from the east ward", 1, 3, 200), goal("Exfil with samples below 4°C", 0, 1, 100)] },
      { title: "Field trial: grafts", kind: "Standard", seed: 31, brief: "Finish runs with a Softbody graft fitted. Damage taken counts as data.", story: "Please do not remove the graft early. It can tell.", objectives: [goal("Finish runs with a graft fitted", 3, 5, 60), goal("Take 500 damage and exfil", 220, 500, 60)] },
    ],
  },
  orrery: {
    standing: { rank: 2, value: 95, max: 200 },
    agent: { name: "Tycho", face: "lamplighter", about: "A forecast with a voice. Knows where you will be at nine tomorrow and is polite enough to pretend otherwise." },
    contracts: [
      { title: "Known error", step: [1, 2], kind: "Priority", seed: 42, brief: "Two of our beacons disagree about where the ground is. Visit both and bring back whichever one is lying.", story: "Orrery has never been wrong. This contract does not exist.", objectives: [goal("Survey the ridge beacons", 1, 2, 180), goal("Exfil with the faulty core", 0, 1, 120)] },
      { title: "Fill in the map", kind: "Standard", seed: 17, brief: "Walk ground that nobody has walked this week. Every new sector helps the forecast.", story: "You are the pencil.", objectives: [goal("Scan unvisited sectors", 6, 10, 60), goal("Mark rival crews", 2, 4, 60)] },
    ],
  },
  tanager: {
    standing: { rank: 5, value: 40, max: 350 },
    agent: { name: "Hesper Cade", face: "magpie", about: "Sells to both sides and calls it balance. Tests every product by handing it to you." },
    contracts: [
      { title: "Return policy", step: [3, 3], kind: "Priority", seed: 8, brief: "A crew left with three prototypes and an unpaid invoice. Recover the prototypes. The invoice is optional.", story: "Cade would like it known that she tried asking first. Cade would like that written down.", objectives: [goal("Recover prototypes", 2, 3, 200), goal("Defeat the crew's gunner", 1, 1, 80)] },
      { title: "Wear and tear", kind: "Standard", seed: 29, brief: "Fire Tanager weapons until something breaks. Bring back whatever broke.", story: "Warranty void on collection.", objectives: [goal("Defeat hostiles with Tanager arms", 7, 10, 60), goal("Exfil with a broken barrel", 0, 1, 60)] },
    ],
  },
  nulla: {
    fresh: 2, standing: { rank: 1, value: 60, max: 100 },
    agent: { name: "No name", face: "widow", about: "The account was opened from inside your own suit. Messages arrive with no sender and delete themselves when you blink." },
    contracts: [
      { title: "Unlisted", step: [1, 5], kind: "Priority", seed: 77, brief: "Four transmitters are still saying goodnight to a town that is gone. Switch them off. Do not listen first.", story: "You listened first. Everybody does.", objectives: [goal("Switch off the transmitters", 1, 4, 100), goal("Leave without being scanned", 0, 1, 200)] },
      { title: "Loose change", kind: "Standard", seed: 64, brief: "Take small things from large companies. Anything with a serial number will do.", story: "It was never about the money.", objectives: [goal("Exfil with tagged goods", 5, 8, 60), goal("Open house lockboxes", 1, 3, 60)] },
    ],
  },
  kumo: {
    standing: { rank: 9, value: 120, max: 600 },
    agent: { name: "Auntie Sora", face: "lamplighter", about: "Feeds the whole plain from one kitchen. Has never raised her voice and has never had to." },
    contracts: [
      { title: "Cold chain", step: [2, 2], kind: "Priority", seed: 53, brief: "Our tanker stopped at the causeway and the cultures are warming up. Restart the chiller and stay with it until it holds.", story: "There are nine thousand breakfasts in that tanker. She counted.", objectives: [goal("Restart the causeway chiller", 1, 1, 150), goal("Hold the tanker for 90 seconds", 34, 90, 200)] },
      { title: "Eat something", kind: "Standard", seed: 90, brief: "Use Kumo rations in the field, and leave some behind for the next crew.", story: "You look thin.", objectives: [goal("Eat on a run", 4, 5, 60), goal("Leave rations at a shelter", 1, 3, 60)] },
    ],
  },
};

/** A made-up running log ending on 22 December: three habitual days a week, slips, an ill fortnight, and distances that slowly grow. */
export function runningLog(length: number): Day[] {
  let state = 7;
  const next = () => (state = (state * 16807) % 2147483647) / 2147483647;
  return Array.from({ length }, (_, i) => {
    const left = length - 1 - i, date = new Date(Date.UTC(2026, 11, 22) - left * 864e5), weekday = date.getUTCDay();
    const habit = { 0: 0.86, 2: 0.78, 4: 0.7 }[weekday] ?? 0.1, luck = next(), size = next();
    const km = (left > 118 && left < 134) || luck > habit ? 0 : Math.round((weekday === 0 ? 8 : 4) + size * 3 + (i / length) * (weekday === 0 ? 7 : 3));
    return { date: date.toISOString().slice(0, 10), amount: Math.min(4, Math.ceil(km / 4)) as Day["amount"], note: km ? `${km} km` : "rest" };
  });
}
