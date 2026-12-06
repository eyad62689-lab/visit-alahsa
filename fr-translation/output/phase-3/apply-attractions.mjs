// Phase 3, attractions: writes the reviewed French text of the 59 attractions into their Markdown files, so
// that each gets its /fr/attractions/<slug>/ page (the page gate is body_fr). Re-runnable: every block it owns
// is rewritten in place (a marker-delimited region at the top, fr pairs inside practical/faq/cta items that are
// removed and re-inserted), so a run on unchanged inputs changes nothing.
//
//   node fr-translation/output/phase-3/apply-attractions.mjs          write
//   node fr-translation/output/phase-3/apply-attractions.mjs --check  exit 1 if any file would change
//
// No argument is a path: the sources are fixed below, relative to this file.
// Sources:
//   phase-3/attr-01…06/fr.rev.json        reviewed text, keys `<file stem>::<template key>` (same keys and order
//                                         as ar.json); normalised by normalizeFr, then the authorised edits
//                                         below; the result is written next to it as final.json (TM input)
//   sample-1/attraction-jabal-al-qarah/final.json  Jabal Al-Qarah, keys without the stem (fm.title and
//                                         fm.summary are phase 2); the authorised edit is written back to it
//   phase-3/card-overrides.json           authorised edits of phase-2 card text (also read by apply-phase-2)
//   phase-3/ui-sections/fr.rev.json       when present: its ui:* keys into the `attractions-ui` region at the end
//                                         of the fr block of ui.ts, and distance:* into the fr entry of
//                                         src/lib/distance.ts; its other keys (index-page code) are listed only
// Template key -> field:
//   fm.area/bestTime/galleryTitle/answer/description/seoTitle/offSeasonDescription -> <field>_fr, and body.* ->
//   body_fr (blocks joined by a blank line, `## ` before a heading), all in the `page` region after the card
//   region; fm.practical.N.label|value -> label_fr/value_fr in item N; fm.faq.N.q|a -> q_fr/a_fr lines in item
//   N; fm.cta.label|note -> cta.label_fr/note_fr. fm.kicker is not applied: no component renders kicker.
// A practical value or label with no Arabic letter has no key and is copied as it is.
// Every written file is re-parsed: its frontmatter must equal the original plus exactly the fr fields set here.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse as parseYaml } from 'yaml';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '..');
const REPO = path.resolve(HERE, '..', '..', '..');
const CHECK = process.argv.includes('--check');
const { normalizeFr } = await import(pathToFileURL(path.join(REPO, 'tools', 'fr-typo.mjs')).href);

const BATCHES = ['attr-01', 'attr-02', 'attr-03', 'attr-04', 'attr-05', 'attr-06'];
const QARAH = 'jabal-al-qarah';
const QARAH_FINAL = path.join(OUT, 'sample-1', `attraction-${QARAH}`, 'final.json');
const AR_LETTER = /[ء-ي]/u;
const NBSP = String.fromCodePoint(0xa0);

// ───────────── authorised text edits (one per entry; `from` must occur exactly once) ─────────────
// Day ranges in visit cards: one form across cards, «du <jour> au <jour>» (the majority form: qasr-ibrahim,
// baiah, ahsa-museum). qaisariyah::fm.answer keeps «samedi–jeudi»: «du samedi au jeudi» takes it to 48 words
// (bound 45), so it is left for the reviewer.
const EDITS = [
  { key: 'abubakr-mosque::fm.description', from: 'Une mosquée patrimoniale', to: 'Une mosquée traditionnelle', why: 'rulings §5 (follows the summary_fr override in card-overrides.json)' },
  { key: 'qaisariyah::fm.practical.0.value', from: 'Samedi–jeudi,', to: 'Du samedi au jeudi,', why: 'day range form in cards' },
  { key: 'palm-village::fm.practical.3.value', from: '(dimanche – mercredi)', to: '(du dimanche au mercredi)', why: 'day range form in cards' },
  { key: 'palm-village::fm.practical.3.value', from: '(jeudi – samedi)', to: '(du jeudi au samedi)', why: 'day range form in cards' },
  { key: `${QARAH}::body.p12`, from: 'ci-dessus', to: 'ci-dessous', why: 'the visit card follows the body on the page' },
];

