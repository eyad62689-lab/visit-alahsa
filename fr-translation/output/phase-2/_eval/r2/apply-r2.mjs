// Applies the accepted round-2 evaluator fixes for batch phase-2 to fr.rev.json (same keys, same order).
// Each edit is an exact substring replacement inside one value; a missing or ambiguous anchor aborts the run before any write.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const batchDir = path.join(here, '..', '..');

const EDITS = {
  about: [
    ['about:sections.1.list.0', 'tant que ce n’est pas le cas.', 'jusqu’à confirmation.'],
  ],
  'legal-a': [
    ['legal:sec-0.subs.1.after.0', 'auprès de quelque tiers que ce soit', 'à quelque tiers que ce soit'],
    ['legal:sec-0.subs.5.before.0', 'des données concernant un mineur', 'des données auprès d’un mineur'],
    ['legal:sec-1.subs.5.before.0', 'sont régies et interprétées conformément à la réglementation en vigueur dans le royaume d’Arabie saoudite.', 'sont régies par la réglementation en vigueur dans le royaume d’Arabie saoudite et interprétées conformément à celle-ci.'],
    ['legal:sec-2.subs.0.before.0', 'ainsi que les informations sur les restaurants', 'ainsi que les détails relatifs aux restaurants'],
    ['legal:sec-2.subs.1.list.1', 'ou de fermeture de sites.', 'ou de fermeture de lieux.'],
  ],
  'legal-b': [
    ['legal:sec-3.subs.2.after.0', 'peut affecter certaines fonctionnalités du site', 'peut affecter les performances de certaines fonctionnalités du site'],
    ['legal:sec-5.subs.0.list.3', 'Toute transaction financière ou contractuelle', 'Toute opération financière ou contractuelle'],
  ],
  'cards-b': [
    ['uqair-beach.summary', 'et limpides, au sable blanc,', 'et limpides et au sable blanc,'],
  ],
};

const out = {};
for (const [page, edits] of Object.entries(EDITS)) {
  const file = path.join(batchDir, page, 'fr.rev.json');
  const raw = readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  const keysBefore = Object.keys(data).join('\n');
  for (const [key, from, to] of edits) {
    if (!(key in data)) throw new Error(`${page}: missing key ${key}`);
    const v = data[key];
    const i = v.indexOf(from);
    if (i < 0) throw new Error(`${page}/${key}: anchor not found: ${from}`);
    if (v.indexOf(from, i + 1) >= 0) throw new Error(`${page}/${key}: anchor not unique: ${from}`);
    data[key] = v.slice(0, i) + to + v.slice(i + from.length);
  }
  if (Object.keys(data).join('\n') !== keysBefore) throw new Error(`${page}: key order changed`);
  out[file] = JSON.stringify(data, null, 2) + (raw.endsWith('\n') ? '\n' : '');
}
for (const [file, text] of Object.entries(out)) writeFileSync(file, text, 'utf8');
console.log(`applied ${Object.values(EDITS).flat().length} edits in ${Object.keys(out).length} files`);
