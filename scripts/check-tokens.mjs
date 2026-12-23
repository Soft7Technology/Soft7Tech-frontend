// Fails when redesigned code uses raw colours instead of the semantic tokens
// defined in src/app/globals.css. Run: npm run check:tokens
//
// STRICT folders hold the new design system and redesigned sections: any raw
// colour there is an error. Everything else is legacy and is only counted, so
// the number should fall to zero as sections are rebuilt.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const SRC = join(ROOT, "src");

const STRICT = [
  "src/components/brand",
  "src/components/ui",
  "src/components/layout",
  "src/components/chapters",
  "src/components/structure",
  "src/components/motion",
  "src/components/sections",
  "src/components/work",
  "src/app/design-system",
  "src/lib",
];

const PALETTE =
  "white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";

const RULES = [
  { name: "hex colour", re: /#[0-9a-fA-F]{3,8}\b/g },
  { name: "rgb()/hsl() colour", re: /\b(?:rgba?|hsla?)\(/g },
  {
    name: "Tailwind palette class",
    re: new RegExp(
      `\\b(?:bg|text|border|from|to|via|ring|fill|stroke|outline|decoration|shadow|divide|placeholder|caret|accent)-(?:${PALETTE})(?:-\\d{2,3})?\\b`,
      "g"
    ),
  },
  { name: "arbitrary colour value", re: /-\[(?:#|rgb|hsl)/g },
];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (/\.(tsx?|jsx?|mjs)$/.test(name)) out.push(p);
  }
  return out;
}

const norm = (p) => relative(ROOT, p).split(sep).join("/");
const isStrict = (p) => STRICT.some((d) => norm(p) === d || norm(p).startsWith(d + "/"));

let errors = 0;
const legacy = new Map();

for (const file of walk(SRC)) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // comments
    for (const rule of RULES) {
      const hits = line.match(rule.re);
      if (!hits) continue;
      if (isStrict(file)) {
        errors += hits.length;
        console.error(`${norm(file)}:${i + 1}  ${rule.name}: ${hits.join(", ")}`);
      } else {
        legacy.set(norm(file), (legacy.get(norm(file)) ?? 0) + hits.length);
      }
    }
  });
}

const legacyTotal = [...legacy.values()].reduce((a, b) => a + b, 0);
console.log(
  `Legacy (not yet redesigned): ${legacyTotal} raw colours in ${legacy.size} files.`
);

if (errors) {
  console.error(`\ncheck:tokens FAILED: ${errors} raw colour(s) in strict folders.`);
  process.exit(1);
}
console.log("check:tokens passed: strict folders use semantic tokens only.");
