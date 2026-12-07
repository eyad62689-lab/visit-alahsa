// Phase 4, blog: adds to fr-translation/glossary/termbase.json the names and terms of the five blog batches
// (the glossary-request tables of <batch>/notes.md, and the proper-name table of blog-c/review.md §3, whose
// confidence levels govern per rulings.md §11), applies the confidence and form decisions of the batch reviews
// and of rulings.md §11, and adds §11 notes to existing entries. A table row is entered only when its French
// form occurs in that batch's final.json (the published text); the others are listed, not entered.
// Re-runnable: an entry whose id, Arabic or French already exists is not added again; a note is added once
// (it carries a fixed tag).
//
//   node fr-translation/output/phase-4/update-termbase-blog.mjs            write
//   node fr-translation/output/phase-4/update-termbase-blog.mjs --check    exit 1 if the termbase would change
//   node fr-translation/output/phase-4/update-termbase-blog.mjs --verbose  list added and not-entered rows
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
const TAG = 'phase-4 blog (2026-12-06)';
const raw = fs.readFileSync(FILE, 'utf8');
const tb = JSON.parse(raw);
const updated = tb.terms.map((e) => ({ ...e }));

const BATCHES = ['blog-a', 'blog-b', 'blog-c', 'blog-d', 'blog-ui'];
const CONF = ['مؤكد', 'مرجّح', 'غير مؤكد'];
function conf(s) {
  if (s.includes('غير مؤكد')) return 'غير مؤكد';
  return s.includes('مؤكد') && !s.includes('مرجّح') ? 'مؤكد' : 'مرجّح';
}
const ascii = (s) => s.replaceAll(/(^|[\s(«])(l|d|qu|j|n|s|m|t|c|L|D|Qu|J|N|S|M|T|C)’/g, "$1$2'");
const slug = (s) => s.normalize('NFD').replaceAll(/[̀-ͯ]/g, '').toLowerCase().replaceAll(/[’']/g, '').replaceAll(/[^a-z0-9]+/g, '-').replaceAll(/^-|-$/g, '').slice(0, 48);
// comparison form: one apostrophe, one space kind, lower case
const norm = (s) => s.replaceAll(/[’']/g, "'").replaceAll(/[«»]/g, ' ').replaceAll(/[  ]/g, ' ').replaceAll(/ {2,}/g, ' ').toLowerCase();
// a leading article or determiner is not part of the form looked up in the text
const ARTICLES = ['le ', 'la ', 'les ', "l'", 'un ', 'une ', 'des ', 'du ', "d'"];
function core(fr) {
  const s = norm(fr).trim().replace(/[\s,;.]+$/, '');
  const article = ARTICLES.find((a) => s.startsWith(a));
  return article ? s.slice(article.length) : s;
}
const isLetter = (ch) => ch !== undefined && /[\p{L}\p{N}]/u.test(ch);
/** `w` occurs in `text` as a whole word (no letter or digit on either side). */
function hasWord(text, w) {
  for (let i = text.indexOf(w); i >= 0; i = text.indexOf(w, i + 1)) {
    if (!isLetter(text[i - 1]) && !isLetter(text[i + w.length])) return true;
  }
  return false;
}
const published = new Map(BATCHES.map((b) => [b, norm(Object.values(JSON.parse(fs.readFileSync(path.join(HERE, b, 'final.json'), 'utf8'))).join('\n'))]));

/** The French form of one table cell part: the commentary after it (parenthesis, «;», «+», «, ou») is not the form. */
function cleanFr(part) {
  let s = part.replaceAll('`', '').trim();
  // a leading parenthesis is part of the name as written in the text («(les) Bakr…», «(Abu Mansur) Al-Azhari»)
  if (s.startsWith('(')) s = s.slice(1).replace(')', '');
  for (const cut of [' (', ' ;', ' + ', ', ou ']) {
    const i = s.indexOf(cut);
    if (i > 0) s = s.slice(0, i);
  }
  s = s.replaceAll('*', '').replace(/\(s\)$/, '').replaceAll(/\s+/g, ' ').trim();
  // guillemets around the whole cell mark the form, guillemets inside it are part of it
  if (s.startsWith('«') && s.endsWith('»') && s.indexOf('«', 1) < 0) s = s.slice(1, -1).trim();
  return s;
}
// «dounam(s)»: the form is singular, the text may carry the plural
const pluralOk = (cell) => cell.includes('(s)');
const cleanAr = (s) => s.replaceAll('`', '').trim();

const cellsOf = (l) => l.slice(1, l.endsWith('|') ? -1 : undefined).split('|').map((c) => c.trim());
const confidenceColumn = (head) => head.findIndex((c) => c.includes('الثقة') || c.toLowerCase().includes('confiance'));

/** Rows of the tables under the first heading that matches `isHead`, with a confidence column. */
function tableRows(file, isHead, origin) {
  const lines = fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n').split('\n');
  const h = lines.findIndex((l) => l.startsWith('## ') && isHead(l));
  if (h < 0) throw new Error(`${file}: no glossary section`);
  const rows = [];
  let head = null;
  for (let i = h + 1; i < lines.length && !lines[i].startsWith('## '); i++) head = readTableLine(lines[i], head, rows, origin);
  return rows;
}

/** One line under the heading: pushes a request row to `rows`, and returns the table header in force after it. */
function readTableLine(l, head, rows, origin) {
  // a blank line ends the table: the next table row is a header again
  if (!l.startsWith('|')) return l.trim() === '' ? null : head;
  // the separator row under a header is skipped
  if (/^\|\s*:?-/.test(l)) return head;
  const cells = cellsOf(l);
  if (!head) return cells;
  const ci = confidenceColumn(head);
  // a table without a confidence column is not a request table
  if (ci >= 0) rows.push({ ar: cleanAr(cells[0]), frCell: cells[1] ?? '', confCell: cells[ci] ?? '', origin });
  return head;
}

// ───────────── decisions of the reviews and of rulings.md §11 ─────────────
// Confidence set by a batch review (Arabic of the row part -> level)
const CONF_SET = {
  'مرض المكنسة الساحرة (في الليمون الحامض)': 'مؤكد', // blog-b review §3: established French term
  'الببيدا': 'مؤكد', // blog-b review §3
  'معالم الأحساء': 'مؤكد', // blog-d review: fm.topic Sites d’Al-Ahsa (rulings §8, §9)
};
// French form set by rulings.md §11 (Arabic of the row part -> form)
const FORM_SET = {
  'بحر الهند': 'la mer des Indes', // rulings §11: the established French form, applied in blog-c and blog-d
};
const usedSet = new Set();
// rows whose « / » joins alternatives of one term, not separate names
const PATTERN_ROWS = new Set(['المصرف (الرئيس) D2 / D1', 'الري بالراحة / بالرفع']);
// rows whose French cell is not one form: an optional word in parentheses, or a name joined to a work title
const COMPOSITE_ROWS = new Set(['مصنع القوالب', 'لوريمر']);

const add = [];
const report = { added: [], exists: [], notEntered: [], updated: [] };
let byId;
let byAr;
let byFr;
function addEntry(e, note) {
  const have = byId.get(e.id) ?? byAr.get(e.ar) ?? byFr.get(norm(ascii(e.fr)));
  const pending = add.find((x) => x.id === e.id || x.ar === e.ar || norm(x.fr) === norm(ascii(e.fr)));
  if (have || pending) {
    report.exists.push(`${e.ar} → ${e.fr} (as ${(have ?? pending).id})`);
    return;
  }
  if (!CONF.includes(e.confidence)) throw new Error(`${e.ar}: confidence ${e.confidence}`);
  add.push({
    id: e.id, ar: e.ar, en: e.en ?? null, fr: ascii(e.fr), type: e.type ?? 'general', gender: e.gender ?? null,
    article: e.article ?? null, elision: e.elision ?? null, source: e.source ?? 'decision', source_url: null,
    confidence: e.confidence, first_mention_gloss: e.gloss ?? null, notes: `${TAG}: ${note}`,
  });
  report.added.push(`${e.ar} → ${e.fr} (${e.confidence})`);
}

// ───────────── notes on existing entries ─────────────
const UPDATES = [
  ['jareesh', 'rulings §11: «جريش» describing a dish (crushed wheat) → blé concassé; as the name of the dish → le jareesh.'],
  ['banu-abd-al-qais', 'rulings §11: Abd al-Qais keeps its lower-case al- (published in earlier phases); the Al- rule applies to every other name.'],
  ['ain-jawhariyah', 'rulings §11: where the Arabic writes «الجوهرية» without «عين», the French is Al-Jawhariyah.'],
  ['najm-park', 'rulings §11: «عين نجم» inside a list of springs takes no gloss.'],
];
for (const [id, note] of UPDATES) {
  const e = updated.find((x) => x.id === id);
  if (!e) throw new Error(`no entry ${id}`);
  if (String(e.notes ?? '').includes(TAG)) continue;
  const before = e.notes ? `${e.notes} ` : '';
  e.notes = `${before}${TAG}: ${note}`;
  report.updated.push(id);
}
byId = new Map(updated.map((e) => [e.id, e]));
byAr = new Map(updated.map((e) => [e.ar, e]));
byFr = new Map(updated.filter((e) => e.fr).map((e) => [norm(e.fr), e]));

// ───────────── table rows ─────────────
const isGlossaryHead = (l) => l.includes('glossary') || l.includes('glossaire');
const rows = [
  // blog-c review §3 first: rulings §11 enters those names with the review's confidence
  ...tableRows(path.join(HERE, 'blog-c', 'review.md'), (l) => l.startsWith('## 3.'), 'blog-c review §3'),
  ...BATCHES.flatMap((b) => tableRows(path.join(HERE, b, 'notes.md'), isGlossaryHead, `${b} notes.md`)),
];
/** Why a whole row is not entered, or null. */
function rowSkipReason(r) {
  if (PATTERN_ROWS.has(r.ar)) return `${r.origin}: ${r.ar} (a pattern with alternatives, not one term)`;
  if (COMPOSITE_ROWS.has(r.ar)) return `${r.origin}: ${r.ar} → ${r.frCell} (not one form)`;
  return null;
}
/** The French forms of a row, split like its names (« / », or «, » when that pairs them). */
function frPartsOf(r, arParts) {
  const parts = r.frCell.split(' / ');
  if (arParts.length > 1 && parts.length !== arParts.length) return r.frCell.split(', ');
  return parts;
}
// confidence: one level per name when the cell lists as many, «غير مؤكد (a, b) ; مرجّح (autres)», or one level
const UNSURE = /^غير مؤكد \(([^)]+)\) ; مرجّح \(autres\)$/;
function levelOf(r, k, nameCount, ar, fr) {
  if (CONF_SET[ar]) return CONF_SET[ar];
  const unsure = UNSURE.exec(r.confCell);
  if (unsure) {
    const unsureNames = unsure[1].split(',').map((s) => s.trim());
    return unsureNames.some((n) => fr.endsWith(n)) ? 'غير مؤكد' : 'مرجّح';
  }
  const confParts = r.confCell.split(' / ');
  return confParts.length === nameCount ? conf(confParts[k]) : conf(r.confCell);
}
const notAForm = (fr) => !fr || /[ء-ي]/u.test(fr) || fr.startsWith('voir ') || fr.startsWith('formes du glossaire');
// the form, or its plural when the cell allows one, occurs as a whole word in the published text
const isPublished = (text, c, cell) => hasWord(text, c) || (pluralOk(cell) && hasWord(text, `${c}s`));

/** Enters the k-th name of a row when its French form occurs in the batch's published text. */
function enterPart(r, arParts, frParts, k) {
  const ar = arParts[k];
  if (/^—?$/.test(r.confCell.trim())) {
    report.notEntered.push(`${r.origin}: ${ar} (no confidence: forms of the glossary)`);
    return;
  }
  let fr = cleanFr(frParts[k]);
  if (FORM_SET[ar]) {
    fr = FORM_SET[ar];
    usedSet.add(ar);
  }
  const level = levelOf(r, k, arParts.length, ar, fr);
  if (!ar || notAForm(fr)) {
    report.notEntered.push(`${r.origin}: ${ar} (no French form in the table)`);
    return;
  }
  const batch = r.origin.slice(0, r.origin.indexOf(' '));
  const c = core(fr);
  if (c.length < 3 || !isPublished(published.get(batch), c, frParts[k])) {
    report.notEntered.push(`${r.origin}: ${ar} → ${fr} (not in ${batch}/final.json)`);
    return;
  }
  const formNote = FORM_SET[ar] ? ' (form set by rulings §11)' : '';
  const confNote = CONF_SET[ar] ? ' (confidence set by the batch review)' : '';
  addEntry({ id: `p4b-${slug(fr)}`, ar, fr: fr.replace(/[\s,;]+$/, ''), confidence: level },
    `${r.origin}; form as published in ${batch}/final.json${formNote}${confNote}.`);
}

for (const r of rows) {
  const skip = rowSkipReason(r);
  const arParts = r.ar.split(' / ').map((s) => s.trim());
  const frParts = frPartsOf(r, arParts);
  if (skip) {
    report.notEntered.push(skip);
  } else if (frParts.length === arParts.length) {
    for (const k of arParts.keys()) enterPart(r, arParts, frParts, k);
  } else {
    const why = arParts.length === 1 ? 'several French forms for one name' : 'the forms of the row do not pair with its names';
    report.notEntered.push(`${r.origin}: ${r.ar} (${why})`);
  }
}
for (const k of Object.keys(FORM_SET)) if (!usedSet.has(k)) throw new Error(`FORM_SET row «${k}» not found`);

// ───────────── new entries from rulings.md §11 ─────────────
const NEW = [
  { id: 'p4b-ferment-en-milieu-de-journee', ar: 'تغلق ظهراً', fr: 'ferment en milieu de journée', batch: 'blog-a', probe: 'ferment en milieu de journée', confidence: 'مؤكد',
    note: 'rulings §11: new entry, confirmed by the published Al-Qaisariyah page (bestTime_fr); not «à midi».' },
  { id: 'p4b-torrent', ar: 'سيل (في استشهاد لوريمر)', fr: 'torrent', gender: 'm', article: 'le', elision: 'du', batch: 'blog-d', probe: 'torrent Al-Sulaisil', confidence: 'مرجّح',
    note: 'rulings §11: «سيل» in the Lorimer citation of the Al-Asfar article and what refers to it → torrent (Lorimer’s own word), not «cours d’eau».' },
];
for (const n of NEW) {
  if (!published.get(n.batch).includes(norm(n.probe))) throw new Error(`${n.id}: «${n.probe}» not in ${n.batch}/final.json`);
  addEntry(n, n.note);
}

const out = { ...tb, terms: [...updated, ...add] };
const next = `${JSON.stringify(out, null, 2)}\n`;
const changed = next !== raw.replaceAll('\r\n', '\n');
console.log(`termbase: ${tb.terms.length} → ${out.terms.length} entries; ${report.added.length} added, ${report.updated.length} notes added (${report.updated.join(', ') || '-'}), ${report.exists.length} already present, ${report.notEntered.length} table rows not entered`);
if (VERBOSE) {
  console.log(`\nadded:\n  ${report.added.join('\n  ')}`);
  console.log(`\nalready present:\n  ${report.exists.join('\n  ')}`);
  console.log(`\nnot entered:\n  ${report.notEntered.join('\n  ')}`);
}
if (CHECK) { console.log(changed ? 'would change' : 'no change'); process.exit(changed ? 1 : 0); }
if (changed) fs.writeFileSync(FILE, next);
