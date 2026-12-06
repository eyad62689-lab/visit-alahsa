// Phase 3, attractions: adds to fr-translation/glossary/termbase.json the names and terms of the six attraction
// batches (the glossary-request tables of attr-NN/notes.md, as kept by their review.md) and the phase-3
// rulings (rulings.md §1, §2, §3, §5). Re-runnable: an entry whose id exists, or whose Arabic is already an
// entry's Arabic, is not added again; an update is applied once (its note carries a fixed tag).
//
//   node fr-translation/output/phase-3/update-termbase.mjs          write
//   node fr-translation/output/phase-3/update-termbase.mjs --check  exit 1 if the termbase would change
//
// No argument is a path. Same structure and key order as the existing entries; apostrophes of elision are
// ASCII as in the existing entries, the ayn in a name keeps U+2019 (rulings §5: Al-Shu’bah, Al-Qaw’).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.resolve(HERE, '..', '..', 'glossary', 'termbase.json');
const CHECK = process.argv.includes('--check');
const D = '2026-12-06';
const TAG = `phase-3 attr (${D})`;
const raw = fs.readFileSync(FILE, 'utf8');
const tb = JSON.parse(raw);
const byId = new Map(tb.terms.map((e) => [e.id, e]));
const byAr = new Map(tb.terms.map((e) => [e.ar, e]));

const CONF = ['مؤكد', 'مرجّح', 'غير مؤكد'];
const conf = (s) => (s.includes('غير مؤكد') ? 'غير مؤكد' : s.includes('مؤكد') && !s.includes('مرجّح') ? 'مؤكد' : 'مرجّح');
// elision apostrophes to ASCII; an apostrophe inside a name (ayn) stays U+2019
const ascii = (s) => s.replace(/(^|[\s(«])(l|d|qu|j|n|s|m|t|c|L|D|Qu|J|N|S|M|T|C)’/g, "$1$2'");
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);

/** Rows of the glossary-request table of a batch's notes.md: [{ ar, fr, conf }]. */
function requests(batch) {
  const text = fs.readFileSync(path.join(HERE, batch, 'notes.md'), 'utf8').replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  const h = lines.findIndex((l) => l.startsWith('## ') && (l.includes('glossary') || l.includes('المسرد')));
  if (h < 0) throw new Error(`${batch}: no glossary-request section`);
  const rows = [];
  let head = null;
  for (let i = h + 1; i < lines.length && !lines[i].startsWith('## '); i++) {
    const l = lines[i];
    if (!l.startsWith('|') || /^\|\s*-/.test(l)) continue;
    const cells = l.slice(1, l.endsWith('|') ? -1 : undefined).split('|').map((c) => c.trim());
    if (!head) { head = cells; continue; }
    const ci = head.findIndex((c) => c.includes('الثقة'));
    if (ci < 0) throw new Error(`${batch}: no confidence column`);
    const frCell = cells[1];
    const tick = /`([^`]+)`/.exec(frCell);
    rows.push({ ar: cells[0].replace(/`/g, ''), fr: (tick ? tick[1] : frCell).trim(), conf: conf(cells[ci] ?? '') });
  }
  return rows;
}

