import { useEffect, useState } from "react";
import { Bar, Button, Capsule, ColumnChart, Gauge, Icon, List, Notice, Panel, Row, Segmented, StepLabel, Swarm, Tag, Terminal, toast, type IconName } from "../lib";
import "./server.css";

type Service = { id: string; name: string; note: string; icon: IconName; up: boolean };
const firstServices: Service[] = [
  { id: "photos", name: "Photo library", note: "Stopped at 04:12", icon: "image", up: false }, { id: "music", name: "Music", note: "Up for 41 days", icon: "music", up: true },
  { id: "recipes", name: "Recipes", note: "Up for 41 days", icon: "food", up: true }, { id: "doorbell", name: "Doorbell camera", note: "Up for 6 days", icon: "camera", up: true },
];
const disks = [["Photos", 3480, 4000], ["Films", 5210, 8000], ["Backups", 1120, 4000]] as const;
const traffic = {
  week: [["Wed", 12], ["Thu", 18], ["Fri", 9], ["Sat", 46], ["Sun", 61], ["Mon", 14], ["Tue", 22]],
  month: [["Week 48", 118], ["Week 49", 164], ["Week 50", 97], ["Week 51", 182]],
} as const;
const log = [
  { heading: "Tuesday, 04:12", body: <><p>Photo library stopped: it ran out of memory while making previews.</p><p>Nothing was lost. <em>38 previews</em> are still to be made.</p></> },
  { heading: "Tuesday, 03:00", body: <p>Backup finished. 1,204 files checked, 18 copied, none removed.</p> },
];

/** A made-up home server: the busier parts of the kit on an ordinary job. */
export function ServerScreen() {
  const [services, setServices] = useState(firstServices), [span, setSpan] = useState<keyof typeof traffic>("week"), [copied, setCopied] = useState(100);
  const down = services.filter((s) => !s.up), busy = copied < 100;
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => { setCopied(copied + 4); if (copied + 4 >= 100) toast("Backup finished"); }, 180);
    return () => clearTimeout(timer);
  }, [busy, copied]);
  const flip = (s: Service) => {
    setServices(services.map((x) => (x.id === s.id ? { ...x, up: !x.up, note: x.up ? "Stopped just now" : "Started just now" } : x)));
    toast(`${s.name} ${s.up ? "stopped" : "started"}`);
  };
  return (
    <div className="server">
      <div className="server__top">
        <Swarm seed={9} count={700} />
        <StepLabel>{down.length ? <>{down[0].name}<br />needs you</> : <>All quiet<br />in the attic</>}</StepLabel>
        <Capsule label="Attic server now" cells={[{ label: "Services up", value: `${services.length - down.length}/${services.length}`, icon: down.length ? "alert" : "check", tone: down.length ? "danger" : "signal" }, { label: "Temperature", value: "41 °C", icon: "chart", tone: "dark" }, { label: "Days running", value: "41 days", icon: "clock" }]} />
      </div>
      <Panel title="Services" className="server__wide"><List label="Services">{services.map((s) => <Row key={s.id} title={s.name} note={s.note} lead={<Icon name={s.icon} />}
        trail={<>{!s.up && <Tag tone="danger">Stopped</Tag>}<Button tone={s.up ? "ghost" : "signal"} aria-label={`${s.up ? "Stop" : "Start"} ${s.name}`} onClick={() => flip(s)}>{s.up ? "Stop" : "Start"}</Button></>} />)}</List></Panel>
      <Panel title="Backup"><div className="server__backup"><Gauge label="Files copied" value={copied} /><div><p>{busy ? "Copying to the drive in the hall." : "Every file has a second copy."}</p><Button icon="refresh" disabled={busy} onClick={() => setCopied(0)}>Back up now</Button></div></div></Panel>
      <Panel title="Disks"><div className="server__disks">{disks.map(([name, used, size]) => <div key={name}><p>{name}<span>{((size - used) / 1000).toFixed(1)} TB free</span></p><Bar label={`${name}, gigabytes used`} value={used} max={size} /></div>)}
        <Notice tone="danger" title="Photos will be full in March">You add about 170 GB a month.</Notice></div></Panel>
      <Panel title="Data moved, GB" className="server__wide" actions={<Segmented label="Period" value={span} onChange={(id) => setSpan(id as keyof typeof traffic)} items={[{ id: "week", label: "Week" }, { id: "month", label: "Month" }]} />}>
        <ColumnChart key={span} label="Data moved in gigabytes" data={traffic[span].map(([label, value]) => ({ label, value }))} focus={span === "week" ? "Tue" : "Week 51"} /></Panel>
      <div className="server__log"><Terminal title="What happened" note="attic.local" pages={log} /></div>
    </div>
  );
}
