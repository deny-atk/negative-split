import { useState } from "react";
import {
  AppFrame, Bar, Button, ColumnChart, DataTable, DayGrid, Dialog, Empty, HoldButton, IconButton, LevelTag, LineChart, List, Menu, MosaicPlate, Panel, Profile, Row, Segmented,
  SplitCard, Stat, Tag, TaskRow, TextArea, TextField, Tile, TileGrid, toast, type Day, type IconName, type Level,
} from "../lib";
import { relay } from "./art";
import "./everyday.css";

const euro = (v: number) => `€${v.toLocaleString("en-GB", { maximumFractionDigits: 2 })}`;
const places = [{ id: "today", label: "Today", icon: "home" }, { id: "money", label: "Money", icon: "wallet" }, { id: "shelf", label: "Shelf", icon: "book" }, { id: "notes", label: "Notes", icon: "edit" }] as const;

/** One made-up personal app with four places, to show the parts working together. */
export function EverydayApp() {
  const [place, setPlace] = useState("today"), [tasks, setTasks] = useState(firstTasks);
  const left = tasks.filter((t) => !t.done).length;
  const page = { today: <Today {...{ tasks, setTasks }} />, money: <Money />, shelf: <Shelf />, notes: <Notes /> }[place];
  const title = { today: "Tuesday, 22 December", money: "Money", shelf: "Shelf", notes: "Notes" }[place];
  return <AppFrame className="everyday" name="Home/01" titleAs="h2" title={title} value={place} onChange={setPlace} places={places.map((p) => ({ ...p, count: p.id === "today" ? left : undefined }))}>{page}</AppFrame>;
}

type Task = { id: string; title: string; note?: string; tag?: string; done: boolean };
const firstTasks: Task[] = [
  { id: "1", title: "Send the meter reading", note: "Closes at 18:00", tag: "Today", done: false }, { id: "2", title: "Post the parcel to Ines", note: "Weighs 1.2 kg", done: false },
  { id: "3", title: "Descale the kettle", done: true }, { id: "4", title: "Book the car service", note: "Before the end of January", done: false },
];
// Repeats a made-up fortnight, so the grid has a believable rhythm
const runs: Day[] = Array.from({ length: 364 }, (_, i) => {
  const date = new Date(Date.UTC(2026, 11, 22) - (363 - i) * 864e5).toISOString().slice(0, 10), km = [5, 0, 8, 0, 5, 0, 12, 0, 6, 0, 0, 5, 14, 0][(i + (i > 260 ? 5 : i > 150 ? 3 : 0)) % 14];
  return { date, amount: Math.min(4, Math.ceil(km / 4)) as Day["amount"], note: km ? `${km} km` : "rest" };
});

function Today({ tasks, setTasks }: { tasks: Task[]; setTasks: (t: Task[]) => void }) {
  const [draft, setDraft] = useState("");
  const add = (e: React.FormEvent) => { e.preventDefault(); if (!draft.trim()) return; setTasks([{ id: crypto.randomUUID(), title: draft.trim(), done: false }, ...tasks]); setDraft(""); };
  const remove = (t: Task) => { setTasks(tasks.filter((x) => x.id !== t.id)); toast(`Deleted “${t.title}”`, { undo: () => setTasks(tasks) }); };
  return <>
    <div className="today__sky"><MosaicPlate src={relay} alt="" shift={0.16} seed={5} inks={["var(--ns-ink)", "var(--ns-system)", "var(--ns-accent)"]} /><p className="ns-type-wide"><span>4°, dry until six</span><span>Sunset 15:53</span></p></div>
    <div className="today">
      <Panel title="To do" actions={<Tag>{tasks.filter((t) => !t.done).length} left</Tag>}>
        <form className="today__add" onSubmit={add}><TextField label="New task" quiet placeholder="Add a task" value={draft} onChange={(e) => setDraft(e.target.value)} /><Button type="submit" tone="signal" icon="plus">Add</Button></form>
        {tasks.length ? <List label="Tasks">{tasks.map((t) => <TaskRow key={t.id} title={t.title} note={t.note} done={t.done} onChange={(done) => setTasks(tasks.map((x) => (x.id === t.id ? { ...x, done } : x)))}
          trail={<>{t.tag && !t.done && <Tag tone="danger">{t.tag}</Tag>}<IconButton icon="trash" label={`Delete ${t.title}`} onClick={() => remove(t)} /></>} />)}</List>
          : <Empty icon="check" title="Nothing left today">Add a task above when something comes up.</Empty>}
      </Panel>
      <SplitCard title="Rewire the shed" part={[2, 3]} tag="Project" back={{ open: "Shopping list", close: "Back to the plan", content: <ul className="plainlist"><li>10 m of 2.5 mm cable</li><li>Four outdoor sockets</li><li>Cable clips</li></ul> }}
        steps={[{ id: "a", label: "Run cable through the conduit", value: 6, max: 10, note: <>Sat<br />26</> }, { id: "b", label: "Fit the sockets", value: 0, max: 4, note: <>Sun<br />27</> }]}>The conduit is in and the trench is filled. Pull the cable next, while the ground is still soft enough to lift the cover.</SplitCard>
      <Panel title="Running" className="today__run"><DayGrid label="Runs in the last year" days={runs} /></Panel>
    </div></>;
}

