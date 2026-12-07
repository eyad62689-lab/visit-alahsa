// Adds the approved pairs of a batch to the French translation memory.
//   node tools/fr-tm-add.mjs <batch-name>
// Reads fr-translation/output/<batch>/<page>/ar.json and final.json and merges
// { page, key, ar, fr } into fr-translation/memory/tm.json (an existing page+key is replaced).
// The argument is a batch name, not a path.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..', 'fr-translation');
const TM_FILE = path.join(root, 'memory', 'tm.json');

const batch = process.argv[2];
if (!/^[a-z0-9-]{1,60}$/.test(batch ?? '')) {
  console.error('usage: node tools/fr-tm-add.mjs <batch-name>');
  process.exit(2);
}
// the batch folder is taken from the listing of output/, never built from the argument itself
const outDir = path.join(root, 'output');
const listed = readdirSync(outDir, { withFileTypes: true }).find((d) => d.isDirectory() && d.name === batch);
if (!listed) {
  console.error('no such batch');
  process.exit(2);
}
const batchDir = path.join(outDir, listed.name);
// files and folders are read without a prior existence check: a missing one reads as null
const MISSING = new Set(['ENOENT', 'ENOTDIR']);
const readJsonOrNull = (file) => {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    if (MISSING.has(e.code)) return null;
    throw e;
  }
};
const pages = readdirSync(batchDir).sort();

const tm = readJsonOrNull(TM_FILE) ?? { pairs: [] };
if (!Array.isArray(tm.pairs)) tm.pairs = [];
const index = new Map(tm.pairs.map((p, i) => [`${p.page}\u0000${p.key}`, i]));

let added = 0;
let replaced = 0;
let frOnly = 0;
for (const page of pages) {
  const ar = readJsonOrNull(path.join(batchDir, page, 'ar.json'));
  if (ar === null) continue;
  const fr = readJsonOrNull(path.join(batchDir, page, 'final.json'));
  if (fr === null) continue;
  const arKeys = Object.keys(ar);
  // final.json may add French-only SEO fields (phase 4 blog: fm.seoTitle / fm.seoDescription where the
  // Arabic has none); they have no Arabic side, so they are not memory pairs. Any other difference fails.
  const frKeys = Object.keys(fr).filter((k) => {
    if (k in ar || !/::fm\.seo(?:Title|Description)$/.test(k)) return true;
    frOnly++;
    return false;
  });
  if (arKeys.join('\n') !== frKeys.join('\n')) throw new Error(`${page}: ar.json and final.json keys differ`);
  for (const key of arKeys) {
    const pair = { page, key, ar: ar[key], fr: fr[key] };
    const id = `${page}\u0000${key}`;
    if (index.has(id)) {
      tm.pairs[index.get(id)] = pair;
      replaced++;
    } else {
      index.set(id, tm.pairs.length);
      tm.pairs.push(pair);
      added++;
    }
  }
}
writeFileSync(TM_FILE, JSON.stringify(tm, null, 1) + '\n', 'utf8');
const frOnlyNote = frOnly ? `, ${frOnly} French-only SEO fields skipped` : '';
console.log(`fr-tm-add ${batch}: ${added} added, ${replaced} replaced${frOnlyNote}, ${tm.pairs.length} pairs in tm.json`);