/** Replace `from` once in `s`, a plain space in `from` also matching U+00A0. */
function editOnce(s, from, to, label) {
  const variants = [...new Set([from, from.replaceAll(' ', NBSP)])];
  for (const v of variants) {
    const n = s.split(v).length - 1;
    if (n === 1) return s.replace(v, () => to);
    if (n > 1) throw new Error(`${label}: «${from}» found ${n}x`);
  }
  throw new Error(`${label}: «${from}» not found`);
}

// ───────────── inputs ─────────────
const V = new Map(); // `<stem>::<key>` -> value
const order = [];
const finals = new Map(); // batch -> object written as final.json
let normalized = 0;
for (const b of BATCHES) {
  const ar = JSON.parse(fs.readFileSync(path.join(HERE, b, 'ar.json'), 'utf8'));
  const rev = JSON.parse(fs.readFileSync(path.join(HERE, b, 'fr.rev.json'), 'utf8'));
  if (Object.keys(ar).join('\n') !== Object.keys(rev).join('\n')) throw new Error(`${b}: fr.rev.json keys differ from ar.json`);
  const fin = {};
  for (const [k, raw] of Object.entries(rev)) {
    if (typeof raw !== 'string' || !raw.trim()) throw new Error(`${b}: ${k} empty or not a string`);
    const v = normalizeFr(raw);
    if (v !== raw) normalized++;
    fin[k] = v;
  }
  finals.set(b, fin);
}
const qarahRaw = JSON.parse(fs.readFileSync(QARAH_FINAL, 'utf8'));
const qarah = {};
for (const [k, raw] of Object.entries(qarahRaw)) qarah[k] = normalizeFr(raw);

// authorised edits, applied to the normalised text
const editLog = [];
for (const e of EDITS) {
  const [stem, key] = e.key.split('::');
  const target = stem === QARAH ? qarah : [...finals.values()].find((f) => e.key in f);
  const k = stem === QARAH ? key : e.key;
  if (!target || !(k in target)) throw new Error(`edit: no key ${e.key}`);
  // fr.rev.json is re-read on every run, so the edit applies to the reviewed text; Qarah's final.json is
  // edited in place, so a second run finds the replacement already there
  if (stem === QARAH && target[k].includes(e.to) && !target[k].includes(e.from)) { editLog.push({ ...e, done: true }); continue; }
  target[k] = normalizeFr(editOnce(target[k], e.from, e.to, e.key));
  editLog.push(e);
}
for (const [b, fin] of finals) for (const [k, v] of Object.entries(fin)) { V.set(k, v); order.push(k); }
for (const [k, v] of Object.entries(qarah)) {
  if (k === 'fm.title' || k === 'fm.summary') continue; // phase 2
  V.set(`${QARAH}::${k}`, v);
  order.push(`${QARAH}::${k}`);
}

const cardOverrides = JSON.parse(fs.readFileSync(path.join(HERE, 'card-overrides.json'), 'utf8'));
const phase2Cards = {};
for (const c of ['cards-a', 'cards-b']) Object.assign(phase2Cards, JSON.parse(fs.readFileSync(path.join(OUT, 'phase-2', c, 'final.json'), 'utf8')));

// ───────────── file helpers (CRLF kept per file) ─────────────
const files = new Map();
const rd = (rel) => {
  if (!files.has(rel)) {
    const raw = fs.readFileSync(path.join(REPO, rel), 'utf8');
    files.set(rel, { raw, crlf: raw.includes('\r\n'), s: raw.replace(/\r\n/g, '\n') });
  }
  return files.get(rel);
};
const q = (s) => JSON.stringify(s);
const count = (s, a) => s.split(a).length - 1;
function region(o, rel, id, body, afterAnchor) {
  const begin = `# @fr-apply:begin ${id}\n`;
  const end = `# @fr-apply:end ${id}\n`;
  const block = begin + body + end;
  const b = count(o.s, begin), e = count(o.s, end);
  if (b === 1 && e === 1) {
    const i = o.s.indexOf(begin), j = o.s.indexOf(end) + end.length;
    if (j < i) throw new Error(`${rel}: region ${id} markers out of order`);
    o.s = o.s.slice(0, i) + block + o.s.slice(j);
  } else if (b === 0 && e === 0) {
    if (count(o.s, afterAnchor) !== 1) throw new Error(`${rel}: region ${id}: anchor found ${count(o.s, afterAnchor)}x`);
    const at = o.s.indexOf(afterAnchor) + afterAnchor.length;
    o.s = o.s.slice(0, at) + block + o.s.slice(at);
  } else throw new Error(`${rel}: region ${id} markers ${b}/${e}`);
}
const splitFm = (s) => {
  if (!s.startsWith('---\n')) throw new Error('no frontmatter');
  const j = s.indexOf('\n---', 4);
  return { fm: s.slice(4, j + 1), rest: s.slice(j + 1) };
};

