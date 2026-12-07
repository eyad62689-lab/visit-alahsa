// Phase 6, dining meta descriptions: writes description_fr into the eight venues that carry description and
// description_en (INVENTORY.md §1.2), from the reviewed batch p6-dining-desc/final.json (keys dining/<slug>#description).
// DiningDetailView.astro reads description_fr for the /fr/ page (description_de precedent); without it the page
// keeps blurb_fr. Re-runnable: the description_fr line is replaced in place, inserted after description_de (else
// description_en) the first time. Line endings are kept per file. Nothing here reads a path from argv.
//
//   node fr-translation/output/phase-6/apply-dining-desc.mjs          write
//   node fr-translation/output/phase-6/apply-dining-desc.mjs --check  exit 1 if any file would change
//
// Guards, before any write: final.json keys = ar.json keys = the eight units; each Arabic value of ar.json equals
// today's description in its file (stale source stops the run); each French value is fr-typo normalised and
// lint-clean, holds no Arabic letter, no U+2014 and no U+202F, and is 120–160 code points (schema and C72 bounds).
// After writing: rebuild, then shrink the fr ratchet of C72 for the pages now within bounds
// (node tools/check-seo-meta.mjs dist --lang fr --write-baseline), and record the units
// (node tools/check-fr-coverage.mjs record dining/).
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse as parseYaml } from 'yaml';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..', '..');
const BATCH = path.join(HERE, 'p6-dining-desc');
const CHECK = process.argv.includes('--check');
const SLUGS = ['7st', 'ammo', 'bait-alkoot', 'baithana', 'karak-raslan', 'lava', 'sharq-alqaisariah', 'soulaf'];
const DESC_MIN = 120;
const DESC_MAX = 160;
const ARABIC = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/u;
const EM_DASH = '\u2014';
const NNBSP = '\u202F';

const { normalizeFr, lintFr, loadMarkers } = await import(pathToFileURL(path.join(REPO, 'tools', 'fr-typo.mjs')).href);
const readJson = (f) => JSON.parse(readFileSync(f, 'utf8'));
const keyOf = (slug) => `dining/${slug}#description`;
const fileOf = (slug) => path.join(REPO, 'src', 'content', 'dining', `${slug}.md`);

const ar = readJson(path.join(BATCH, 'ar.json'));
const fin = readJson(path.join(BATCH, 'final.json'));
const expected = SLUGS.map(keyOf);
const problems = [];
for (const [name, obj] of [['ar.json', ar], ['final.json', fin]]) {
  const keys = Object.keys(obj);
  if (keys.join('\n') !== expected.join('\n')) problems.push(`${name}: keys ${keys.join(', ')} ≠ ${expected.join(', ')}`);
}
if (problems.length) throw new Error(problems.join('\n'));

const markers = loadMarkers();
const files = [];
for (const slug of SLUGS) {
  const k = keyOf(slug);
  const v = fin[k];
  if (typeof v !== 'string' || !v.trim()) { problems.push(`${k}: empty`); continue; }
  if (normalizeFr(v) !== v) problems.push(`${k}: not normalised (node tools/fr-typo.mjs fix)`);
  for (const p of lintFr(v, { markers })) if (p.level === 'error') problems.push(`${k}: ${p.id} ${p.msg} ${p.at ?? ''}`);
  if (ARABIC.test(v)) problems.push(`${k}: Arabic letter`);
  if (v.includes(EM_DASH)) problems.push(`${k}: U+2014`);
  if (v.includes(NNBSP)) problems.push(`${k}: U+202F`);
  const n = [...v].length;
  if (n < DESC_MIN || n > DESC_MAX) problems.push(`${k}: ${n} code points (bounds ${DESC_MIN}–${DESC_MAX})`);

  const raw = readFileSync(fileOf(slug), 'utf8');
  const crlf = raw.includes('\r\n');
  const s = raw.replaceAll('\r\n', '\n');
  const head = /^---\n([\s\S]*?)\n---\n/.exec(s);
  if (!head) { problems.push(`${slug}.md: no front matter`); continue; }
  const data = parseYaml(head[1]) ?? {};
  if (!data.description || !data.description_en) problems.push(`${slug}.md: description/description_en missing`);
  if (data.description !== ar[k]) problems.push(`${k}: stale batch, the Arabic description changed since extraction`);
  files.push({ slug, raw, crlf, s, head: head[1], value: v });
}
if (problems.length) throw new Error(`apply-dining-desc:\n  ${problems.join('\n  ')}`);

let changed = 0;
for (const f of files) {
  const lines = f.head.split('\n');
  const line = `description_fr: ${JSON.stringify(f.value)}`;
  const at = lines.findIndex((l) => l.startsWith('description_fr:'));
  if (at >= 0) lines[at] = line;
  else {
    const anchor = ['description_de:', 'description_en:'].map((p) => lines.findIndex((l) => l.startsWith(p))).find((i) => i >= 0);
    if (anchor === undefined) throw new Error(`${f.slug}.md: no description_de/description_en line`);
    lines.splice(anchor + 1, 0, line);
  }
  const nextHead = lines.join('\n');
  // the written value must read back identical through the YAML parser the site uses
  if ((parseYaml(nextHead) ?? {}).description_fr !== f.value) throw new Error(`${f.slug}.md: description_fr does not read back`);
  const next = f.s.replace(`---\n${f.head}\n---\n`, () => `---\n${nextHead}\n---\n`);
  const out = f.crlf ? next.replaceAll('\n', '\r\n') : next;
  if (out === f.raw) continue;
  changed++;
  if (CHECK) { console.log(`would change: src/content/dining/${f.slug}.md`); continue; }
  writeFileSync(fileOf(f.slug), out);
}
console.log(`p6-dining-desc: ${changed} file(s) ${CHECK ? 'would change' : 'written'}`);
if (CHECK && changed) process.exit(1);
