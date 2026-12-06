// Applies the accepted round-2 evaluation edits (edits.json) to the reviewed batch files and to the evaluation copies.
// Re-runnable: an entry whose current value already equals `after` is skipped; any other mismatch aborts.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', '..', '..');
const edits = JSON.parse(readFileSync(path.join(here, 'edits.json'), 'utf8'));
const EVAL_PAGES = ['attraction-qaisariyah', 'attraction-jawatha-mosque', 'data-unesco', 'stay', 'data-visa', 'data-fruits'];
const files = new Map();
const load = (f) => { if (!files.has(f)) files.set(f, JSON.parse(readFileSync(f, 'utf8'))); return files.get(f); };
let applied = 0, skipped = 0;
const bad = [];
for (const e of edits) {
  const f = path.join(out, 'phase-3', path.basename(e.batch), 'fr.rev.json');
  const o = load(f);
  if (o[e.key] === e.after) { skipped++; }
  else if (o[e.key] === e.before) { o[e.key] = e.after; applied++; }
  else { bad.push(`${e.batch} ${e.key}`); continue; }
  for (const p of EVAL_PAGES) {
    const ef = path.join(out, 'phase-3-eval', p, 'fr.rev.json');
    if (!existsSync(ef)) continue;
    const eo = load(ef);
    if (e.key in eo) eo[e.key] = e.after;
  }
}
if (bad.length) { console.error('mismatch, nothing written:\n' + bad.join('\n')); process.exit(1); }
for (const [f, o] of files) writeFileSync(f, JSON.stringify(o, null, 2) + '\n');
console.log(`applied ${applied}, already applied ${skipped}, files ${files.size}`);
