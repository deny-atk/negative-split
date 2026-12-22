// Six marks on a 96 x 96 grid, for a project, a list, a person or an app icon. Solid shapes only, so each works at 16px and as a stencil.
export const marks = {
  quarters: `<path d="M8 8h36v36H8zM52 52h36v36H52z"/><path d="M52 8a36 36 0 0 1 36 36H52zM44 88A36 36 0 0 1 8 52h36z"/>`,
  clover: `<path fill-rule="evenodd" d="M28 8h40a20 20 0 0 1 14 34v12a20 20 0 0 1-14 34H28a20 20 0 0 1-14-34V42A20 20 0 0 1 28 8zm8 28v24h24V36z"/>`,
  orbit: `<path d="M48 4a44 44 0 0 1 44 44H76a28 28 0 0 0-28-28z"/><path d="M48 92A44 44 0 0 1 4 48h16a28 28 0 0 0 28 28z"/><circle cx="48" cy="48" r="14"/><path d="M4 4h22v22H4zM70 70h22v22H70z"/>`,
  bird: `<path d="M4 20h44l16 16h28L64 64H36z"/><path d="M36 72h28L48 88H20z"/>`,
  slash: `<path d="M8 8h56L8 64zM88 88H32l56-56z"/><path d="M72 8h16v16zM8 72v16h16z"/>`,
  cloud: `<path d="M4 56a20 20 0 0 1 18-20 27 27 0 0 1 52 0 20 20 0 0 1 18 20z"/><path d="M12 64h16v24H12zM40 64h16v16H40zM68 64h16v24H68z"/>`,
} as const;

export type MarkName = keyof typeof marks;
