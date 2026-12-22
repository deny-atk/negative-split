import { useState, type ReactNode } from "react";
import {
  AppFrame, Bar, Button, Capsule, Checkbox, ColumnChart, CompareTable, DataTable, DayGrid, Dialog, Disclosure, Empty, FooterBar, Gauge, Hint, HoldButton, Icon, IconButton, LevelPlate, LevelTag, LineChart, List, MarkSheet, Menu, MosaicPlate, NavTabs, Notice, Panel, Profile, Radio,
  Row, Segmented, Select, SideMenu, SizeTag, Slider, SplitCard, Standings, Stat, StepLabel, StepSheet, Swarm, Switch, Tag, TaskRow, Terminal, TextArea, TextField, Ticker, Tile, TileGrid, toast, type Day, type Level,
} from "../lib";
import { AbilityChip, Compass, CrewList, Tracker } from "../lib/game";
import { crew } from "./art";
import { assembly } from "./drawings";

export type Entry = { id: string; name: string; file: string; use: string; code: string; demo: () => ReactNode };

const rooms = [{ id: "all", label: "All" }, { id: "kitchen", label: "Kitchen" }, { id: "garden", label: "Garden" }];
const days: Day[] = Array.from({ length: 84 }, (_, i) => ({ date: new Date(Date.UTC(2026, 9, 1 + i)).toISOString().slice(0, 10), amount: ([0, 2, 1, 0, 3, 4, 0, 1, 2, 0, 4, 3, 1] as const)[i % 13] }));
const week = [["Mon", 42], ["Tue", 65], ["Wed", 30], ["Thu", 88], ["Fri", 51], ["Sat", 120], ["Sun", 74]].map(([label, value]) => ({ label: label as string, value: value as number }));

