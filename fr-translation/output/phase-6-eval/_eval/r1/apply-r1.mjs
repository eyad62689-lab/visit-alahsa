// Applies the accepted corrections of external evaluation round 1 (phase 6, dining descriptions) to fr.rev.json.
// Data: edits.json next to this script — [{ batch, key, from, to, source, reason }].
// Re-runnable: an edit whose current value already equals `to` is skipped; any other mismatch with `from` fails
// before anything is written. No path is taken from argv. Afterwards: node tools/fr-typo.mjs fix|lint phase-6/<batch>.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const phaseDir = path.resolve(here, '../../../phase-6');
const edits = JSON.parse(readFileSync(path.join(here, 'edits.json'), 'utf8'));
const BATCH = /^p6-[a-z0-9-]+$/;
const DESC_MIN = 120;
const DESC_MAX = 155;

const files = new Map();
const load = (batch) => {
  if (!BATCH.test(batch)) throw new Error(`bad batch name: ${batch}`);
  if (!files.has(batch)) {
    const file = path.join(phaseDir, batch, 'fr.rev.json');
    files.set(batch, { file, data: JSON.parse(readFileSync(file, 'utf8')), changed: 0 });
  }
  return files.get(batch);
};

const errors = [];
let applied = 0;
let already = 0;
for (const e of edits) {
  const f = load(e.batch);
  if (!Object.hasOwn(f.data, e.key)) { errors.push(`${e.batch} ${e.key}: key not found`); continue; }
  const len = [...e.to].length;
  if (e.key.endsWith('#description') && (len < DESC_MIN || len > DESC_MAX)) {
    errors.push(`${e.batch} ${e.key}: target length ${len} outside ${DESC_MIN}-${DESC_MAX}`);
    continue;
  }
  const cur = f.data[e.key];
  if (cur === e.to) { already++; continue; }
  if (cur !== e.from) { errors.push(`${e.batch} ${e.key}: current value matches neither from nor to`); continue; }
  f.data[e.key] = e.to;
  f.changed++;
  applied++;
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`FAILED: ${errors.length} mismatch(es); nothing written.`);
  process.exit(1);
}
for (const [batch, f] of files) {
  if (!f.changed) continue;
  writeFileSync(f.file, JSON.stringify(f.data, null, 2) + '\n', 'utf8');
  console.log(`${batch}: ${f.changed} key(s) updated`);
}
console.log(`applied ${applied}, already applied ${already}, total ${edits.length}`);
