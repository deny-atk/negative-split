// Repeating tiles. Black on transparent, so each works as a CSS mask in any colour.
export const patterns = {
  hazard: { w: 32, h: 32, svg: `<path d="M0 16L16 0h16L0 32zM16 32L32 16v16z"/>`, use: "Edges of anything that can hurt or cannot be undone" },
  register: { w: 48, h: 48, svg: `<path d="M23 16h2v16h-2zM16 23h16v2H16z"/>`, use: "Empty grounds, behind art" },
  checker: { w: 24, h: 24, svg: `<path d="M0 0h12v12H0zM12 12h12v12H12z"/>`, use: "Starts, finishes and completed runs" },
  rungs: { w: 120, h: 24, svg: `<path d="M12 4h96a8 8 0 0 1 0 16H12a8 8 0 0 1 0-16z"/>`, use: "Large quiet fields at low opacity" },
  columns: { w: 24, h: 8, svg: `<path d="M0 0h2v8H0zM4 0h1v8H4zM8 0h4v8H8zM15 0h1v8h-1zM18 0h2v8h-2z"/>`, use: "Signal loss, over pictures" },
  dots: { w: 12, h: 12, svg: `<path d="M0 0h4v4H0zM6 6h2v2H6z"/>`, use: "Tint without a second colour" },
  steps: { w: 96, h: 32, svg: `<path d="M0 32V16h16V8h24v8h8v8h24V8h8v8h16v16zM56 8h12v8H56zM20 0h12v4H20z"/>`, use: "The seam of a split card, repeated along x" },
  shoal: { w: 48, h: 48, svg: `<path d="M4 6l12 5-10 7zM30 2l10 8-13 3zM20 26l13 3-9 9zM42 30l5 11-11-3zM6 34l8 9-12 1z"/>`, use: "Crowds and movement" },
  chevrons: { w: 32, h: 24, svg: `<path d="M0 0h10l10 12-10 12H0l10-12z"/>`, use: "Direction of travel, repeated along x" },
  slots: { w: 32, h: 32, svg: `<path fill-rule="evenodd" d="M2 2h28v28H2zm2 2v24h24V4z"/><path d="M14 14h4v4h-4z"/>`, use: "Empty inventory" },
} as const;

export type PatternName = keyof typeof patterns;