function ButtonsDemo() {
  const [log, setLog] = useState("Nothing pressed yet.");
  return <div className="stack">
    <div className="row"><Button tone="signal" icon="plus" onClick={() => setLog("Added.")}>Add recipe</Button><Button tone="solid" onClick={() => setLog("Opened the week.")}>Plan the week</Button>
      <Button icon="settings" onClick={() => setLog("Opened settings.")}>Settings</Button><Button tone="ghost" onClick={() => setLog("Cancelled.")}>Cancel</Button><Button disabled>Nothing to undo</Button><IconButton icon="share" label="Share" onClick={() => setLog("Shared.")} /></div>
    <div className="row"><HoldButton onConfirm={() => setLog("Deleted everything.")}>Delete everything</HoldButton></div><p role="status">{log}</p></div>;
}
function NavDemo() {
  const [tab, setTab] = useState("plan"), [side, setSide] = useState("kitchen"), [seg, setSeg] = useState("all");
  return <div className="stack"><NavTabs label="Example tabs" value={tab} onChange={setTab} items={[{ id: "plan", label: "Plan" }, { id: "log", label: "Log" }, { id: "inbox", label: "Inbox", count: 4 }]} />
    <div className="indent"><SideMenu label="Example menu" value={side} onChange={setSide} items={rooms} /></div>
    <div><Segmented label="Filter" value={seg} onChange={setSeg} items={rooms} /></div>
    <FooterBar hints={[{ key: "X", label: "Clear filter", onPress: () => setSeg("all") }]}><span>{rooms.find((t) => t.id === seg)?.label}</span></FooterBar></div>;
}
function FrameDemo() {
  const [at, setAt] = useState("home");
  return <div className="frames">{[640, 320].map((w) => <div key={w} style={{ inlineSize: w }}><AppFrame name="Demo" titleAs="h2" title={at === "home" ? "Home" : "Garden"} value={at} onChange={setAt} actions={<Button tone="signal" icon="plus">Add</Button>}
    places={[{ id: "home", label: "Home", icon: "home" }, { id: "garden", label: "Garden", icon: "plant", count: 2 }]}><Panel title="Next up"><p>{at === "home" ? "Bins go out on Thursday." : "Two pots need water."}</p></Panel></AppFrame></div>)}</div>;
}
function ControlsDemo() {
  const [name, setName] = useState("Tomatoes!"), [water, setWater] = useState(40), [mode, setMode] = useState("days");
  const bad = /[^\w\s-]/.test(name) ? "Use letters, numbers, spaces and hyphens only." : undefined;
  return <div className="form"><TextField label="Plant" value={name} onChange={(e) => setName(e.target.value)} error={bad} hint="Shown on its label." />
    <Select label="Where it lives" defaultValue="sill"><option value="sill">Window sill</option><option value="shed">Shed</option><option value="bed">Raised bed</option></Select>
    <TextField label="Planted on" type="date" defaultValue="2026-04-12" /><Slider label="Water each time" min={0} max={100} unit=" ml" value={water} onChange={(e) => setWater(+e.target.value)} />
    <TextArea label="Notes" placeholder="Anything worth remembering next year" />
    <div className="stack tight"><Checkbox label="Remind me" defaultChecked /><Switch label="Quiet at night" defaultChecked /><Switch label="Share with the house" />
      <div className="row"><Radio name="mode" label="Every few days" checked={mode === "days"} onChange={() => setMode("days")} /><Radio name="mode" label="When dry" checked={mode === "dry"} onChange={() => setMode("dry")} /></div></div></div>;
}
function ListDemo() {
  const [done, setDone] = useState(false), [at, setAt] = useState("b");
  return <div className="pair"><Panel title="Shopping" loud><List label="Shopping"><TaskRow title="Oat milk" note="Two cartons" done={done} onChange={setDone} trail={<Tag tone="danger">Out</Tag>} /><TaskRow title="Lemons" done onChange={() => {}} /></List></Panel>
    <Panel title="Playlists"><List label="Playlists"><Row title="Early train" note="41 songs" lead={<Icon name="music" />} trail="2:38" onSelect={() => setAt("a")} selected={at === "a"} /><Row title="Dishes" note="12 songs" lead={<Icon name="music" />} trail="0:47" onSelect={() => setAt("b")} selected={at === "b"} /></List></Panel>
    <div><Disclosure title="Where are my files kept?" open><p>On this computer, in the folder you chose. Nothing is uploaded.</p></Disclosure><Disclosure title="Can I export them?"><p>Yes, as plain text.</p></Disclosure></div>
    <Empty icon="camera" title="No photos yet" action={<Button tone="signal" icon="plus">Add photos</Button>}>Photos you add appear here, newest first.</Empty></div>;
}
function DialogDemo() {
  const [open, setOpen] = useState<"system" | "plain">();
  return <div className="stack"><div className="row"><Button tone="signal" onClick={() => setOpen("system")}>System window</Button><Button onClick={() => setOpen("plain")}>Plain window</Button>
      <Menu label="More" showLabel icon="down" items={[{ id: "copy", label: "Duplicate", icon: "copy", onSelect: () => toast("Duplicated") }, { id: "del", label: "Delete", icon: "trash", danger: true, onSelect: () => toast("Deleted “Dishes”", { undo: () => toast("Restored") }) }]} />
      <Button onClick={() => toast("Saved")}>Show a message</Button><Hint text="Runs once a night, at 03:00"><Button tone="ghost" icon="info">Backup</Button></Hint></div>
    <Dialog open={open === "system"} onClose={() => setOpen(undefined)} title="Update" icon="alert" figure={<MosaicPlate src={crew.magpie} alt="" dot={2} shift={0.3} seed={9} inks={["#0b0c0b", "#1800ff", "#ff86b4", "#ecede8"]} />}
      actions={<Button tone="signal" onClick={() => setOpen(undefined)}>Got it</Button>}><h3>Search now reads your notes</h3><p>Results used to come from titles only. The first search after this update takes a few seconds, while the app reads everything once.</p></Dialog>
    <Dialog tone="plain" open={open === "plain"} onClose={() => setOpen(undefined)} title="Rename playlist" actions={<><Button tone="signal" onClick={() => setOpen(undefined)}>Rename</Button><Button tone="ghost" onClick={() => setOpen(undefined)}>Cancel</Button></>}><TextField label="Name" defaultValue="Dishes" /></Dialog>
    <Notice tone="signal" title="Backup finished">1,204 files, two minutes ago.</Notice><Notice tone="danger" title="The disk is almost full">Free some space, or new photos will not be saved.</Notice>
    <Notice tone="system" title="A new version is ready">It installs the next time you close the app.</Notice></div>;
}

