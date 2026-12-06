// Phase 3, guides and data: adds to fr-translation/glossary/termbase.json the names and terms of the fourteen
// guide batches (the glossary-request tables of <batch>/notes.md) and applies rulings.md §9–§11 to existing
// entries. A table row is entered only when its French form occurs in that batch's fr.rev.json (the text that
// is published); the others are listed, not entered. Re-runnable: an entry whose id or Arabic exists is not
// added again; an update is applied once (its note carries a fixed tag).
//
//   node fr-translation/output/phase-3/update-termbase-data.mjs          write
//   node fr-translation/output/phase-3/update-termbase-data.mjs --check  exit 1 if the termbase would change
//
// No argument is a path. Same structure and key order as the existing entries; apostrophes of elision are
// ASCII as in the existing entries.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.resolve(HERE, '..', '..', 'glossary', 'termbase.json');
const CHECK = process.argv.includes('--check');
const VERBOSE = process.argv.includes('--verbose');
const TAG = 'phase-3 guides (2026-12-06)';
const raw = fs.readFileSync(FILE, 'utf8');
const tb = JSON.parse(raw);
const updated = tb.terms.map((e) => ({ ...e }));
let byId;
let byAr;

const BATCHES = ['data-fruits', 'data-events', 'data-trails', 'data-unesco', 'data-visa', 'data-transport', 'data-emergency',
  'data-stores', 'data-markets-tools', 'data-wildlife', 'dining-a', 'dining-b', 'stay', 'ui-sections'];

