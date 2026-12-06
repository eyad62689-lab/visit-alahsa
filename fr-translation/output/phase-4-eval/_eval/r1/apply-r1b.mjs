// Applies the round-1b edits (edits-b.json) and the glossary form of «خريطة المعالم».
//
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1b.mjs           write
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1b.mjs --check   exit 1 if anything is still pending
//
// Each edit names a folder under fr-translation/output (a phase-4 batch, or sample-1/blog-worth-visiting, which
// apply-blog.mjs reads as is) and is applied to its fr.rev.json and final.json; for a phase-4 key the final value
// is then copied to phase-4-eval/blog-<article>/final.json when that evaluation copy exists.
// The glossary entry p4b-carte-des-sites gets the French form `carte des lieux` by a replacement inside that entry
// only, so the rest of termbase.json keeps its bytes.
// Re-runnable: an edit whose `new` text is present and whose `old` text is gone is skipped. Any other state (old
// text absent, or present more than once) aborts before anything is written.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', '..', '..');
const CHECK = process.argv.includes('--check');
const edits = JSON.parse(readFileSync(path.join(here, 'edits-b.json'), 'utf8'));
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

// glossary: the French form of p4b-carte-des-sites, inside that entry only
const TB = path.join(out, '..', 'glossary', 'termbase.json');
const tbRaw = readFileSync(TB, 'utf8');
const ID = '"id": "p4b-carte-des-sites"';
const OLD_FR = '"fr": "carte des sites",';
const NEW_FR = '"fr": "carte des lieux",';
const NOTE_END = 'form as published in blog-a/final.json."';
const NOTE_NEW = 'form as published in blog-a/final.json. Manager ruling 2026-12-06: carte des lieux (lieu where site would read as website)."';
let tbNext = tbRaw;
const idAt = tbRaw.indexOf(ID);
if (idAt < 0 || count(tbRaw, ID) !== 1) bad.push(`termbase: ${ID} found ${count(tbRaw, ID)}x`);
else {
  const endAt = tbRaw.indexOf('"id": ', idAt + ID.length);
  const block = tbRaw.slice(idAt, endAt < 0 ? tbRaw.length : endAt);
  let next = block;
  if (count(next, OLD_FR) === 1) next = next.replace(OLD_FR, () => NEW_FR);
  else if (count(next, NEW_FR) !== 1) bad.push('termbase: French form of p4b-carte-des-sites not found');
  if (!next.includes(NOTE_NEW)) {
    if (count(next, NOTE_END) === 1) next = next.replace(NOTE_END, () => NOTE_NEW);
    else bad.push('termbase: note of p4b-carte-des-sites not found');
  }
  tbNext = tbRaw.slice(0, idAt) + next + tbRaw.slice(idAt + block.length);
}

if (bad.length) {
  console.error(`nothing written:\n${bad.join('\n')}`);
  process.exit(1);
}
const dirty = [...files].filter(([, f]) => f.dirty);
const tbChanged = tbNext !== tbRaw;
if (CHECK) {
  console.log(`pending ${applied}, already applied ${skipped}, files to change ${dirty.length}, termbase ${tbChanged ? 'pending' : 'done'}`);
  process.exit(applied || dirty.length || tbChanged ? 1 : 0);
}
for (const [f, { data }] of dirty) writeFileSync(f, `${JSON.stringify(data, null, 2)}\n`);
if (tbChanged) {
  JSON.parse(tbNext);
  writeFileSync(TB, tbNext);
}
console.log(`applied ${applied}, already applied ${skipped}, files written ${dirty.length}, termbase ${tbChanged ? 'written' : 'unchanged'}`);