export const entries: Entry[] = [
  { id: "frame", name: "App frame", file: "frame", use: "The outside of an app. The rail of places turns into a bottom bar when the frame itself is narrow, on a phone or in a split window.",
    code: `<AppFrame name="Home/01" title="Today" places={places} value={place} onChange={setPlace}\n  actions={<Button tone="signal" icon="plus">Add</Button>}>\n  …\n</AppFrame>`, demo: () => <FrameDemo /> },
  { id: "card", name: "Split card", file: "card", use: "Something with a goal: a project, a trip, a course. What it is sits above the tear, and what is left to do sits below, one step to the right.",
    code: `<SplitCard title="Rewire the shed" part={[2, 3]} tag="Project" accent="sky"\n  steps={[{ id: "a", label: "Run cable through the conduit", value: 6, max: 10, note: "Sat" }]}>\n  The conduit is in and the trench is filled.\n</SplitCard>`,
    demo: () => <div className="cards"><SplitCard title="Portuguese" part={[3, 8]} tag="Course" accent="mint" steps={[{ id: "a", label: "Learn the unit's words", value: 34, max: 60, note: <>+5<br />day</> }, { id: "b", label: "Hold a ten-minute call", value: 1, max: 3 }]}>Unit three is about food. By the end you can order, ask what is in something, and complain politely.</SplitCard>
      <SplitCard title="Vienna by train" tag="Trip" plain accent="mint" steps={[{ id: "a", label: "Book the beds", value: 1, max: 1 }, { id: "b", label: "Pack", value: 4, max: 12 }]} actions={<Button tone="solid" icon="calendar">Open dates</Button>}>Leaves on 20 December at 19:42, platform 7. Back on the 28th.</SplitCard></div> },
  { id: "list", name: "Panels, lists and empty states", file: "list", use: "Most of an ordinary app. A chosen row steps right and gets a bar, so it reads without colour.",
    code: `<Panel title="Shopping" loud>\n  <List label="Shopping">\n    <TaskRow title="Oat milk" done={done} onChange={setDone} trail={<Tag tone="danger">Out</Tag>} />\n    <Row title="Early train" note="41 songs" onSelect={open} trail="2:38" />\n  </List>\n</Panel>\n<Empty icon="camera" title="No photos yet">…</Empty>`, demo: () => <ListDemo /> },
  { id: "button", name: "Buttons", file: "button", use: "One signal button per view. Hold buttons guard anything that cannot be undone; screen readers can confirm them with a normal press.",
    code: `<Button tone="signal" icon="plus">Add recipe</Button>\n<IconButton icon="share" label="Share" />\n<HoldButton onConfirm={erase}>Delete everything</HoldButton>`, demo: () => <ButtonsDemo /> },
  { id: "controls", name: "Form controls", file: "controls", use: "Native inputs underneath, so keyboards, autofill, date pickers and phones work as usual.",
    code: `<TextField label="Plant" error={error} hint="Shown on its label." />\n<TextArea label="Notes" />\n<Select label="Where it lives">…</Select>\n<Slider label="Water each time" value={40} unit=" ml" />\n<Switch label="Quiet at night" defaultChecked />`, demo: () => <ControlsDemo /> },
  { id: "nav", name: "Navigation", file: "nav", use: "Tabs for places, the side menu for pages within one, segments for a filter. Keys you print on tabs and footers are bound for you.",
    code: `<NavTabs label="Views" keys={["Q", "E"]} items={views} value={view} onChange={setView} />\n<SideMenu label="Rooms" items={rooms} value={room} onChange={setRoom} />\n<Segmented label="Filter" items={kinds} value={kind} onChange={setKind} />`, demo: () => <NavDemo /> },
  { id: "overlay", name: "Windows, menus and messages", file: "overlay", use: "Ultramarine belongs to the app itself. When something is that blue, the app is talking and not your content.",
    code: `<Dialog open={open} onClose={close} title="Update" icon="alert">…</Dialog>\n<Menu label="More" items={[{ id: "copy", label: "Duplicate", icon: "copy", onSelect: copy }]} />\ntoast("Deleted “Dishes”", { undo: restore });\n<Notice tone="danger" title="The disk is almost full" />`, demo: () => <DialogDemo /> },
  { id: "table", name: "Tables", file: "table", use: "Records you can sort, one set of figures against another, and ranked rows. The best figure in a column is filled and a row's own best is outlined.",
    code: `<DataTable caption="Plants" rows={plants} columns={[\n  { key: "name", label: "Name", sort: (p) => p.name, cell: (p) => p.name },\n]} />\n<CompareTable caption="This month and last" rows={figures} />\n<Standings caption="Quiz night" columns={["Round 1", "Round 2"]} rows={teams} />`,
    demo: () => <div className="stack wide-gap"><DataTable caption="Plants" start={{ key: "name" }} rows={[{ id: "1", name: "Basil", place: "Window sill", water: 2 }, { id: "2", name: "Fig", place: "Shed door", water: 6 }, { id: "3", name: "Aloe", place: "Desk", water: 14 }]} columns={[{ key: "name", label: "Plant", sort: (p) => p.name, cell: (p) => <b>{p.name}</b> }, { key: "place", label: "Place", sort: (p) => p.place, cell: (p) => p.place }, { key: "water", label: "Water every", end: true, sort: (p) => p.water, cell: (p) => `${p.water} days` }]} />
      <CompareTable caption="This month against last" rows={[{ label: "Steps a day", value: 8200, was: 7400, max: 12000 }, { label: "Screen time", value: 3.4, was: 2.9, max: 6, unit: " h", lowerIsBetter: true }]} />
      <Standings caption="Quiz night" nameLabel="Team" columns={["Round 1", "Round 2", "Round 3"]} rows={[{ name: "The regulars", accent: "violet", total: "26", values: [{ text: "9", mark: "best" }, { text: "8" }, { text: "9", mark: "best" }] }, { name: "Table six", accent: "sky", total: "24", values: [{ text: "7" }, { text: "10", mark: "best" }, { text: "7" }] }, { name: "Ines and Ray", accent: "pink", total: "19", values: [{ text: "5" }, { text: "6" }, { text: "8", mark: "own" }] }]} /></div> },
  { id: "charts", name: "Charts and figures", file: "charts", use: "One measure each. The column that matters takes the accent; the rest stay grey until you point at them. Screen readers get the numbers as a table.",
    code: `<Stat label="Savings" value="€5,480" change="+€250" than="on November" good />\n<ColumnChart label="Minutes read" data={week} focus="Sat" />\n<LineChart label="Weight" data={points} />\n<DayGrid label="Practice" days={days} />`,
    demo: () => <div className="pair"><Panel title="Minutes read"><ColumnChart label="Minutes read this week" data={week} focus="Sat" /></Panel><Panel title="Savings"><LineChart label="Savings" data={[410, 426, 418, 442, 461, 459, 482, 501].map((value, i) => ({ label: `Week ${i + 1}`, value }))} format={(v) => `€${v}`} /></Panel><Panel title="Practice"><DayGrid label="Practice" days={days} /></Panel><Panel title="This month"><div className="row wideset"><Stat label="Pages" value="1,204" change="+18%" than="on November" good /><Stat label="Hours asleep" value="6.9" change="−0.4" than="on November" good={false} /></div></Panel></div> },
  { id: "progress", name: "Bars, capsule and gauge", file: "progress", use: "Bars print their count inside. The capsule holds the few numbers you check on every screen. The gauge turns when the length is unknown.",
    code: `<Capsule label="Today" cells={[\n  { label: "Streak", value: 24, icon: "exercise", tone: "signal", share: 0.7 },\n  { label: "Unread", value: 3, icon: "mail", tone: "dark" },\n]} />\n<Bar value={6} max={10} label="Chapters read" />\n<Gauge label="Backing up" value={62} />`,
    demo: () => <div className="stack"><Capsule label="Today" cells={[{ label: "Streak", value: 24, icon: "exercise", tone: "signal", share: 0.7 }, { label: "Unread", value: 3, icon: "mail", tone: "dark" }, { label: "Disk", value: "118/120 GB", icon: "folder", tone: "danger" }, { label: "Budget", value: "€314", icon: "wallet" }]} /><Bar value={0} max={10} label="None done" /><Bar value={6} max={10} label="Partly done" /><Bar value={10} max={10} label="All done" /><div className="row wideset"><Gauge label="Backing up" value={62} /><Gauge label="Searching" /></div></div> },
  { id: "tiles", name: "Tiles and levels", file: "tiles", use: "A collection: books, tools, plants, files. A level is printed three ways and every tile shows its name and one fact, so nothing depends on telling two colours apart.",
    code: `<TileGrid label="Tools" note="3 of 8 slots" columns={4} rows={2}>\n  <Tile name="Drill" icon="tool" level={4} fact="Lent" onClick={open} />\n</TileGrid>\n<LevelTag level={3} label="Priority 3 of 5" />`,
    demo: () => <div className="stack"><div className="row">{([1, 2, 3, 4, 5] as Level[]).map((t) => <LevelTag key={t} level={t} />)}</div>
      <TileGrid label="Tool wall" note="3 of 8 hooks" columns={4} rows={2}><Tile name="Drill" icon="tool" level={4} fact="Lent" /><Tile name="Battery" icon="battery" level={2} fact="80%" count={2} size={[2, 1]} /><Tile name="Shed key" icon="key" accent="pink" fact="Spare" /></TileGrid></div> },
  { id: "plate", name: "Level plate, profile and step label", file: "plate", use: "The profile is the only place the serif appears, so a serif always means a person.",
    code: `<LevelPlate title="Level 9" value={120} max={600} unit="words" mark="cloud" />\n<Profile name="Marta Oyelaran" role="Salt roads">…</Profile>\n<StepLabel>Back on<br />Monday</StepLabel>`,
    demo: () => <div className="plates" data-accent="mint"><LevelPlate title="Level 9" value={120} max={600} unit="words" mark="cloud" /><Profile name="Marta Oyelaran" role="Wrote Salt roads"><p>Walks old trade paths and asks what a kilometre used to cost. You have finished two of her five books.</p></Profile><div><StepLabel>The shop<br />is closed<br />until Monday</StepLabel></div></div> },
  { id: "terminal", name: "Terminal", file: "printed", use: "A log, a journal or a long answer, a page at a time. Pages turn with Page Up, Page Down and the arrow keys.",
    code: `<Terminal title="Backup log" note="03:00"\n  pages={[{ heading: "Tuesday", body: <p>…</p> }]} />`,
    demo: () => <Terminal title="Backup log" note="nas.local" pages={[{ heading: "Tuesday, 03:00", body: <><p>1,204 files checked, 18 copied, none removed.</p><p>One file was in use and will be tried again tonight: <em>budget.sqlite</em>.</p></> }, { heading: "Monday, 03:00", body: <p>1,198 files checked, 6 copied, none removed.</p> }]} /> },
  { id: "steps", name: "Step sheet", file: "printed", use: "Teaching a sequence. The drawing does the work, the sentence confirms it, and the mistake is crossed out.",
    code: `<StepSheet title="Field crate" steps={[\n  { figure: <Stack />, text: "Set the deck on the base.", parts: [{ count: 1, name: "base" }] },\n  { figure: <Lock />, avoid: <Tilt />, text: "Turn until it clicks. Keep it level." },\n]} />`,
    demo: () => <StepSheet title="Field crate" steps={[{ figure: assembly.stack, text: "Set the deck on the base.", parts: [{ count: 1, name: "base" }, { count: 1, name: "deck" }] }, { figure: assembly.fit, text: "Drop the cell into the well.", parts: [{ count: 1, name: "cell" }] }, { figure: assembly.lock, avoid: assembly.tilt, text: "Turn until it clicks. Keep it level." }]} /> },
  { id: "sheet", name: "Mark sheet and size tag", file: "printed", use: "An about page for a project, or one measurement given the whole label.",
    code: `<MarkSheet name="Home/01" about="Runs on the shelf in the hall" mark="quarters" accent="sky"\n  notes={["Four rooms", "The arc is the stairs"]} chips={[{ name: "Day", value: "#5cb0ff" }]} />\n<SizeTag title="Ski boots" value="42.5" unit="EU" also={sizes} code="NS-0417" />`,
    demo: () => <div className="sheets"><MarkSheet name="Home/01" about="Runs on the shelf in the hall" mark="quarters" accent="sky" notes={["Four rooms, one each", "The arc is the stairs"]} chips={[{ name: "Day", value: "#5cb0ff" }, { name: "Night", value: "#111211" }, { name: "Alarm", value: "#ff5240" }]} /><SizeTag title="Ski boots, left" value="42.5" unit="EU" also={[{ unit: "UK", value: "8" }, { unit: "US", value: "9" }, { unit: "CM", value: "27" }]} code="NS-0417" /></div> },
  { id: "mosaic", name: "Mosaic plate", file: "mosaic", use: "Prints any picture in two to four flat inks and knocks some blocks out of place. Your own photos and other people's covers end up in one voice.",
    code: `<MosaicPlate src={photo} alt="Magpie, masked"\n  dot={2} shift={0.15} seed={3}\n  inks={["var(--ns-ink)", "var(--ns-system)", "var(--ns-accent)"]} />`,
    demo: () => <div className="crew">{(["ferryman", "magpie", "lamplighter", "widow"] as const).map((c, i) => <div key={c} data-accent={(["sky", "violet", "orange", "pink"] as const)[i]}><MosaicPlate src={crew[c]} alt={`${c}, helmeted portrait`} seed={i + 2} shift={0.14} inks={i % 2 ? ["#0b0c0b", "var(--ns-accent)", "#ecede8"] : ["#0b0c0b", "var(--ns-system)", "var(--ns-accent)"]} /></div>)}</div> },
  { id: "swarm", name: "Swarm and ticker", file: "printed", use: "Covers, loading screens and announcements. Keep both away from anything that must be read quickly.",
    code: `<Swarm seed={4} count={900} />\n<Ticker items={["Bins on Thursday", "Rain until six"]} moving />`,
    demo: () => <div className="poster"><Swarm seed={11} count={1500} /><div><StepLabel>Nothing<br />due until<br />Thursday</StepLabel></div><Ticker items={["Bins on Thursday", "Rain until six", "Two parcels at the desk", "Bread is proving", "Sunset 15:53"]} /></div> },
  { id: "game", name: "Extras for games", file: "game", use: "A motion tracker, compass, crew list and ability slots. They live in a file of their own that nothing else needs, so an ordinary app never loads them.",
    code: `import { Tracker, Compass, CrewList, AbilityChip } from "./negative-split/game";`,
    demo: () => <div className="row wideset gamebits"><Tracker blips={[{ id: "1", kind: "hostile", bearing: 40, range: 0.6 }, { id: "2", kind: "crew", bearing: 200, range: 0.45 }, { id: "3", kind: "crew", bearing: 300, range: 0.7 }]} /><CrewList crew={[{ slot: "A1", name: "You", health: 72, shield: 40 }, { slot: "B2", name: "Magpie", health: 0, shield: 0, down: true }]} /><div className="row"><AbilityChip label="Pulse" keycap="Q" charge={0.55}>9</AbilityChip><AbilityChip label="Tow line" keycap="V" charge={1}>Go</AbilityChip></div><div style={{ inlineSize: 280 }}><Compass bearing={204} place="Low Harbour" /></div></div> },
];
