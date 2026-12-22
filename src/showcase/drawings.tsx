// Product drawings for the showcase: flat colour, one shadow plane, one lit edge.
import type { ReactNode } from "react";

const draw = (w: number, h: number, body: ReactNode) => <svg viewBox={`0 0 ${w} ${h}`} aria-hidden>{body}</svg>;

export const goods = {
  rifle: draw(300, 90, <>
    <path fill="#d9dbdf" d="M60 24h120v28H60z" /><path fill="#9a9ca5" d="M60 42h120v10H60z" /><path fill="#1b1c1f" d="M180 30h92v9h-92zM272 26h14v17h-14z" /><path fill="#ff9d1c" d="M84 24h34v28H84z" /><path fill="#c26e00" d="M84 42h34v10H84z" />
    <path fill="#1b1c1f" d="M8 26h52v16l-22 6-6 18H8zM96 52h22l-7 30H90zM138 52h28v12h-28z" /><path fill="#3b3c41" d="M8 26h52v6H8zM84 10h52v8H84z" /><path fill="#1b1c1f" d="M90 18h8v6h-8zM122 18h8v6h-8z" /><path fill="#fff" d="M60 24h120v3H60z" /><path fill="#111" d="M126 30h4v14h-4zM134 30h4v14h-4zM142 30h4v14h-4z" />
  </>),
  carbine: draw(200, 80, <>
    <path fill="#1800ff" d="M46 24h84v24H46z" /><path fill="#0d008f" d="M46 38h84v10H46z" /><path fill="#1b1c1f" d="M130 28h50v10h-50zM6 26h40v14l-16 4-6 14H6zM74 48h18l-6 26H68z" /><path fill="#ecede8" d="M58 28h26v8H58z" /><path fill="#c2fe0c" d="M100 48h16v18h-16z" /><path fill="#6a5bff" d="M46 24h84v3H46z" />
  </>),
  milk: draw(60, 80, <>
    <path fill="#eceeea" d="M20 18h20l8 14v44H12V32z" /><path fill="#b8bdbb" d="M36 18h4l8 14v44H36z" /><path fill="#0f8f66" d="M20 6h20v12H20z" /><path fill="#5fe3b0" d="M12 42h36v18H12z" /><path fill="#3aae83" d="M36 42h12v18H36z" /><path fill="#111" d="M17 47h12v3H17zM17 53h8v3h-8z" />
  </>),
  medkit: draw(80, 70, <>
    <path fill="#ff86b4" d="M8 18h64v44H8z" /><path fill="#c14f7d" d="M8 48h64v14H8z" /><path fill="#ecede8" d="M26 8h28v10H26zM33 26h14v28H33zM26 33h28v14H26z" /><path fill="#ffc0d8" d="M8 18h64v3H8z" />
  </>),
  cell: draw(70, 70, <>
    <path fill="#2d2e32" d="M12 14h46v46H12z" /><path fill="#111" d="M12 48h46v12H12z" /><path fill="#c2fe0c" d="M20 22h30v16H20z" /><path fill="#6f9400" d="M20 32h30v6H20z" /><path fill="#8b8d96" d="M20 8h10v6H20zM40 8h10v6H40z" />
  </>),
  core: draw(80, 70, <>
    <path fill="#e4e5e8" d="M14 16h52v40H14z" /><path fill="#a2a4ad" d="M14 42h52v14H14z" /><path fill="#1b1c1f" d="M4 26h10v20H4zM66 26h10v20H66zM30 26h20v20H30z" /><path fill="#ff5240" d="M35 31h10v10H35z" /><path fill="#fff" d="M14 16h52v3H14z" />
  </>),
  rounds: draw(70, 60, <>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${8 + i * 19} ${6 + i * 3})`}><path fill="#ffd21f" d="M0 16h13v30H0z" /><path fill="#a37f00" d="M8 16h5v30H8z" /><path fill="#ecede8" d="M0 16L6.500 0 13 16z" /></g>)}</>),
  tape: draw(80, 60, <>
    <path fill="#b98aff" d="M8 10h64v40H8z" /><path fill="#7546c4" d="M8 40h64v10H8z" /><path fill="#111" d="M18 18h44v14H18z" /><circle cx="28" cy="25" r="5" fill="#ecede8" /><circle cx="52" cy="25" r="5" fill="#ecede8" /><path fill="#d9c0ff" d="M8 10h64v3H8z" />
  </>),
};

/** Outline of a box in isometric projection, hidden faces left out. */
function Crate({ x, y, w, d, h, fill = "#fff" }: { x: number; y: number; w: number; d: number; h: number; fill?: string }) {
  const p = (a: number, b: number, c: number) => `${x + (a - b) * 0.866} ${y + (a + b) * 0.5 - c}`;
  return <g stroke="#111211" strokeWidth={2.5} strokeLinejoin="round" fill={fill}>
    <path d={`M${p(0, 0, h)}L${p(w, 0, h)}L${p(w, d, h)}L${p(0, d, h)}z`} /><path d={`M${p(0, d, h)}L${p(w, d, h)}L${p(w, d, 0)}L${p(0, d, 0)}z`} /><path d={`M${p(w, 0, h)}L${p(w, d, h)}L${p(w, d, 0)}L${p(w, 0, 0)}z`} />
  </g>;
}
const Arrow = ({ x, y, up }: { x: number; y: number; up?: boolean }) => <path transform={`translate(${x} ${y})${up ? " scale(1 -1)" : ""}`} d="M-7-40H7v24h11L0 6-18-16H-7z" fill="#111211" />;

export const assembly = {
  stack: draw(220, 200, <><Crate x={110} y={104} w={80} d={80} h={30} /><Crate x={110} y={56} w={80} d={80} h={18} /><Arrow x={110} y={100} /></>),
  fit: draw(220, 200, <><Crate x={110} y={90} w={80} d={80} h={52} /><Crate x={110} y={30} w={34} d={34} h={18} fill="#c9cbd0" /><Arrow x={110} y={78} /></>),
  lock: draw(220, 200, <><Crate x={110} y={90} w={80} d={80} h={66} /><path d="M66 116l22 13v20l-22-13z" fill="#111211" /><path d="M150 60a34 34 0 0 1 32 44" fill="none" stroke="#111211" strokeWidth={5} /><path d="M192 98l-11 18-11-18z" fill="#111211" /></>),
  tilt: draw(100, 100, <g transform="rotate(38 50 50)"><Crate x={50} y={44} w={30} d={30} h={26} /></g>),
};
