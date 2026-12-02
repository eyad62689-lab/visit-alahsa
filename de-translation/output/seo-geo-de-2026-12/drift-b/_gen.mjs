// drift-b (de) — regenerates pack.json, de-01..05.json, de-final.json, tm-additions.json,
// termbase-additions.json from the repo files. Writes only into this folder.
// Run from the worktree root: node de-translation/output/seo-geo-de-2026-12/drift-b/_gen.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'de-translation', 'output', 'seo-geo-de-2026-12', 'drift-b');
const A = (s) => path.join(ROOT, 'src', 'content', 'attractions', `${s}.md`);
const read = (s) => fs.readFileSync(A(s), 'utf8');

// frontmatter scalar "key: "...""  (single-line JSON string)
function fm(src, key) {
  const m = src.match(new RegExp(`^${key}: (".*")[ \\t]*\\r?$`, 'm'));
  return m ? JSON.parse(m[1]) : undefined;
}
// arabic body (markdown after the closing ---)
function arBody(src) {
  const i = src.indexOf('\n---', 4);
  return src.slice(src.indexOf('\n', i + 1) + 1).trim();
}
// practical row by Arabic label (n-th occurrence), returns the raw line
function practicalLine(src, arLabel, n = 0) {
  const lines = src.split(/\r?\n/).filter((l) => /^\s+- \{ label: /.test(l) && l.includes(`label: "${arLabel}"`));
  return lines[n];
}
const pick = (line, key) => {
  const m = line.match(new RegExp(`(?:^|[ {,])${key}: (".*?(?<!\\\\)")`));
  return m ? JSON.parse(m[1]) : undefined;
};

const dar = read('dar-alturath');
const uqb = read('uqair-beach');
const hub = read('hubaish');
const sal = read('salwa-beach');

// ---------- existing German (kept) ----------
const darBodyDeOld = fm(dar, 'body_de');
const uqbBodyDeOld = fm(uqb, 'body_de');

// ---------- English / Arabic sources ----------
const darBodyEn = fm(dar, 'body_en');
const uqbBodyEn = fm(uqb, 'body_en');
const darHours = practicalLine(dar, 'المواعيد');
const darFees = practicalLine(dar, 'الرسوم');
const salHours = practicalLine(sal, 'المواعيد');
const salFees = practicalLine(sal, 'الرسوم');
const hubFees = practicalLine(hub, 'الرسوم');

// ---------- stage texts ----------
const H2 = '## Weitere Kulturerbe-Museen in Al-Ahsa';
const P = {
  s1: 'Al-Ahsa hat weitere Museen zum Kulturerbe. Das Al-Ahsa-Hausmuseum in Hofuf ist ein altes Wohnhaus Al-Ahsas mit Empfangsräumen, Küche und Brautzimmer. Das Al-Khalifa-Kulturerbe-Museum nördlich von Al-Mubarraz ist ein traditioneller Souk nach dem Vorbild des Qaisariyah-Souks. Das Al-Ahsa-Museum in Hofuf ist das offizielle staatliche Museum der Oase; es zeigt die Geschichte und die Altertümer der Region.',
  s2: 'Dar Al-Turath ist nicht das einzige Museum zum Kulturerbe in Al-Ahsa. Das Al-Ahsa-Hausmuseum in Hofuf ist ein altes Wohnhaus der Oase mit Empfangsräumen, Küche und Brautzimmer. Das Al-Khalifa-Kulturerbe-Museum nördlich von Al-Mubarraz ist wie ein traditioneller Souk nach dem Vorbild des Qaisariyah-Souks gebaut. Das Al-Ahsa-Museum in Hofuf ist das offizielle staatliche Museum der Oase und zeigt Geschichte und Altertümer der Region.',
};
const darBody = (p) => `${darBodyDeOld}\n\n${H2}\n\n${p}`;

const UQB_OLD_S1 = 'An der Küste des Arabischen Golfs erstreckt sich der historische Al-Uqair-Strand mit ruhigem, flachem Wasser, weißem Sand und Dünen – eines der ältesten Sommerziele am Arabischen Golf.';
const UQB_S1 = {
  s1: 'An der Küste des Arabischen Golfs erstreckt sich der historische Al-Uqair-Strand mit ruhigem, flachem Wasser, weißem Sand und Dünen – eines der ältesten Sommerziele an dieser Küste.',
  s2: 'Am Arabischen Golf erstreckt sich der historische Al-Uqair-Strand mit ruhigem, flachem Wasser, weißem Sand und Dünen – eines der ältesten Sommerziele an dieser Küste.',
};
if (!uqbBodyDeOld.startsWith(UQB_OLD_S1)) throw new Error('uqair-beach body_de: first sentence not found — re-check before applying');
const uqbBody = (s) => uqbBodyDeOld.replace(UQB_OLD_S1, s);

const V = {
  s1: {
    'dar.body_de': darBody(P.s1),
    'uqb.body_de': uqbBody(UQB_S1.s1),
    'dar.practical.hours.label_de': 'Öffnungszeiten',
    'dar.practical.hours.value_de': 'Täglich 16:00–22:30 Uhr',
    'dar.practical.fees.label_de': 'Eintritt',
    'dar.practical.fees.value_de': '20 Saudi-Riyal (SAR) pro Person',
    'sal.practical.hours.label_de': 'Öffnungszeiten',
    'sal.practical.hours.value_de': 'Rund um die Uhr geöffnet (24 Stunden)',
  },
};
V.s2 = { ...V.s1, 'dar.body_de': darBody(P.s2), 'uqb.body_de': uqbBody(UQB_S1.s2), 'sal.practical.hours.value_de': '24 Stunden geöffnet' };
V.s3 = { ...V.s2 };
V.s4 = { ...V.s3 };
V.s5 = { ...V.s4 };

// ---------- pack ----------
const items = [
  {
    id: 'dar.body_de', file: 'src/content/attractions/dar-alturath.md', key: 'body_de',
    position: 'frontmatter line `body_de:` (single-line JSON string). Replace the whole value. Paragraph 1 is the published 91/100 text, byte-identical; append "\\n\\n## …\\n\\n<paragraph>".',
    renders: 'body: paragraph 1 unchanged (kept) + new H2 (DetailView.astro bodyBlocks: a paragraph starting with "## " renders as h2) + new paragraph',
    status: 'changed (append only)',
    en: darBodyEn, ar: arBody(dar), de_old: darBodyDeOld,
    constraints: 'raw text (no markdown links/emphasis; only the "## " heading marker the renderer supports); JSON-escape \\n; no U+2014; names from termbase',
  },
  {
    id: 'uqb.body_de', file: 'src/content/attractions/uqair-beach.md', key: 'body_de',
    position: 'frontmatter line `body_de:`. Replace sentence 1 only (exact old sentence in `replace_old`); sentences 2–4 unchanged.',
    replace_old: UQB_OLD_S1,
    renders: 'body paragraph',
    status: 'changed (sentence 1)',
    en: uqbBodyEn, ar: arBody(uqb), de_old: uqbBodyDeOld,
    constraints: 'C76: every "Golf" carries "Arabisch-" (QUALIFIED de: /[Aa]rabische[nmrs]?\\s+$/ within 14 chars before)',
  },
  {
    id: 'dar.practical.hours.label_de', file: 'src/content/attractions/dar-alturath.md', key: 'practical[label="المواعيد"].label_de',
    position: 'practical row 1 (label "المواعيد"): insert `label_de: "…", value_de: "…", ` right after `value_en: "Daily 4:00–10:30 pm", `',
    renders: 'Besuchsinformationen <dt>; with fees row also triggers det.hoursNotice on /de/ (not openSite) — same as en',
    status: 'new', en: pick(darHours, 'label_en'), ar: pick(darHours, 'label'), constraints: 'termbase "practical labels": Öffnungszeiten',
  },
  {
    id: 'dar.practical.hours.value_de', file: 'src/content/attractions/dar-alturath.md', key: 'practical[label="المواعيد"].value_de',
    position: 'same row, after label_de', renders: 'Besuchsinformationen <dd>', status: 'new',
    en: pick(darHours, 'value_en'), ar: pick(darHours, 'value'), constraints: '_meta.style_rules datum: 10:00–17:00 Uhr; range without spaces; "Uhr" once',
  },
  {
    id: 'dar.practical.fees.label_de', file: 'src/content/attractions/dar-alturath.md', key: 'practical[label="الرسوم"].label_de',
    position: 'practical row 2 (label "الرسوم"): insert `label_de: "…", value_de: "…", ` right after `value_en: "SAR 20 per person", `',
    renders: 'Besuchsinformationen <dt>', status: 'new', en: pick(darFees, 'label_en'), ar: pick(darFees, 'label'), constraints: 'termbase "practical labels": Eintritt',
  },
  {
    id: 'dar.practical.fees.value_de', file: 'src/content/attractions/dar-alturath.md', key: 'practical[label="الرسوم"].value_de',
    position: 'same row, after label_de', renders: 'Besuchsinformationen <dd>', status: 'new',
    en: pick(darFees, 'value_en'), ar: pick(darFees, 'value'), constraints: 'termbase waehrung: first mention on the page "20 Saudi-Riyal (SAR)" (no other SAR on /de/attractions/dar-alturath/)',
  },
  {
    id: 'sal.practical.hours.label_de', file: 'src/content/attractions/salwa-beach.md', key: 'practical[label="المواعيد"].label_de',
    position: 'practical row 2 (label "المواعيد", value "مفتوح على مدار الساعة (24 ساعة)"): insert `label_de: "…", value_de: "…", ` right after `value_en: "Open 24 hours", `',
    renders: 'Besuchsinformationen <dt>; openSite: true → no det.hoursNotice (C12/C13 unaffected)', status: 'new',
    en: pick(salHours, 'label_en'), ar: pick(salHours, 'label'), constraints: 'termbase: Öffnungszeiten',
  },
  {
    id: 'sal.practical.hours.value_de', file: 'src/content/attractions/salwa-beach.md', key: 'practical[label="المواعيد"].value_de',
    position: 'same row, after label_de', renders: 'Besuchsinformationen <dd>', status: 'new',
    en: pick(salHours, 'value_en'), ar: pick(salHours, 'value'), constraints: 'Latin digits',
  },
];

// existing German strings on the four pages, kept unchanged (byte-identical)
const keptFields = {
  'dar-alturath': ['title_de', 'kicker_de', 'summary_de', 'area_de', 'body_de (paragraph 1, inside dar.body_de)'],
  'uqair-beach': ['title_de', 'kicker_de', 'summary_de', 'area_de', 'bestTime_de', 'body_de (sentences 2–4, inside uqb.body_de)', 'practical[عربات الكرفان].label_de/value_de/source_de', 'faq[0..3].q_de/a_de (4 of 4 — en has 4)'],
  hubaish: ['title_de', 'kicker_de', 'summary_de', 'area_de', 'body_de (whole; already matches current body_en incl. "in die Region am Arabischen Golf")', 'practical[الدخول].label_de/value_de/source_de', 'practical[الزيارة].label_de/value_de/source_de'],
  'salwa-beach': ['title_de', 'kicker_de', 'summary_de', 'area_de', 'body_de (whole; already matches current body_en, both Gulf mentions qualified)', 'practical[المواعيد والدخول].label_de/value_de/source_de'],
};
const kept = [];
for (const [slug, fields] of Object.entries(keptFields)) {
  const src = read(slug);
  for (const f of fields) {
    const key = f.split(' ')[0];
    const v = /^[a-zA-Z_]+_de$/.test(key) ? fm(src, key) : undefined;
    kept.push({ file: `src/content/attractions/${slug}.md`, field: f, status: 'kept unchanged', ...(v !== undefined && !f.includes('(') ? { de: v } : {}) });
  }
}

const notApplied = [
  { file: 'src/content/attractions/hubaish.md', key: 'practical[label="الرسوم"] (value_en "Free entry")', decision: 'not translated — same fact as the de row already shown (Eintritt: „Für das Gebet genutzte Moschee – kein Eintrittsgeld“); its German label would be „Eintritt“ a second time. Precedent: ru/zh rows on this page and the same row on abubakr-mosque, dibs, jabri-mosque, umzurainiq carry no de/ru. Ready string if the manager decides otherwise: label_de "Eintritt", value_de "Kostenlos" (TM: craftsmen-souq, qaisariyah, qasr-ibrahim).' },
  { file: 'src/content/attractions/salwa-beach.md', key: 'practical[label="الرسوم"] (value_en "Free entry")', decision: 'not translated — same fact as row 1 („Frei zugängliches Gelände – kein Eintrittsgeld“). Precedent as above (ru/zh skip it). Ready string: label_de "Eintritt", value_de "Kostenlos".' },
];

const pack = { batch: 'drift-b', lang: 'de', round: 'seo-geo-de-2026-12', date: '2026-12-02', scope: ['dar-alturath', 'uqair-beach', 'hubaish', 'salwa-beach'], items, kept, notApplied,
  lockRecord: ['dar-alturath', 'uqair-beach', 'hubaish', 'salwa-beach'].map((s) => `node tools/translation/lock.mjs record ${s} de`) };

const W = (f, o) => fs.writeFileSync(path.join(OUT, f), JSON.stringify(o, null, 2) + '\n', 'utf8');
W('pack.json', pack);

const changes = (a, b) => Object.keys(b).filter((k) => a[k] !== b[k]).map((k) => ({ id: k, before: a[k], after: b[k] }));
const meta = (stage, prev, cur, reason) => ({ _stage: stage, _date: '2026-12-02', _run_by: 'batch executor itself, strictly in order, re-reading each prompt file (notes.md §0)', _changes_reason: reason, _changes: prev ? changes(prev, cur) : [], ...cur });
W('de-01.json', meta('01-translator', null, V.s1, 'First draft from body_en/practical en; names from termbase; TM reuse: „mit Empfangsräumen, Küche und Brautzimmer“ (ahsa-house-museum summary_de), „nach dem Vorbild des Qaisariyah-Souks“ (khalifa-museum summary_de), „das offizielle staatliche Museum der Oase“ (ahsa-museum body_de).'));
W('de-02.json', meta('02-editor', V.s1, V.s2, 'Editor: tautological opener after the H2 („Al-Ahsa hat weitere Museen…“ under „Weitere Kulturerbe-Museen in Al-Ahsa“) → „Dar Al-Turath ist nicht das einzige Museum zum Kulturerbe in Al-Ahsa“ (restates en, no new fact; ru precedent); „Wohnhaus Al-Ahsas“ directly after „Al-Ahsa-Hausmuseum“ → „Wohnhaus der Oase“; „ist ein traditioneller Souk“ → „ist wie ein traditioneller Souk … gebaut“ (a museum is not a souk; TM khalifa summary_de „gebaut wie ein traditioneller Souk“); semicolon + „es zeigt die … und die …“ → „und zeigt Geschichte und Altertümer der Region“. uqair-beach: „An der Küste … an dieser Küste“ in one sentence → „Am Arabischen Golf … an dieser Küste“. Salwa: „Rund um die Uhr geöffnet (24 Stunden)“ redundant → „24 Stunden geöffnet“.'));
W('de-03.json', meta('03-localizer', V.s2, V.s3, 'Localizer: no change. No new term needing a gloss (Souk, Madschlis not used — „Empfangsräume“ from the museum\'s own published summary_de); hours/fees are planning data already in the source; nothing added.'));
W('de-04.json', meta('04-benchmarker', V.s3, V.s4, 'Benchmarker + fact fence: no change. Every name checked against termbase (see notes §3). Fence: nothing introduced by stage 3; nothing removed. Prompt 04 still says „die Golfregion / der Golf — never Arabischer Golf“: superseded by owner ruling O-GULF 2026-10-27 (SKILL.md, C76) — not applied.'));
W('de-05.json', meta('05-proofreader', V.s4, V.s5, 'Proofreader: 10-item checklist all PASS (notes §4); no change.'));
W('de-final.json', V.s5);

// TM additions
const tm = { pairs: [
  { en: 'Other heritage museums in Al-Ahsa', de: 'Weitere Kulturerbe-Museen in Al-Ahsa', page: 'dar-alturath', field: 'body (H2)', date: '2026-12-02', note: 'drift-b (de)' },
  { en: 'Al-Ahsa has more heritage museums.', de: 'Dar Al-Turath ist nicht das einzige Museum zum Kulturerbe in Al-Ahsa.', page: 'dar-alturath', field: 'body', date: '2026-12-02', note: 'drift-b (de)' },
  { en: 'Al-Ahsa House Museum in Hofuf is an old Hasawi house with its majlis rooms, kitchen and bridal chamber.', de: 'Das Al-Ahsa-Hausmuseum in Hofuf ist ein altes Wohnhaus der Oase mit Empfangsräumen, Küche und Brautzimmer.', page: 'dar-alturath', field: 'body', date: '2026-12-02', note: 'drift-b (de)' },
  { en: 'Al-Khalifa Heritage Museum north of Al-Mubarraz is a folk souq echoing the Qaisariyah.', de: 'Das Al-Khalifa-Kulturerbe-Museum nördlich von Al-Mubarraz ist wie ein traditioneller Souk nach dem Vorbild des Qaisariyah-Souks gebaut.', page: 'dar-alturath', field: 'body', date: '2026-12-02', note: 'drift-b (de)' },
  { en: "Al-Ahsa Museum in Hofuf is the oasis's official government museum, presenting the region's history and antiquities.", de: 'Das Al-Ahsa-Museum in Hofuf ist das offizielle staatliche Museum der Oase und zeigt Geschichte und Altertümer der Region.', page: 'dar-alturath', field: 'body', date: '2026-12-02', note: 'drift-b (de)' },
  { en: 'Along the Arabian Gulf coast stretches the historic Al-Uqair Beach, with its calm shallow waters, white sand and dunes — one of the oldest summer destinations on this coast', de: UQB_S1.s2, page: 'uqair-beach', field: 'body', date: '2026-12-02', note: 'drift-b (de); replaces the 2026-10-27 sentence ending „am Arabischen Golf“' },
  { en: 'Daily 4:00–10:30 pm', de: 'Täglich 16:00–22:30 Uhr', page: 'dar-alturath', field: 'practical.hours', date: '2026-12-02', note: 'drift-b (de)' },
  { en: 'SAR 20 per person', de: '20 Saudi-Riyal (SAR) pro Person', page: 'dar-alturath', field: 'practical.fees', date: '2026-12-02', note: 'drift-b (de); first SAR mention on the page' },
  { en: 'Open 24 hours', de: '24 Stunden geöffnet', page: 'salwa-beach', field: 'practical.hours', date: '2026-12-02', note: 'drift-b (de)' },
] };
W('tm-additions.json', tm);
W('termbase-additions.json', { terms: [], _note: 'No additions: every name used is already in termbase.json (das Al-Ahsa-Hausmuseum, das Al-Khalifa-Kulturerbe-Museum, das Al-Ahsa-Museum, der Qaisariyah-Souk, Al-Mubarraz, Hofuf, Dar Al-Turath, Al-Uqair, der Arabische Golf, der Saudi-Riyal (SAR)).' });

// self-checks on the final strings
const fin = V.s5;
const problems = [];
for (const [k, v] of Object.entries(fin)) {
  if (/—/.test(v)) problems.push(`${k}: U+2014`);
  if (/\bdu\b|\bdein/i.test(v)) problems.push(`${k}: du`);
  if (/\[[^\]]*\]\(|\*\*/.test(v)) problems.push(`${k}: markdown`);
  if (/[٠-٩]/.test(v)) problems.push(`${k}: arabic digits`);
  for (const m of v.matchAll(/Golf/g)) if (!/[Aa]rabische[nmrs]?\s+$/.test(v.slice(Math.max(0, m.index - 14), m.index))) problems.push(`${k}: bare Golf`);
  for (const w of v.split(/[\s–\-(),.;:„“]+/)) if (w.length > 22) problems.push(`${k}: long segment ${w}`);
}
if (!fin['dar.body_de'].startsWith(darBodyDeOld + '\n\n## ')) problems.push('dar paragraph 1 not byte-identical');
console.log(problems.length ? problems.join('\n') : 'self-checks: OK');
console.log('dar.body_de chars', darBodyDeOld.length, '→', fin['dar.body_de'].length, '| en', darBodyEn.length);
console.log('uqb.body_de chars', uqbBodyDeOld.length, '→', fin['uqb.body_de'].length, '| en', uqbBodyEn.length);
