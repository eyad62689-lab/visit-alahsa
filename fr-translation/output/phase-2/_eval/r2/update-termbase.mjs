// Applies the round-2 rulings of phase-2 to fr-translation/glossary/termbase.json.
// Same structure and key order; ASCII apostrophe in values as in existing entries.
// A missing id for an update, or an existing id for a new entry, aborts the run before writing.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(here, '..', '..', '..', '..', 'glossary', 'termbase.json');
const raw = readFileSync(FILE, 'utf8');
const tb = JSON.parse(raw);
const byId = new Map(tb.terms.map((e) => [e.id, e]));
const D = '2026-12-06';

function addNote(e, s) { e.notes = e.notes ? `${e.notes} ${s}` : s; }

const UPDATES = {
  'attraction-generic': (e) => { addNote(e, `phase-2 r2 (${D}): «Rechercher un site…» و«Aucun site ne correspond» و«Rechercher parmi les sites» تبقى «site» (سابقة search.placeholder: «Rechercher un site, une expérience ou un lieu…» حيث lieu = «مكان»)؛ واعتراض CG وGemini بـ«lieu» مرفوض. أما «إغلاق المعالم» في جملة تذكر «contenu du site» فـ«fermeture de lieux» (legal-a).`); },
  'nav-stores': (e) => { addNote(e, `أعاده CG وGemini في phase-2 r2 (خطأً «majeure») ورُفض ثانيةً (${D}).`); },
};

const NEW = [
  { id: 'financial-dealing', ar: 'تعامل مالي أو تعاقدي', en: 'financial or contractual dealing', fr: 'opération financière ou contractuelle', type: 'general', gender: 'f', article: "l'", elision: "de l'", source: 'decision', source_url: null, confidence: 'مرجّح', first_mention_gloss: null, notes: `phase-2 r2 (${D}، legal-b): لا «transaction» (في القانون الفرنسي عقد صلح، Code civil art. 2044)، و«transaction contractuelle» متلازمة غير قائمة.` },
];

for (const [id, fn] of Object.entries(UPDATES)) {
  const e = byId.get(id);
  if (!e) throw new Error(`missing id ${id}`);
  fn(e);
}
for (const e of NEW) {
  if (byId.has(e.id)) throw new Error(`id exists ${e.id}`);
  tb.terms.push(e);
}
writeFileSync(FILE, JSON.stringify(tb, null, 2) + (raw.endsWith('\n') ? '\n' : ''), 'utf8');
console.log(`termbase: ${Object.keys(UPDATES).length} updated, ${NEW.length} added, ${tb.terms.length} entries`);