type Entry = { id: string; date: string; what: string; kind: string; icon: IconName; amount: number };
const entries: Entry[] = [
  { id: "a", date: "2026-12-21", what: "Greengrocer", kind: "Food", icon: "food", amount: 23.4 }, { id: "b", date: "2026-12-20", what: "Night train to Vienna", kind: "Travel", icon: "globe", amount: 89 }, { id: "c", date: "2026-12-19", what: "Electricity", kind: "Home", icon: "home", amount: 61.2 },
  { id: "d", date: "2026-12-18", what: "Bakery", kind: "Food", icon: "food", amount: 7.8 }, { id: "e", date: "2026-12-16", what: "Shed cable and sockets", kind: "Home", icon: "tool", amount: 118.5 }, { id: "f", date: "2026-12-15", what: "Climbing hall", kind: "Sport", icon: "exercise", amount: 14 },
];
const months = [["Jul", 1240], ["Aug", 1610], ["Sep", 1180], ["Oct", 1290], ["Nov", 1335], ["Dec", 1086]].map(([label, value]) => ({ label: label as string, value: value as number }));
const savings = [4100, 4260, 4180, 4420, 4610, 4590, 4820, 5010, 4740, 4990, 5230, 5480].map((value, i) => ({ label: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i], value }));

function Money() {
  const [kind, setKind] = useState("all");
  const kinds = ["all", ...new Set(entries.map((e) => e.kind))];
  return <>
    <div className="money__stats"><Stat label="Spent in December" value={euro(1086)} change="−€249" than="on November" good /><Stat label="Left to spend" value={euro(314)} change="9 days" than="to go" /><Stat label="Savings" value={euro(5480)} change="+€250" than="on November" good /></div>
    <div className="money">
      <Panel title="Spending by month"><ColumnChart label="Spending by month" data={months} focus="Dec" format={euro} /></Panel>
      <Panel title="Savings this year"><LineChart label="Savings by month" data={savings} format={euro} /></Panel>
      <Panel title="December so far" className="money__all" actions={<Segmented label="Kind of spending" value={kind} onChange={setKind} items={kinds.map((k) => ({ id: k, label: k === "all" ? "All" : k }))} />}>
        <DataTable caption="Spending in December" start={{ key: "date", down: true }} rows={entries.filter((e) => kind === "all" || e.kind === kind)} columns={[
          { key: "what", label: "What", sort: (e) => e.what, cell: (e) => <b>{e.what}</b> }, { key: "kind", label: "Kind", sort: (e) => e.kind, cell: (e) => <Tag>{e.kind}</Tag> },
          { key: "date", label: "Day", sort: (e) => e.date, cell: (e) => new Date(e.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) }, { key: "amount", label: "Amount", end: true, sort: (e) => e.amount, cell: (e) => `€${e.amount.toFixed(2)}` }]} />
      </Panel>
      <Panel title="Limits"><div className="stack tight limits">{[["Food", 212, 300], ["Travel", 89, 200], ["Home", 180, 240]].map(([n, v, m]) => <div key={n}><p>{n}</p><Bar label={`${n}, euros`} value={v as number} max={m as number} /></div>)}</div></Panel>
    </div></>;
}

type Book = { id: string; name: string; author: string; about: string; read: number; pages: number; rating?: Level; hue: string; cover: string; size?: [number, number] };
const words = ["", "Not for me", "Fine", "Good", "Very good", "Will read again"];
const firstBooks: Book[] = [
  { id: "salt", name: "Salt roads", author: "Marta Oyelaran", about: "Walks the old trade paths and asks what a kilometre used to cost.", read: 148, pages: 312, hue: "orange", cover: "steps", size: [2, 1] },
  { id: "bridge", name: "How bridges fail", author: "Tomas Lindqvist", about: "Nine collapses, each traced back to one small decision.", read: 260, pages: 260, rating: 5, hue: "sky", cover: "hazard" },
  { id: "moss", name: "Moss year", author: "Ines Caldera", about: "A diary of one square metre of forest floor.", read: 190, pages: 190, rating: 4, hue: "mint", cover: "dots" },
  { id: "night", name: "Night kitchen", author: "Ray Abara", about: "Recipes for the hours when nothing is open.", read: 40, pages: 224, hue: "pink", cover: "checker" },
  { id: "signal", name: "Weak signals", author: "Hana Voss", about: "Short stories about people who listen to machines.", read: 0, pages: 176, hue: "violet", cover: "columns" },
  { id: "tide", name: "Tide tables", author: "Colm Reyes", about: "Poems, mostly about waiting.", read: 96, pages: 96, rating: 3, hue: "red", cover: "chevrons" },
];