const CONF = ['مؤكد', 'مرجّح', 'غير مؤكد'];
const conf = (s) => (s.includes('غير مؤكد') ? 'غير مؤكد' : s.includes('مؤكد') && !s.includes('مرجّح') ? 'مؤكد' : 'مرجّح');
const ascii = (s) => s.replace(/(^|[\s(«])(l|d|qu|j|n|s|m|t|c|L|D|Qu|J|N|S|M|T|C)’/g, "$1$2'");
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
// comparison form: one apostrophe, one space kind, lower case
const norm = (s) => s.replace(/[’']/g, "'").replace(/[  ]/g, ' ').toLowerCase();
// a leading article or determiner is not part of the form looked up in the text
const ARTICLES = ['le ', 'la ', 'les ', "l'", 'un ', 'une ', 'des ', 'du ', "d'"];
function core(fr) {
  let s = norm(fr).trim().replace(/[\s,;.]+$/, '');
  for (const a of ARTICLES) if (s.startsWith(a)) { s = s.slice(a.length); break; }
  return s;
}
const isLetter = (ch) => ch !== undefined && /[\p{L}\p{N}]/u.test(ch);
/** `w` occurs in `text` as a whole word (no letter or digit on either side). */
function hasWord(text, w) {
  for (let i = text.indexOf(w); i >= 0; i = text.indexOf(w, i + 1)) {
    if (!isLetter(text[i - 1]) && !isLetter(text[i + w.length])) return true;
  }
  return false;
}
// Table rows whose French the external evaluation (r1) changed in fr.rev.json: Arabic cell -> published form
const SET = {
  'data-visa': { 'مسار (التأشيرة)': 'type de visa' },
};

/** Rows of the glossary-request tables of a batch's notes.md: [{ ar, fr, conf }]. */
function requests(batch) {
  const text = fs.readFileSync(path.join(HERE, batch, 'notes.md'), 'utf8').replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  const h = lines.findIndex((l) => l.startsWith('## ') && (l.includes('glossary') || l.includes('المسرد')));
  if (h < 0) throw new Error(`${batch}: no glossary-request section`);
  const rows = [];
  let head = null;
  for (let i = h + 1; i < lines.length && !lines[i].startsWith('## '); i++) {
    const l = lines[i];
    if (!l.startsWith('|')) { if (l.trim() === '') head = null; continue; }
    if (/^\|\s*:?-/.test(l)) continue;
    const cells = l.slice(1, l.endsWith('|') ? -1 : undefined).split('|').map((c) => c.trim());
    if (!head) { head = cells; continue; }
    const ci = head.findIndex((c) => c.includes('الثقة'));
    if (ci < 0) continue; // a table without a confidence column is not a request table
    const frCell = cells[1] ?? '';
    const tick = /`([^`]+)`/.exec(frCell);
    // several French forms in one cell (« a / b », or more than one code span): the row names several things
    const multi = (frCell.split('`').length - 1) > 2 || (!tick && frCell.includes(' / '));
    rows.push({ ar: cells[0].replace(/`/g, '').trim(), fr: (tick ? tick[1] : frCell).trim(), conf: conf(cells[ci] ?? ''), multi });
  }
  return rows;
}

const add = [];
const report = { added: [], exists: [], notInText: [], updated: [] };
function addEntry(e, note) {
  if (byId.has(e.id) || byAr.has(e.ar) || add.some((x) => x.id === e.id || x.ar === e.ar)) { report.exists.push(e.ar); return; }
  if (!CONF.includes(e.confidence)) throw new Error(`${e.ar}: confidence ${e.confidence}`);
  add.push({
    id: e.id, ar: e.ar, en: e.en ?? null, fr: ascii(e.fr), type: e.type ?? 'general', gender: e.gender ?? null,
    article: e.article ?? null, elision: e.elision ?? null, source: e.source ?? 'decision', source_url: null,
    confidence: e.confidence, first_mention_gloss: e.gloss ?? null, notes: `${TAG}: ${note}`,
  });
  report.added.push(`${e.ar} → ${e.fr}`);
}

// ───────────── updates to existing entries (first, so a split entry's new Arabic is known) ─────────────
// [id, fields, note]. A field set is applied once (the note tag marks it).
const UPDATES = [
  ['hasawi-lime', { ar: 'اللومي الأحسائي (البن زهيري)', en: 'Al-Ahsa lomi (Bin Zuhairi)', fr: "le lomi d'Al-Ahsa (Bin Zuhairi)", elision: 'du' },
    'rulings §11: the entry is split: the fruit is «lomi d’Al-Ahsa (Bin Zuhairi)» (this entry); the adjective of the approved names is the entry hasawi-name (l’Exposition du lomi Hasawi, la ferme du citron vert Hasawi). «الليمون الحساوي» in running text → citron vert Hasawi, «الليمون الأحسائي» → citron vert d’Al-Ahsa (rulings §9).'],
  ['majboos', { fr: "le majboos d'Al-Ahsa" },
    'rulings §9: «المجبوس الحساوي» is not among the owner’s excepted names → majboos d’Al-Ahsa; logged as a source issue.'],
  ['lomi', {},
    'rulings §9: the gloss «citron vert séché» only in a cooking context (spice); in a fruit context «(citron vert d’Al-Ahsa)» when the source does not explain it; «séché» only where the source says dried.'],
  ['comp-1563-003', {},
    'rulings §11: As-Seef everywhere; the one exception is the text of component 003 on the UNESCO page, where the source gives both names («السيف… ويُعرف محلياً بالسيفة»), so Al-Seifa stays there as the local name.'],
];
for (const [id, fields, note] of UPDATES) {
  const e = updated.find((x) => x.id === id);
  if (!e) throw new Error(`no entry ${id}`);
  if (String(e.notes ?? '').includes(TAG)) continue;
  for (const [k, v] of Object.entries(fields)) {
    if (!(k in e)) throw new Error(`${id}: unknown field ${k}`);
    e[k] = v;
  }
  e.notes = `${e.notes ? `${e.notes} ` : ''}${TAG}: ${note}`;
  report.updated.push(id);
}
// the split entry's French must be the published form
{
  const ev = norm(Object.values(JSON.parse(fs.readFileSync(path.join(HERE, 'data-events', 'fr.rev.json'), 'utf8'))).join('\n'));
  if (!ev.includes(norm('lomi d’Al-Ahsa (Bin Zuhairi)'))) throw new Error('hasawi-lime: published form not found');
}
byId = new Map(updated.map((e) => [e.id, e]));
byAr = new Map(updated.map((e) => [e.ar, e]));

// ───────────── table rows of the fourteen batches ─────────────
const usedSet = new Set();
for (const batch of BATCHES) {
  const rev = norm(Object.values(JSON.parse(fs.readFileSync(path.join(HERE, batch, 'fr.rev.json'), 'utf8'))).join('\n'));
  for (const r of requests(batch)) {
    if (!r.ar || !r.fr || /[ء-ي]/u.test(r.fr)) { report.notInText.push(`${batch}: ${r.ar} (no French form in the table)`); continue; }
    // a row naming several things («أوبر، كريم») has one French cell for the first: not an entry
    if (r.ar.includes('/') && r.multi) { report.notInText.push(`${batch}: ${r.ar} (several forms in one row)`); continue; }
    if (r.ar.includes('،')) { report.notInText.push(`${batch}: ${r.ar} (several names in one row)`); continue; }
    const fr = SET[batch]?.[r.ar] ?? r.fr;
    if (SET[batch]?.[r.ar]) usedSet.add(`${batch}\u0000${r.ar}`);
    const c = core(fr);
    if (c.length < 3 || !hasWord(rev, c)) { report.notInText.push(`${batch}: ${r.ar} → ${fr}`); continue; }
    addEntry({ id: `p3g-${slug(fr)}`, ar: r.ar, fr: fr.replace(/[\s,;]+$/, ''), confidence: r.conf }, `${batch} notes.md; form as published in fr.rev.json${fr !== r.fr ? ' (changed by the external evaluation r1)' : ''}.`);
  }
}
for (const [b, m] of Object.entries(SET)) for (const k of Object.keys(m)) if (!usedSet.has(`${b}\u0000${k}`)) throw new Error(`${b}: SET row «${k}» not found`);

// ───────────── new entries from the rulings and later decisions ─────────────
// New entries; each French form is checked against the batch text that carries it.
const NEW = [
  { id: 'hasawi-name', ar: 'الحساوي (في الأعلام المعتمدة)', en: 'Hasawi', fr: 'Hasawi', type: 'name', batch: 'data-events', probe: 'Exposition du lomi Hasawi',
    note: 'rulings §9, §11: the adjective inside the approved proper names only: l’Exposition du lomi Hasawi, la ferme du citron vert Hasawi, riz Hasawi, pain rouge Hasawi, bisht Hasawi. Elsewhere «الحساوي» → d’Al-Ahsa.' },
  { id: 'pied-kingfisher', ar: 'الرفراف الأبقع', en: 'Pied Kingfisher', fr: 'Alcyon pie', type: 'fauna', gender: 'm', article: "l'", elision: "de l'", batch: 'data-wildlife', probe: 'Alcyon pie', confidence: 'مؤكد',
    note: 'rulings §11: CINFO name for Ceryle rudis (src/data/asfar-wildlife.ts).' },
  { id: 'omra', ar: 'العمرة', en: 'Umrah', fr: "l'omra", type: 'general', gender: 'f', article: "l'", elision: "de l'", batch: 'data-visa', probe: 'l’omra',
    note: 'external evaluation r1: feminine noun with a vowel, so the article elides (l’omra, de l’omra); in an institution name capitalised (ministère du Hajj et de l’Omra).' },
  { id: 'antiquites', ar: 'قطع أثرية', en: 'antiques', fr: 'antiquités', type: 'general', gender: 'f', article: 'les', elision: 'des', batch: 'dining-a', probe: 'antiquités',
    note: 'external evaluation r1: «قطع أثرية» in an inn description; «objets archéologiques» rejected (suggests excavation), «pièces anciennes» too weak.' },
];
for (const n of NEW) {
  const rev = norm(Object.values(JSON.parse(fs.readFileSync(path.join(HERE, n.batch, 'fr.rev.json'), 'utf8'))).join('\n'));
  if (!rev.includes(norm(n.probe))) throw new Error(`${n.id}: «${n.probe}» not in ${n.batch}/fr.rev.json`);
  if (byId.has(n.id)) { report.exists.push(n.ar); continue; }
  const existing = byAr.get(n.ar) ?? add.find((x) => x.ar === n.ar);
  if (existing) { report.exists.push(`${n.ar} (as ${existing.id})`); continue; }
  addEntry({ ...n, confidence: n.confidence ?? 'مرجّح' }, n.note);
}

const out = { ...tb, terms: [...updated, ...add] };
const next = `${JSON.stringify(out, null, 2)}\n`;
const changed = next !== raw.replace(/\r\n/g, '\n');
console.log(`termbase: ${tb.terms.length} → ${out.terms.length} entries; ${report.added.length} added, ${report.updated.length} updated (${report.updated.join(', ') || '-'}), ${report.exists.length} already present, ${report.notInText.length} table rows not in the published text`);
if (VERBOSE) {
  console.log('\nadded:\n  ' + report.added.join('\n  '));
  console.log('\nnot in the published text (not entered):\n  ' + report.notInText.join('\n  '));
}
if (CHECK) { console.log(changed ? 'would change' : 'no change'); process.exit(changed ? 1 : 0); }
if (changed) fs.writeFileSync(FILE, next);
