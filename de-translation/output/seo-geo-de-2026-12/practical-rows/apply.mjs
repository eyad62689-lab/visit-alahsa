// practical-rows (de): integrator's applier. Inserts label_de/value_de into the practical rows listed in pack.json.
// Run from the worktree root:
//   node de-translation/output/seo-geo-de-2026-12/practical-rows/apply.mjs --dry-run   (writes nothing, verifies)
//   node de-translation/output/seo-geo-de-2026-12/practical-rows/apply.mjs             (writes the attraction files)
// Each row is located by its one line holding the Arabic label, value, label_en and value_en; line endings are kept.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const ROOT = process.cwd();
const HERE = join(ROOT, 'de-translation/output/seo-geo-de-2026-12/practical-rows');
const dry = process.argv.includes('--dry-run');
const pack = JSON.parse(readFileSync(join(HERE, 'pack.json'), 'utf8'));
const final = JSON.parse(readFileSync(join(HERE, 'de-final.json'), 'utf8'));
const q = (s) => JSON.stringify(s);

const byFile = new Map();
for (const it of pack.items.filter((i) => i.id.endsWith('.label_de'))) {
  const base = it.id.slice(0, -'.label_de'.length);
  (byFile.get(it.file) ?? byFile.set(it.file, []).get(it.file)).push({ row: it.row, label_de: final[`${base}.label_de`], value_de: final[`${base}.value_de`] });
}
let rowsDone = 0;
const problems = [];
for (const [file, list] of byFile) {
  const text = readFileSync(join(ROOT, file), 'utf8');
  const EOL = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.split(EOL);
  for (const { row, label_de, value_de } of list) {
    if (!label_de || !value_de) { problems.push(`${file} row ${row.index}: no final string`); continue; }
    const key = `label: ${q(row.label)}, value: ${q(row.value)}, label_en: ${q(row.label_en)}, value_en: ${q(row.value_en)}, `;
    const idx = lines.map((l, i) => (l.includes(key) ? i : -1)).filter((i) => i >= 0);
    if (idx.length !== 1) { problems.push(`${file} row ${row.index}: line found ${idx.length}×`); continue; }
    const line = lines[idx[0]];
    if (line.includes('label_de:') || line.includes('value_de:')) { problems.push(`${file} row ${row.index}: already has de`); continue; }
    const anchor = `value_en: ${q(row.value_en)}, `;
    lines[idx[0]] = line.replace(anchor, `${anchor}label_de: ${q(label_de)}, value_de: ${q(value_de)}, `);
    rowsDone++;
  }
  const out = lines.join(EOL);
  // verify: the YAML parses and every row now carries exactly the final strings
  const fm = parse(out.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  for (const { row, label_de, value_de } of list) {
    const r = fm.practical[row.index];
    if (r.label !== row.label || r.value_en !== row.value_en || r.label_de !== label_de || r.value_de !== value_de) problems.push(`${file} row ${row.index}: verify failed`);
  }
  if (!dry && !problems.length) writeFileSync(join(ROOT, file), out);
}
console.log(JSON.stringify({ dryRun: dry, files: byFile.size, rows: rowsDone, expectedRows: pack.counts.rowsTranslated, problems }, null, 2));
if (problems.length || rowsDone !== pack.counts.rowsTranslated) process.exitCode = 1;
