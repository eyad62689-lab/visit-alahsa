// Applies the round-2 edits (edits.json in this folder).
//
//   node fr-translation/output/phase-4-eval/_eval/r2/apply-r2.mjs           write
//   node fr-translation/output/phase-4-eval/_eval/r2/apply-r2.mjs --check   exit 1 if anything is still pending
//
// Each edit names a folder under fr-translation/output (a phase-4 batch, or sample-1/blog-worth-visiting, which
// apply-blog.mjs reads as is) and is applied to its fr.rev.json and final.json; for a phase-4 key the final value
// is then copied to phase-4-eval/blog-<article>/final.json when that evaluation copy exists.
// Re-runnable: an edit whose `new` text is present and whose `old` text is gone is skipped. Any other state (old
// text absent, or present more than once) aborts before anything is written.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', '..', '..');
const CHECK = process.argv.includes('--check');
const edits = JSON.parse(readFileSync(path.join(here, 'edits.json'), 'utf8'));
const ALLOWED_DIRS = new Set(['phase-4/blog-a', 'phase-4/blog-b', 'phase-4/blog-c', 'phase-4/blog-d', 'sample-1/blog-worth-visiting']);

const files = new Map();
const load = (f) => {
  if (!files.has(f)) files.set(f, { data: JSON.parse(readFileSync(f, 'utf8')), dirty: false });
  return files.get(f);
};
// evaluation copies exist only for the evaluated articles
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
  if (!ALLOWED_DIRS.has(e.dir)) { bad.push(`${e.dir}: folder not allowed`); continue; }
  const dir = path.join(out, ...e.dir.split('/'));
  let pending = false;
  for (const name of ['fr.rev.json', 'final.json']) {
    const f = load(path.join(dir, name));
    const v = f.data[e.key];
    if (typeof v !== 'string') { bad.push(`${e.dir}/${name} ${e.key}: key missing`); continue; }
    const nOld = count(v, e.old);
    const alreadyApplied = v.includes(e.new) && (nOld === 0 || e.new.includes(e.old));
    if (alreadyApplied) continue;
    if (nOld !== 1) { bad.push(`${e.dir}/${name} ${e.key}: old text found ${nOld}x`); continue; }
    f.data[e.key] = v.replace(e.old, () => e.new);
    f.dirty = true;
    pending = true;
  }
  if (pending) applied++;
  else skipped++;
  const sep = e.key.indexOf('::');
  if (sep < 0) continue;
  const evalFile = loadOptional(path.join(out, 'phase-4-eval', `blog-${path.basename(e.key.slice(0, sep))}`, 'final.json'));
  if (!evalFile) continue;
  const localKey = e.key.slice(sep + 2);
  const finalValue = load(path.join(dir, 'final.json')).data[e.key];
  if (!(localKey in evalFile.data)) bad.push(`eval copy of ${e.key}: key missing`);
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