function Shelf() {
  const [books, setBooks] = useState(firstBooks), [picked, setPicked] = useState("salt"), [seek, setSeek] = useState("");
  const book = books.find((b) => b.id === picked), found = books.filter((b) => `${b.name} ${b.author}`.toLowerCase().includes(seek.toLowerCase()));
  const change = (next: Partial<Book>) => setBooks(books.map((b) => (b.id === picked ? { ...b, ...next } : b)));
  return <div className="shelf">
    <div className="stack">
      <TextField label="Search the shelf" quiet type="search" icon="search" placeholder="Search titles and people" value={seek} onChange={(e) => setSeek(e.target.value)} />
      {found.length ? <TileGrid label="Books" note={`${books.filter((b) => b.read === b.pages).length} of ${books.length} read`} columns={3}>{found.map((b) => <Tile key={b.id} name={b.name} icon="book" accent={b.hue} size={b.size} selected={b.id === picked} onClick={() => setPicked(b.id)}
        fact={b.read === b.pages ? "Read" : `${Math.round((b.read / b.pages) * 100)}%`} art={<span className={`cover ns-pattern-${b.cover}`} />} />)}</TileGrid>
        : <Empty icon="search" title="No match" action={<Button onClick={() => setSeek("")}>Clear search</Button>}>Nothing on the shelf has “{seek}” in its title or author.</Empty>}
    </div>
    {book && <Profile key={book.id} name={book.author} role={book.name} accent={book.hue} className="shelf__one">
      <p>{book.about}</p><Bar label={`Pages read of ${book.name}`} value={book.read} max={book.pages} />
      {book.rating && <p className="row"><LevelTag level={book.rating} label={words[book.rating]} /><span>{words[book.rating]}</span></p>}
      <div className="row">{book.read < book.pages ? <Button tone="signal" icon="book" onClick={() => change({ read: Math.min(book.pages, book.read + 20) })}>Read 20 pages</Button> : <Button icon="undo" onClick={() => change({ read: 0, rating: undefined })}>Read again</Button>}
        <Menu label={`More for ${book.name}`} items={[{ id: "done", label: "Mark as read", icon: "check", onSelect: () => change({ read: book.pages }) }, { id: "best", label: "Rate it 5", icon: "star", onSelect: () => change({ rating: 5 }) },
          { id: "drop", label: "Remove", icon: "trash", danger: true, onSelect: () => { setBooks(books.filter((b) => b.id !== book.id)); setPicked(""); toast(`Removed “${book.name}”`, { undo: () => { setBooks(books); setPicked(book.id); } }); } }]} /></div>
    </Profile>}
  </div>;
}

type Note = { id: string; title: string; date: string; text: string };
const firstNotes: Note[] = [
  { id: "bread", title: "Rye that works", date: "19 Dec", text: "Starter at noon, not in the morning. It wants the warm half of the day.\n\nBake at 240° for the first fifteen minutes, then 200° until it sounds hollow. Leave it a full day before cutting." },
  { id: "flat", title: "Questions for the viewing", date: "14 Dec", text: "Which way do the bedrooms face?\n\nWho pays for the lift? Ask to see last winter’s heating bill." },
];
function Notes() {
  const [notes, setNotes] = useState(firstNotes), [at, setAt] = useState("bread"), [edit, setEdit] = useState<Note>();
  const note = notes.find((n) => n.id === at);
  const save = () => { setNotes(notes.some((n) => n.id === edit!.id) ? notes.map((n) => (n.id === edit!.id ? edit! : n)) : [edit!, ...notes]); setAt(edit!.id); setEdit(undefined); toast("Saved"); };
  return <div className="notes">
    <Panel title="All notes" actions={<IconButton icon="plus" label="New note" onClick={() => setEdit({ id: crypto.randomUUID(), title: "", date: "22 Dec", text: "" })} />}>{notes.length ? <List label="Notes">{notes.map((n) => <Row key={n.id} title={n.title} note={n.date} selected={n.id === at} onSelect={() => setAt(n.id)} />)}</List> : <p>No notes yet.</p>}</Panel>
    {note ? <article className="ns-prose"><h1>{note.title}</h1>{note.text.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}<div className="row"><Button icon="edit" onClick={() => setEdit(note)}>Edit</Button><HoldButton key={note.id} onConfirm={() => { setNotes(notes.filter((n) => n.id !== note.id)); setAt(notes.find((n) => n.id !== note.id)?.id ?? ""); toast("Note deleted"); }}>Delete</HoldButton></div></article>
      : <Empty icon="edit" title="Nothing open">Choose a note, or start a new one.</Empty>}
    <Dialog tone="plain" title={edit && notes.some((n) => n.id === edit.id) ? "Edit note" : "New note"} open={!!edit} onClose={() => setEdit(undefined)} actions={<><Button tone="signal" disabled={!edit?.title.trim()} onClick={save}>Save</Button><Button tone="ghost" onClick={() => setEdit(undefined)}>Cancel</Button></>}>
      {edit && <><TextField label="Title" value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} /><TextArea label="Text" value={edit.text} onChange={(e) => setEdit({ ...edit, text: e.target.value })} /></>}</Dialog>
  </div>;
}
