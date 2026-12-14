// Static copy and code checks: npm run check:copy
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const rules = [
  { name: "em-dash", dirs: ["app", "components", "lib"], pattern: /—|\\u2014/ },
  {
    name: "legacy-tokens",
    dirs: ["app", "components", "lib"],
    pattern: /spruce|citron|bricolage|signal-?rail|\bblue-l\b|card-shadow|newsreader|geist|tone-(mist|night)|86c1ff|2348f5|\bbg-mark\b/i,
  },
  { name: "old-years", dirs: ["lib"], pattern: /20\+|\btwenty\b/i },
  { name: "no-price", dirs: ["app", "components", "lib"], pattern: /\$\s?\d[\d,]*\.\d{2}|\bCAD\b/ },
  { name: "advanta-claims", dirs: ["lib"], pattern: /analytics|guardrail|week to week/i },
  { name: "old-phases", dirs: ["app", "components", "lib"], pattern: /seven phases|Make the case/i },
  { name: "old-route", dirs: ["app", "components", "lib"], pattern: /["'`]\/product["'`#]/ },
];

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return /\.(tsx?|css|mjs)$/.test(name) ? [path] : [];
  });

// A missing or empty source directory would make every rule pass vacuously.
const filesIn = new Map();
for (const dir of new Set(rules.flatMap((rule) => rule.dirs))) {
  let files;
  try {
    files = walk(dir);
  } catch (error) {
    console.error(`check:copy: cannot read ${dir}/ (${error.code ?? error.message}). Run from the repo root.`);
    process.exit(2);
  }
  if (files.length === 0) {
    console.error(`check:copy: no source files found in ${dir}/. Run from the repo root.`);
    process.exit(2);
  }
  filesIn.set(dir, files);
}

let hits = 0;
for (const rule of rules) {
  for (const file of rule.dirs.flatMap((dir) => filesIn.get(dir))) {
    readFileSync(file, "utf8")
      .split("\n")
      .forEach((line, i) => {
        if (rule.pattern.test(line)) {
          hits++;
          console.log(`[${rule.name}] ${file}:${i + 1}: ${line.trim().slice(0, 100)}`);
        }
      });
  }
}
console.log(`${rules.length} rules, ${hits} hits`);
process.exit(hits ? 1 : 0);