// Review decisions per batch (review.md of each batch, and rulings.md): rows left out, and rows whose French
// or confidence the review or a ruling changed. Arabic cells as written in notes.md.
const DECISIONS = {
  'attr-01': {
    skip: {},
    set: {
      'المذهب الشافعي': { fr: 'le rite chaféite', conf: 'مرجّح', why: 'review attr-01 §6 and rulings §5' },
      'خشب الشندل': { fr: 'le bois de chandal', conf: 'غير مؤكد', why: 'rulings §5' },
      'الوقف / أوقف عليه': { fr: 'le waqf (fondation pieuse)', conf: 'مرجّح', why: 'review attr-01 (waqf / fondation pieuse)' },
    },
  },
  'attr-02': {
    skip: {
      'الشندل': 'same term as attr-01 «خشب الشندل» (rulings §5: bois de chandal)',
      'جمادى الأولى': 'not kept by the review (spelling left to the manager)',
      'الزمام': 'gloss of the source sentence, not a term',
      'البادية (شؤون)': 'not a term',
      'ميناء الدمام': 'already covered by the dammam entry',
      'ساحل الخليج': 'already covered by the arabian-gulf entry',
    },
    set: {
      'برنامج إعمار المساجد التاريخية': { fr: 'le programme de réhabilitation des mosquées historiques', conf: 'غير مؤكد', why: 'review attr-02' },
      'مبنى الإمارة': { fr: 'le bâtiment de l’émirat', conf: 'مرجّح', why: 'review attr-02, rulings §5' },
      'مجلس (قاعة)': { fr: 'un majlis (salon de réception)', conf: 'مرجّح', why: 'review attr-02' },
      'حصن مراقبة وحراسة': { fr: 'un fort de guet et de garde', conf: 'مرجّح', why: 'review attr-02' },
    },
  },
  'attr-03': {
    skip: {
      'بطاقة «معلومات الزيارة»': 'rejected by the review: rulings §1 (Fiche de visite)',
      'التسميات العلوية الأربع': 'kicker labels, not rendered',
    },
    set: {
      'الشعبة': { fr: 'Al-Shu’bah', conf: 'مرجّح', why: 'rulings §5 (U+2019)' },
    },
  },
  'attr-04': {
    skip: {
      'قهوة شعبية': 'reserved for the manager (review attr-04)',
      'الأسر المنتجة': 'reserved for the manager (review attr-04)',
      'عام الحرف اليدوية 2025': 'reserved for the manager (review attr-04)',
      'المركز الوطني للنخيل والتمور': 'reserved for the manager (review attr-04)',
      'مسار «تراثي»': 'a rule, entered from rulings §5',
      'سوق حرفي (كيكر)': 'kicker, not rendered',
    },
    set: {
      'ساحة للفعاليات': { fr: 'un espace événementiel', conf: 'مرجّح', why: 'review attr-04, rulings §5' },
      'الإقط': { fr: 'l’aqit (lait caillé séché)', conf: 'مرجّح', why: 'review attr-04' },
      'الزري': { fr: 'fils « zari »', conf: 'مرجّح', why: 'review attr-04' },
      'بدويات': { fr: 'bédouines', conf: 'مؤكد', why: 'adjective (notes.md)' },
      'سوق السويق': { fr: 'le souk Al-Suwaiq', conf: 'مرجّح', why: 'name only' },
    },
  },
  'attr-05': {
    skip: {
      'الواحة الشمالية (في متن كنزان)': 'geographic use: rulings §5 (le nord de l’oasis), entered below',
      'ساحات تزلج جبلية': 'follows skiing-mountain, open with the manager',
      'نُزل ريفية صديقة للبيئة / منتجع سياحي': 'a phrase, not a term',
      'زر «افتح في خرائط قوقل»': 'rulings §1',
      'بطاقة معلومات الزيارة': 'already the visit-card entry',
      'معلم طبيعي (kicker)': 'kicker, not rendered',
    },
    set: {},
  },
  'attr-06': {
    skip: {
      '«معلومات الزيارة» (عنوان البطاقة، det.visitInfo)': 'rejected by the review: rulings §1 (Fiche de visite)',
    },
    set: {},
  },
};

const add = [];
const skipped = [];
function addEntry(e, batchNote) {
  if (byId.has(e.id) || byAr.has(e.ar) || add.some((x) => x.id === e.id || x.ar === e.ar)) { skipped.push(`${e.ar} (exists)`); return; }
  if (!CONF.includes(e.confidence)) throw new Error(`${e.ar}: confidence ${e.confidence}`);
  add.push({
    id: e.id, ar: e.ar, en: e.en ?? null, fr: ascii(e.fr), type: e.type ?? 'general', gender: e.gender ?? null,
    article: e.article ?? null, elision: e.elision ?? null, source: e.source ?? 'decision', source_url: null,
    confidence: e.confidence, first_mention_gloss: null, notes: `${TAG}: ${batchNote}`,
  });
}

for (const [batch, dec] of Object.entries(DECISIONS)) {
  const rows = requests(batch);
  const arSeen = new Set(rows.map((r) => r.ar));
  for (const k of [...Object.keys(dec.skip), ...Object.keys(dec.set)]) if (!arSeen.has(k)) throw new Error(`${batch}: decision for an unknown row «${k}»`);
  for (const r of rows) {
    if (r.ar in dec.skip) { skipped.push(`${batch}: ${r.ar} (${dec.skip[r.ar]})`); continue; }
    const s = dec.set[r.ar];
    const fr = s ? s.fr : r.fr;
    addEntry({ id: `p3-${slug(fr)}`, ar: r.ar, fr, confidence: s ? s.conf : r.conf }, `${batch} notes.md, kept by review.md${s ? `; ${s.why}` : ''}.`);
  }
}

