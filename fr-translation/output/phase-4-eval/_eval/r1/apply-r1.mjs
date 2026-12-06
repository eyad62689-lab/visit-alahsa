// Applies the accepted round-1 evaluation edits (edits.json) to the phase-4 batch files and mirrors the result
// into the evaluation copies.
//
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1.mjs           write
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1.mjs --check   exit 1 if any edit is still pending
//
// Each edit is applied to phase-4/<batch>/fr.rev.json (the input that apply-blog.mjs regenerates final.json from)
// and to phase-4/<batch>/final.json, then the final value is copied to phase-4-eval/blog-<article>/final.json.
// Re-runnable: an edit whose `new` text is already present and whose `old` text is gone is skipped. Any other
// state (old text absent, or present more than once) aborts before anything is written.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', '..', '..');
const CHECK = process.argv.includes('--check');
const edits = JSON.parse(readFileSync(path.join(here, 'edits.json'), 'utf8'));

const files = new Map();
const load = (f) => {
  if (!files.has(f)) files.set(f, { data: JSON.parse(readFileSync(f, 'utf8')), dirty: false });
  return files.get(f);
};
// evaluation copies exist only for the evaluated articles; edits made for consistency elsewhere have none
const loadOptional = (f) => {
  try {
    return load(f);
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
};
const count = (s, part) => s.split(part).length - 1;

let applied = 0;
let skipped = 0;
const bad = [];
for (const e of edits) {
  const sep = e.key.indexOf('::');
  const article = e.key.slice(0, sep);
  const localKey = e.key.slice(sep + 2);
  const batchDir = path.join(out, 'phase-4', path.basename(e.batch));
  let pending = false;
  for (const name of ['fr.rev.json', 'final.json']) {
    const f = load(path.join(batchDir, name));
    const v = f.data[e.key];
    if (typeof v !== 'string') { bad.push(`${e.batch}/${name} ${e.key}: key missing`); continue; }
    const nOld = count(v, e.old);
    const hasNew = v.includes(e.new);
    const alreadyApplied = hasNew && (nOld === 0 || e.new.includes(e.old));
    if (alreadyApplied) continue;
    if (nOld !== 1) { bad.push(`${e.batch}/${name} ${e.key}: old text found ${nOld}x`); continue; }
    f.data[e.key] = v.replace(e.old, () => e.new);
    f.dirty = true;
    pending = true;
  }
  if (pending) applied++;
  else skipped++;
  const evalFile = loadOptional(path.join(out, 'phase-4-eval', `blog-${path.basename(article)}`, 'final.json'));
  const finalValue = load(path.join(batchDir, 'final.json')).data[e.key];
  if (!evalFile) continue;
  if (!(localKey in evalFile.data)) bad.push(`eval copy blog-${article}: key ${localKey} missing`);
  else if (evalFile.data[localKey] !== finalValue) {
    evalFile.data[localKey] = finalValue;
    evalFile.dirty = true;
  }
}
if (bad.length) {
  console.error(`nothing written:\n${bad.join('\n')}`);
  process.exit(1);
}
const dirty = [...files].filter(([, f]) => f.dirty);
if (CHECK) {
  console.log(`pending ${applied}, already applied ${skipped}, files to change ${dirty.length}`);
  process.exit(applied || dirty.length ? 1 : 0);
}
for (const [f, { data }] of dirty) writeFileSync(f, `${JSON.stringify(data, null, 2)}\n`);
console.log(`applied ${applied}, already applied ${skipped}, files written ${dirty.length}`);