// ───────────── attractions ─────────────
const PAGE_FIELDS = ['area', 'bestTime', 'galleryTitle', 'answer', 'description', 'seoTitle', 'offSeasonDescription'];
const STR = /"(?:[^"\\\n]|\\.)*"/.source; // a JSON string literal on one line
const FR_PAIR_PRACTICAL = /, (?:label|value)_fr: "(?:[^"\\\n]|\\.)*"/g;
const FR_LINE_FAQ = /^ {4}[qa]_fr: .*\n/gm;
const FR_LINE_CTA = /^ {2}(?:label|note)_fr: .*\n/gm;
const PRACTICAL_TAIL = [', source:', ', source_en:', ', source_zh:', ', source_de:', ', source_ru:', ', sourceUrl:', ', verified:', ', verifiedAt:', ', nextReview:'];

/** Lines of a top-level block `name:` (until the next non-indented line). */
function blockRange(fm, name) {
  const head = `\n${name}:\n`;
  const i = fm.indexOf(head);
  if (i < 0) return null;
  const start = i + head.length;
  let j = start;
  while (j < fm.length) {
    const nl = fm.indexOf('\n', j);
    const line = fm.slice(j, nl < 0 ? fm.length : nl);
    if (line && !line.startsWith(' ')) break;
    j = nl < 0 ? fm.length : nl + 1;
  }
  return [start, j];
}