// rulings.md entries (§1 card labels, §2 lime, §3 marked phrase, §5 names and rules)
const RULINGS = [
  ['المواعيد (تسمية البطاقة)', 'Horaires', 'ui'], ['الرسوم (تسمية البطاقة)', 'Tarifs', 'ui'], ['الزيارة (تسمية البطاقة)', 'Visite', 'ui'],
  ['الدخول (تسمية البطاقة)', 'Entrée', 'ui'], ['المواعيد والدخول (تسمية البطاقة)', 'Horaires et entrée', 'ui'], ['مجاني (قيمة البطاقة)', 'Gratuit', 'ui'],
  ['بلا رسوم دخول', 'sans droit d’entrée', 'ui'], ['مفتوح على مدار الساعة (24 ساعة)', 'Ouvert en permanence (24 h/24)', 'ui'],
  ['متاحة، مع اللباس المحتشم واحترام حرمة المكان', 'Possible, en tenue décente et dans le respect du caractère sacré du lieu', 'ui'],
  ['مسجد عامل بلا رسوم دخول', 'Mosquée ouverte au culte, sans droit d’entrée', 'ui'],
  ['افتح في خرائط قوقل (إحالة في المتن)', '« Ouvrir dans Google Maps »', 'ui'],
  ['الليمون الأحسائي', 'le citron vert d’Al-Ahsa', 'food'],
  ['رحلة في الزمن', 'voyage à travers les siècles', 'general'],
  ['هيئة التراث', 'la Commission du patrimoine', 'org', 'غير مؤكد'],
  ['هيئة السياحة والتراث الوطني', 'la Commission du tourisme et du patrimoine national', 'org', 'غير مؤكد'],
  ['هيئة المتاحف', 'la Commission des musées', 'org'],
  ['الهيئة الملكية للجبيل وينبع', 'la Commission royale de Jubail et Yanbu', 'org'],
  ['وزارة الثقافة', 'le ministère de la Culture', 'org'],
  ['تراثي (سوق، مبنى، حرفة)', 'traditionnel', 'general'],
  ['معلم تراثي', 'site patrimonial', 'general'],
  ['الواحة الشمالية / الشرقية (وصف جغرافي)', 'le nord / l’est de l’oasis', 'place'],
];
for (const [ar, fr, type, c] of RULINGS) addEntry({ id: `p3-${slug(fr)}`, ar, fr, type, confidence: c ?? 'مرجّح' }, 'rulings.md (phase 3).');

// updates of existing entries
const UPDATES = {
  shubah: (e) => { e.fr = 'Al-Shu’bah'; return 'rulings §5: the ayn is written with U+2019 (Al-Shu’bah), as fr-typo normalises it; the ASCII form of this entry is replaced.'; },
  'hasawi-lime': () => 'rulings §2: the spelling of the Arabic decides: «الليمون الحساوي» citron vert Hasawi (this entry), «الليمون الأحسائي» citron vert d’Al-Ahsa (new entry).',
  'comp-1563-002': () => 'rulings §5: l’Oasis du Nord when the UNESCO component is meant; le nord de l’oasis for a purely geographic description.',
};
let updated = 0;
for (const [id, fn] of Object.entries(UPDATES)) {
  const e = byId.get(id);
  if (!e) throw new Error(`missing id ${id}`);
  if ((e.notes ?? '').includes(TAG)) continue;
  const note = fn(e);
  e.notes = e.notes ? `${e.notes} ${TAG}: ${note}` : `${TAG}: ${note}`;
  updated++;
}
tb.terms.push(...add);

const next = JSON.stringify(tb, null, 2) + (raw.endsWith('\n') ? '\n' : '');
const changed = next !== raw.replace(/\r\n/g, '\n');
if (changed && !CHECK) fs.writeFileSync(FILE, raw.includes('\r\n') ? next.replace(/\n/g, '\r\n') : next, 'utf8');
console.log(`termbase: ${add.length} added, ${updated} updated, ${tb.terms.length} entries`);
const byConf = add.reduce((m, e) => ({ ...m, [e.confidence]: (m[e.confidence] ?? 0) + 1 }), {});
console.log(`added by confidence: ${JSON.stringify(byConf)}`);
console.log(`not added: ${skipped.length}\n  ${skipped.join('\n  ')}`);
if (CHECK && changed) { console.log('would change: termbase.json'); process.exit(1); }
