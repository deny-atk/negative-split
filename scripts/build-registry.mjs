// Writes one shadcn registry item per component file, each carrying every local file it imports.
// Self-contained items install from a local path or any host: npx shadcn add ./public/r/button.json
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";

const lib = new URL("../src/lib/", import.meta.url).pathname;
const out = new URL("../public/r/", import.meta.url).pathname;
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

function collect(file, seen = new Set()) {
  if (seen.has(file)) return seen;
  seen.add(file);
  for (const [, path] of readFileSync(join(lib, file), "utf8").matchAll(/(?:from|import)\s+"(\.[^"]+)"/g)) {
    const base = normalize(join(dirname(file), path));
    const found = [base, `${base}.ts`, `${base}.tsx`].find((p) => /\.(css|tsx?)$/.test(p) && exists(p));
    if (!found) throw new Error(`${file} imports ${path}, which does not exist`);
    collect(found, seen);
  }
  return seen;
}
const exists = (p) => { try { readFileSync(join(lib, p)); return true; } catch { return false; } };

// Registry files are text, so the fonts travel inside the stylesheet. The open font licence asks for its notice with every copy.
const notice = `/* Embedded fonts, all under the SIL Open Font License 1.1 (https://openfontlicense.org):
   Archivo, Copyright 2020 The Archivo Project Authors (https://github.com/Omnibus-Type/Archivo)
   Chivo Mono, Copyright 2018 The Chivo Project Authors (https://github.com/Omnibus-Type/Chivo)
   Libre Caslon Condensed, Copyright 2020 The Libre Caslon Condensed Project Authors (https://github.com/ertekinno/libre-caslon-condensed)
   Splitgrid is CC0. */
`;
const read = (p) => {
  const text = readFileSync(join(lib, p), "utf8");
  const packed = text.replace(/url\("\.\/(fonts\/[^"]+\.woff2)"\)/g,
    (_, font) => `url("data:font/woff2;base64,${readFileSync(join(lib, font)).toString("base64")}")`);
  return packed === text ? text : notice + packed;
};

const item = (name, title, entries) => {
  const files = new Set(["shell.tsx", ...entries].flatMap((e) => [...collect(e)]));
  writeFileSync(join(out, `${name}.json`), JSON.stringify({
    $schema: "https://ui.shadcn.com/schema/registry-item.json", name: `ns-${name}`, type: "registry:component", title,
    files: [...files].sort().map((p) => ({ path: `negative-split/${p}`, target: `components/negative-split/${p}`, type: "registry:component", content: read(p) })),
  }));
};

const parts = readdirSync(lib).filter((f) => f.endsWith(".tsx")).sort();
for (const f of parts) item(f.replace(".tsx", ""), `Negative Split: ${f.replace(".tsx", "")}`, [f]);
item("all", "Negative Split: everything", ["index.ts"]);
console.log(`${parts.length + 1} registry items`);