const stems = [...new Set(order.map((k) => k.split('::')[0]))];
const stats = { files: 0, page: 0, body: 0, practical: 0, practicalCopied: 0, faq: 0, cta: 0, kicker: 0, quotes: [] };
for (const stem of stems) {
  const rel = `src/content/attractions/${stem}.md`;
  if (!fs.existsSync(path.join(REPO, rel))) throw new Error(`no attraction file ${rel}`);
  const o = rd(rel);
  const before = parseYaml(splitFm(o.s).fm);
  const keys = order.filter((k) => k.startsWith(`${stem}::`)).map((k) => k.slice(stem.length + 2));
  const val = (k) => V.get(`${stem}::${k}`);
  const want = { top: {}, practical: {}, faq: {}, cta: {} };
  const blocks = [];
  for (const k of keys) {
    let m;
    if (k === 'fm.kicker') { stats.kicker++; continue; }
    if ((m = /^fm\.(\w+)$/.exec(k)) && PAGE_FIELDS.includes(m[1])) { want.top[`${m[1]}_fr`] = val(k); continue; }
    if ((m = /^fm\.practical\.(\d+)\.(label|value)$/.exec(k))) { (want.practical[m[1]] ??= {})[`${m[2]}_fr`] = val(k); continue; }
    if ((m = /^fm\.faq\.(\d+)\.([qa])$/.exec(k))) { (want.faq[m[1]] ??= {})[`${m[2]}_fr`] = val(k); continue; }
    if ((m = /^fm\.cta\.(label|note)$/.exec(k))) { want.cta[`${m[1]}_fr`] = val(k); continue; }
    if ((m = /^body\.([phl])\d+$/.exec(k))) { blocks.push(m[1] === 'h' ? `## ${val(k)}` : val(k)); continue; }
    throw new Error(`${stem}: unknown key ${k}`);
  }
  if (!blocks.length) throw new Error(`${stem}: no body`);
  for (const b of blocks) if (b.includes('\n')) throw new Error(`${stem}: a body block holds a line break`);
  want.top.body_fr = blocks.join('\n\n');
  stats.body += blocks.length;
  // practical items whose label or value has no Arabic letter: copied as they are
  (before.practical ?? []).forEach((p, i) => {
    const w = want.practical[i];
    if (!w) { if (AR_LETTER.test(`${p.label}${p.value}`)) throw new Error(`${stem}: practical ${i} has no French text`); return; }
    if (!w.label_fr) { if (AR_LETTER.test(p.label)) throw new Error(`${stem}: practical ${i} label untranslated`); w.label_fr = p.label; stats.practicalCopied++; }
    if (!w.value_fr) { if (AR_LETTER.test(p.value)) throw new Error(`${stem}: practical ${i} value untranslated`); w.value_fr = p.value; stats.practicalCopied++; }
  });
  for (const v of [...Object.values(want.top), ...Object.values(want.practical).flatMap(Object.values), ...Object.values(want.faq).flatMap(Object.values), ...Object.values(want.cta)]) {
    if (v.includes('"')) stats.quotes.push(stem);
    if (AR_LETTER.test(v)) throw new Error(`${stem}: Arabic letter in French text: ${v.slice(0, 60)}`);
  }

  // card region: authorised overrides of phase-2 text
  for (const f of ['title', 'summary']) {
    const ov = cardOverrides[`${stem}.${f}`];
    if (!ov) continue;
    const src = phase2Cards[`${stem}.${f}`];
    if (!src) throw new Error(`card override ${stem}.${f}: no phase-2 text`);
    const next = editOnce(src, ov.from, ov.to, `card ${stem}.${f}`);
    const title = f === 'title' ? next : before.title_fr;
    const summary = f === 'summary' ? next : before.summary_fr;
    region(o, rel, 'card', `title_fr: ${q(title)}\nsummary_fr: ${q(summary)}\n`, null);
    want.card = { title_fr: title, summary_fr: summary };
  }

  // page region, right after the card region
  {
    const { fm } = splitFm(o.s);
    const outside = fm.replace(/# @fr-apply:begin page\n[\s\S]*?# @fr-apply:end page\n/, '');
    const owned = ['body_fr', ...PAGE_FIELDS.map((f) => `${f}_fr`)];
    const outsideLines = outside.split('\n');
    for (const f of owned) if (outsideLines.some((l) => l.startsWith(`${f}:`))) throw new Error(`${rel}: ${f} outside the page region`);
    const body = Object.entries(want.top).map(([f, v]) => `${f}: ${q(v)}\n`).join('');
    region(o, rel, 'page', body, '# @fr-apply:end card\n');
    stats.page += Object.keys(want.top).length;
  }

  // practical: label_fr/value_fr inside each one-line item
  if (Object.keys(want.practical).length) {
    const { fm } = splitFm(o.s);
    const r = blockRange(fm, 'practical');
    if (!r) throw new Error(`${rel}: no practical block`);
    const lines = fm.slice(r[0], r[1]).split('\n');
    let n = -1;
    const out = lines.map((line) => {
      if (/^ {2}- /.test(line)) {
        n++;
        if (!/^ {2}- \{.*\}\s*$/.test(line)) throw new Error(`${rel}: practical ${n} is not a one-line map`);
        const w = want.practical[n];
        if (!w) return line;
        const clean = line.replace(FR_PAIR_PRACTICAL, '');
        const cut = PRACTICAL_TAIL.map((t) => clean.indexOf(t)).filter((x) => x >= 0);
        const at = cut.length ? Math.min(...cut) : clean.lastIndexOf(' }');
        stats.practical++;
        return `${clean.slice(0, at)}, label_fr: ${q(w.label_fr)}, value_fr: ${q(w.value_fr)}${clean.slice(at)}`;
      }
      return line;
    });
    o.s = '---\n' + fm.slice(0, r[0]) + out.join('\n') + fm.slice(r[1]) + splitFm(o.s).rest;
  }

  // faq: q_fr/a_fr lines at the end of each item
  if (Object.keys(want.faq).length) {
    const { fm } = splitFm(o.s);
    const r = blockRange(fm, 'faq');
    if (!r) throw new Error(`${rel}: no faq block`);
    const seg = fm.slice(r[0], r[1]).replace(FR_LINE_FAQ, '');
    const parts = seg.split(/(?=^ {2}- q: )/m);
    const prefix = parts[0].startsWith('  - q: ') ? '' : parts.shift();
    if (parts.length !== (before.faq ?? []).length) throw new Error(`${rel}: ${parts.length} faq items found, ${(before.faq ?? []).length} parsed`);
    const out = parts.map((it, i) => {
      const w = want.faq[i];
      if (!w) return it;
      if (!w.q_fr || !w.a_fr) throw new Error(`${rel}: faq ${i} needs q and a`);
      stats.faq++;
      // after the item's last field line; comment lines at the item's end (before the next item) stay after it
      const lines = it.split('\n');
      const last = lines.pop(); // '' after the final newline
      if (last !== '') throw new Error(`${rel}: faq ${i} does not end with a newline`);
      const tail = [];
      while (lines.length > 1 && /^ {0,2}#/.test(lines[lines.length - 1])) tail.unshift(lines.pop());
      return [...lines, `    q_fr: ${q(w.q_fr)}`, `    a_fr: ${q(w.a_fr)}`, ...tail, ''].join('\n');
    });
    o.s = '---\n' + fm.slice(0, r[0]) + prefix + out.join('') + fm.slice(r[1]) + splitFm(o.s).rest;
  }

  // cta: label_fr/note_fr at the end of the block
  if (Object.keys(want.cta).length) {
    const { fm } = splitFm(o.s);
    const r = blockRange(fm, 'cta');
    if (!r) throw new Error(`${rel}: no cta block`);
    const seg = fm.slice(r[0], r[1]).replace(FR_LINE_CTA, '');
    const add = Object.entries(want.cta).map(([f, v]) => `  ${f}: ${q(v)}\n`).join('');
    o.s = '---\n' + fm.slice(0, r[0]) + seg + add + fm.slice(r[1]) + splitFm(o.s).rest;
    stats.cta++;
  }

  // re-parse: original + exactly the fr fields set here
  const after = parseYaml(splitFm(o.s).fm);
  const strip = (x) => {
    const c = structuredClone(x);
    for (const f of Object.keys(want.top)) delete c[f];
    if (want.card) { delete c.title_fr; delete c.summary_fr; }
    for (const p of c.practical ?? []) { delete p.label_fr; delete p.value_fr; }
    for (const f of c.faq ?? []) { delete f.q_fr; delete f.a_fr; }
    if (c.cta) { delete c.cta.label_fr; delete c.cta.note_fr; }
    return JSON.stringify(c);
  };
  if (strip(after) !== strip(before)) throw new Error(`${rel}: frontmatter changed outside the fr fields`);
  for (const [f, v] of Object.entries(want.top)) if (after[f] !== v) throw new Error(`${rel}: ${f} not written`);
  for (const [i, w] of Object.entries(want.practical)) for (const [f, v] of Object.entries(w)) if (after.practical[i][f] !== v) throw new Error(`${rel}: practical ${i} ${f}`);
  for (const [i, w] of Object.entries(want.faq)) for (const [f, v] of Object.entries(w)) if (after.faq[i][f] !== v) throw new Error(`${rel}: faq ${i} ${f}`);
  for (const [f, v] of Object.entries(want.cta)) if (after.cta[f] !== v) throw new Error(`${rel}: cta ${f}`);
  if (want.card) for (const [f, v] of Object.entries(want.card)) if (after[f] !== v) throw new Error(`${rel}: ${f}`);
  if (splitFm(o.s).rest !== splitFm(o.raw.replace(/\r\n/g, '\n')).rest) throw new Error(`${rel}: Markdown body changed`);
  stats.files++;
}

// ───────────── ui keys of the detail page (ui-sections) ─────────────
const UI_REV = path.join(HERE, 'ui-sections', 'fr.rev.json');
let uiNote;
if (fs.existsSync(UI_REV)) {
  const ui = JSON.parse(fs.readFileSync(UI_REV, 'utf8'));
  const o = rd('src/i18n/ui.ts');
  const open = '\n  fr: {\n';
  const close = '  } as Record<string, string>,\n} as const;';
  if (count(o.s, open) !== 1 || count(o.s, close) !== 1) throw new Error('ui.ts: fr block anchors');
  const arBlock = o.s.slice(o.s.indexOf('\n  ar: {'), o.s.indexOf('\n  en: {'));
  const begin = '    // @fr-apply:begin attractions-ui\n';
  const end = '    // @fr-apply:end attractions-ui\n';
  const frStart = o.s.indexOf(open) + open.length;
  const frEnd = o.s.indexOf(close);
  let frBlock = o.s.slice(frStart, frEnd);
  const hadRegion = frBlock.includes(begin);
  if (hadRegion) frBlock = frBlock.slice(0, frBlock.indexOf(begin)) + frBlock.slice(frBlock.indexOf(end) + end.length);
  let body = begin + '    // detail pages of the attractions: written by fr-translation/output/phase-3/apply-attractions.mjs from ui-sections/fr.rev.json\n';
  const other = [];
  let n = 0;
  const dist = {};
  for (const [k, raw] of Object.entries(ui)) {
    if (k === 'distance:under' || k === 'distance:about') { dist[k.slice(9)] = normalizeFr(raw); continue; }
    if (!k.startsWith('ui:')) { other.push(k); continue; }
    const key = k.slice(3);
    if (!arBlock.includes(`'${key}':`)) throw new Error(`ui key not in the ar block: ${key}`);
    if (frBlock.includes(`'${key}':`)) { other.push(`${k} (already in the fr block)`); continue; }
    body += `    '${key}': ${q(normalizeFr(raw))},\n`;
    n++;
  }
  body += end;
  o.s = o.s.slice(0, frStart) + frBlock + body + o.s.slice(frEnd);
  // distance labels (src/lib/distance.ts): the fr entry of DIST_LABELS, replacing its English fallback
  if (dist.under && dist.about) {
    if (!dist.about.includes('{n}')) throw new Error('distance:about without {n}');
    const d = rd('src/lib/distance.ts');
    const fallback = '  // fr: falls back to English until its batch lands\n';
    d.s = d.s.replace(fallback, '');
    const lines = d.s.split('\n');
    const at = lines.findIndex((l) => l.startsWith('  fr: { under: '));
    if (at < 0 || lines.filter((l) => l.startsWith('  fr: { under: ')).length !== 1) throw new Error('distance.ts: fr entry');
    lines[at] = `  fr: { under: ${q(dist.under)}, about: ${q(dist.about)} },`;
    if (!lines[at - 1].startsWith('  // fr:')) lines.splice(at, 0, '  // fr: from fr-translation/output/phase-3/ui-sections (apply-attractions.mjs)');
    d.s = lines.join('\n');
  } else other.push('distance:* (incomplete)');
  uiNote = `ui.ts: ${n} detail-page keys written; distance.ts fr labels: ${dist.under && dist.about ? 'written' : 'not written'}; not applied here: ${other.length ? other.join(', ') : 'none'}`;
} else {
  uiNote = 'ui-sections/fr.rev.json absent: no detail-page ui key written (the fr pages fall back to English for det.*)';
}

// ───────────── final.json (TM input) ─────────────
const outputs = [];
for (const [b, fin] of finals) outputs.push([path.join(HERE, b, 'final.json'), `${JSON.stringify(fin, null, 2)}\n`]);
outputs.push([QARAH_FINAL, `${JSON.stringify(qarah, null, 2)}\n`]);

// ───────────── write ─────────────
let changed = 0;
for (const [rel, o] of files) {
  const next = o.crlf ? o.s.replace(/\n/g, '\r\n') : o.s;
  if (next === o.raw) continue;
  changed++;
  if (CHECK) console.log(`would change: ${rel}`);
  else fs.writeFileSync(path.join(REPO, rel), next);
}
for (const [file, text] of outputs) {
  const cur = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (cur === text) continue;
  changed++;
  if (CHECK) console.log(`would change: ${path.relative(REPO, file)}`);
  else fs.writeFileSync(file, text);
}

console.log(`attractions: ${stats.files} files · ${stats.page} page fields (${stats.body} body blocks) · ${stats.practical} practical items (${stats.practicalCopied} label/value copied, no Arabic) · ${stats.faq} faq items · ${stats.cta} cta · ${stats.kicker} kicker keys not applied`);
console.log(`normalised by normalizeFr: ${normalized} value(s)`);
for (const e of editLog) console.log(`edit ${e.key}: «${e.from}» -> «${e.to}»${e.done ? ' (already in final.json)' : ''} [${e.why}]`);
if (stats.quotes.length) console.log(`values holding an ASCII double quote: ${[...new Set(stats.quotes)].join(', ')}`);
console.log(uiNote);
console.log(`${files.size + outputs.length} files checked, ${changed} ${CHECK ? 'would change' : 'changed'}`);
if (CHECK && changed) process.exit(1);
