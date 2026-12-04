// practical-rows (de): regenerates every deliverable of this batch from the live repo.
// Run from the worktree root:  node de-translation/output/seo-geo-de-2026-12/practical-rows/_gen.mjs
// Writes only into this folder. Ends with self-checks and an in-memory C83 run (tools/check-hours-prose.mjs).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';

const ROOT = process.cwd();
const OUT = join(ROOT, 'de-translation/output/seo-geo-de-2026-12/practical-rows');
const DATE = '2026-12-02';
const BATCH = 'practical-rows';

// ── 1. Enumerate (same logic as enumerate.mjs) ─────────────────────────────
const EXCLUDE = new Set();
for (const b of ['drift-a', 'drift-b']) {
  const p = JSON.parse(readFileSync(join(ROOT, 'ru-translation/output/seo-geo-ru-2026-12', b, 'pack.json'), 'utf8'));
  for (const it of p.items || []) if (it.file?.startsWith('src/content/attractions/')) EXCLUDE.add(it.file.slice(24, -3));
}
const dir = join(ROOT, 'src/content/attractions');
const rows = []; // every practical row without label_de/value_de, outside the eight excluded pages
const fileText = {};
const fmOf = {};
for (const f of readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
  const slug = f.slice(0, -3);
  const txt = readFileSync(join(dir, f), 'utf8');
  fileText[slug] = txt;
  const fm = parse(txt.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  fmOf[slug] = fm;
  (fm.practical || []).forEach((r, i) => {
    if (r.label_de && r.value_de) return;
    if (EXCLUDE.has(slug)) return;
    rows.push({ slug, index: i, row: r });
  });
}

// ── 2. Decisions ───────────────────────────────────────────────────────────
// notApplied: the „Fees: Free entry“ row where the German card already shows the same fact
// (drift-b rule, sibling batch of this round: hubaish, salwa-beach).
const DUP_FEE = {
  'abubakr-mosque': 'Eintritt: „Für das Gebet genutzte Moschee – kein Eintrittsgeld“',
  dibs: 'Eintritt: „Für das Gebet genutzte Moschee – kein Eintrittsgeld“',
  'jabri-mosque': 'Eintritt: „Für das Gebet genutzte Moschee – kein Eintrittsgeld“',
  umzurainiq: 'Eintritt: „Für das Gebet genutzte Moschee – kein Eintrittsgeld“',
  arbaa: 'Öffnungszeiten und Eintritt: „Frei zugängliches Gelände – kein Eintrittsgeld“',
  kanzan: 'Öffnungszeiten und Eintritt: „Frei zugängliches Gelände – kein Eintrittsgeld“',
  shaban: 'Öffnungszeiten und Eintritt: „Frei zugängliches Gelände – kein Eintrittsgeld“',
  thulaim: 'Öffnungszeiten und Eintritt: „Frei zugängliches Gelände – kein Eintrittsgeld“',
  tuwaither: 'Öffnungszeiten und Eintritt: „Frei zugängliches Gelände – kein Eintrittsgeld“',
};

// Stage 1 (translator): label/value per row key `${slug}#${index}`.
const L = { Hours: 'Öffnungszeiten', Fees: 'Eintritt', 'Current status': 'Aktueller Status', 'Cultural visits': 'Kulturelle Besuche' };
const S1 = {
  'abdulrazaq-museum#0': 'Abends 16:30–21:30 Uhr, nach vorheriger Vereinbarung',
  'ahsa-house-museum#0': 'Täglich 16:00–22:00 Uhr',
  'ahsa-museum#0': 'Sonntag–Donnerstag 8:00–14:30 Uhr (freitags und samstags geschlossen)',
  'ameeriah#0': 'Vorübergehend geschlossen',
  'bubakr-ribat#1': 'Nach vorheriger Absprache mit den Betreibern',
  'dhafar-museum#0': 'Abends, nach vorheriger Buchung und Absprache',
  'dhafar-museum#1': '15 SAR',
  'duqat-algharash#0': 'Täglich 8:00–12:00 und 15:00–19:30 Uhr',
  'kanzan-park#0': 'Täglich 16:00–24:00 Uhr',
  'khalifa-museum#0': 'Täglich 16:00–21:30 Uhr',
  'khuzam#0': 'Derzeit wegen Restaurierungs- und Kulturerbe-Entwicklungsarbeiten geschlossen',
  'king-abdullah-park#0': 'Täglich 16:00–24:00 Uhr (Springbrunnenshows nach Sonnenuntergang)',
  'lemon-farm#0': 'Täglich in den Anbauzeiten, 16:00–21:30 Uhr',
  'muhairis#0': 'Garten und Gehweg täglich 16:00–23:30 Uhr',
  'mushaqar#0': 'Täglich 16:00–23:30 Uhr',
  'najim-museum#0': 'Abends, nach vorheriger Absprache',
  'najim-museum#1': '15 SAR',
  'najm-park#0': 'Täglich 16:00–23:30 Uhr',
  'national-park#0': 'Täglich 6:00–18:00 Uhr',
  'qubba-mosque#1': 'Geöffnet zu den Öffnungszeiten von Qasr Ibrahim',
  'sawsan-gardens#0': 'Täglich 15:30–22:30 Uhr',
  'strawberry-farm#0': 'Winter- und Frühlingssaison, 15:30–21:30 Uhr',
  'tahimiyah-e#1': 'Bei Tageslicht für Besucher geöffnet',
  'tahimiyah-s#1': 'Bei Tageslicht für Besucher geöffnet',
  'taraf-zoo#0': 'Täglich 15:30–22:30 Uhr',
  'uqair-castle#0': 'Nur von außen zu besichtigen',
  'uqair-castle#1': 'Kein Zugang ins Innere',
  'zaki-alsalem-farm#0': 'Donnerstag, Freitag und Samstag 15:30–22:00 Uhr',
};
const BY_EN = { 'Free entry': 'Kostenlos', 'Open 24 hours': '24 Stunden geöffnet' };

// Stages 2–5: changes applied in order, each with its reason.
const CHANGES = [
  // stage 2 — editor
  [2, 'abdulrazaq-museum#0', 'value', 'Abends 16:30–21:30 Uhr, nach vorheriger Absprache', '„Absprache“ is the word the other two evening-only private museums use (dhafar, najim); one fact, one wording across the card family. ar «بالاتصال المسبق» = by contacting in advance; „Absprache“ implies the contact.'],
  [2, 'king-abdullah-park#0', 'value', 'Täglich 16:00–24:00 Uhr (Wasserspiele nach Sonnenuntergang)', '„-shows“ is an anglicism (Denglisch rule); „Wasserspiele“ is the established German word for fountain displays (Duden: Wasserspiel).'],
  [2, 'khuzam#0', 'value', 'Derzeit wegen Restaurierung und Aufwertung als Kulturerbestätte geschlossen', 'The S1 compound chain is hard to parse; ar «التطوير التراثي» = developing it as a heritage site, which „Aufwertung als Kulturerbestätte“ says plainly. No fact added.'],
  [2, 'lemon-farm#0', 'value', 'In den Anbauzeiten täglich 16:00–21:30 Uhr', 'Word order of a German time statement (condition first, then „täglich“ + range); no comma needed.'],
  [2, 'qubba-mosque#1', 'value', 'Zu denselben Zeiten geöffnet wie Qasr Ibrahim', 'Avoid repeating the row label word „Öffnungszeiten“ in its own value.'],
  [2, 'strawberry-farm#0', 'value', 'In der Winter- und Frühlingssaison 15:30–21:30 Uhr', 'A bare noun phrase plus comma reads like a heading; with „In der“ it is a time statement (page summary: „In der Saison“).'],
  [2, 'tahimiyah-e#1', 'value', 'Tagsüber für Besucher zugänglich', 'An open historic site has no doors to „open“; „zugänglich“ is the published wording for open sites („Frei zugängliches Gelände“). ar «متاح للزيارة طوال ساعات النهار» = available to visit throughout the daytime hours.'],
  [2, 'tahimiyah-s#1', 'value', 'Tagsüber für Besucher zugänglich', 'As tahimiyah-e (identical source row).'],
  [2, 'uqair-castle#1', 'value', 'Kein Zutritt ins Innere', '„Zutritt“ = being allowed to enter (people); „Zugang“ is also the physical access way. ar «لا دخول إلى الداخل».'],
  // stage 3 — localizer
  [3, 'muhairis#0', 'value', 'Park und Spazierweg täglich 16:00–23:30 Uhr', '„Gehweg“ is a pavement along a street in D-A-CH. The termbase binds «ممرات للمشي» (walking space) to „Spazierweg“ (koot-park), and the page body calls the garden „ein grüner Park“; ar «الحديقة والممشى».'],
  [3, 'bubakr-ribat#1', 'value', 'Nach vorheriger Absprache mit den Verantwortlichen', '„Betreiber“ suggests a commercial operator; the ribat is an active endowment run by the family (body_de „betreut von der Familie“). ar «القائمين» = those in charge.'],
  [3, 'dhafar-museum#1', 'value', '15 Saudi-Riyal (SAR)', 'termbase _meta.style_rules.waehrung: first mention on the page is „15 Saudi-Riyal (SAR)“; dist-base /de/attractions/dhafar-museum/ has 0 „SAR“/„Riyal“.'],
  [3, 'najim-museum#1', 'value', '15 Saudi-Riyal (SAR)', 'As dhafar-museum; dist-base /de/attractions/najim-museum/ has 0 „SAR“/„Riyal“.'],
  // stage 4 — benchmarker + fact fence
  [4, 'uqair-castle#0', 'value', 'Von außen zu besichtigen', 'Fact fence: „Nur“ is not in the row (ar «متاح للزيارة الخارجية», en „Open for exterior visits“). The restriction is the next row’s own fact („Kein Zutritt ins Innere“); this row must not carry it. Removed.'],
];

// ── 3. Build stage outputs ────────────────────────────────────────────────
const keyOf = (r) => `${r.slug}#${r.index}`;
const idBase = (r) => `${r.slug}.practical.${r.index}`;
const todo = [], notApplied = [], notRendered = [];
for (const r of rows) {
  if (r.row.verified !== true) { notRendered.push(r); continue; }
  if (r.row.value_en === 'Free entry' && DUP_FEE[r.slug]) { notApplied.push(r); continue; }
  todo.push(r);
}
const stage = { 1: {} };
for (const r of todo) {
  const lab = L[r.row.label_en];
  const val = S1[keyOf(r)] ?? BY_EN[r.row.value_en];
  if (!lab || !val) throw new Error(`no stage-1 text for ${keyOf(r)} (${r.row.label_en} | ${r.row.value_en})`);
  stage[1][`${idBase(r)}.label_de`] = lab;
  stage[1][`${idBase(r)}.value_de`] = val;
}
const stageChanges = { 1: [] };
for (let s = 2; s <= 5; s++) {
  stage[s] = { ...stage[s - 1] };
  stageChanges[s] = [];
  for (const [st, key, field, after, why] of CHANGES) {
    if (st !== s) continue;
    const [slug, idx] = key.split('#');
    const id = `${slug}.practical.${idx}.${field}_de`;
    if (!(id in stage[s])) throw new Error(`change for unknown id ${id}`);
    stageChanges[s].push({ id, before: stage[s][id], after, why });
    stage[s][id] = after;
  }
}
const final = stage[5];
const STAGE_NAMES = { 1: '01-translator', 2: '02-editor', 3: '03-localizer', 4: '04-benchmarker', 5: '05-proofreader' };
for (let s = 1; s <= 5; s++) {
  writeFileSync(join(OUT, `de-0${s}.json`), JSON.stringify({ batch: BATCH, stage: STAGE_NAMES[s], date: DATE, values: stage[s], _changes: stageChanges[s] }, null, 2) + '\n');
}
writeFileSync(join(OUT, 'de-final.json'), JSON.stringify(final, null, 2) + '\n');

// ── 4. pack.json with mechanical anchors ──────────────────────────────────
const esc = (s) => JSON.stringify(s); // YAML double-quoted == JSON string for these values
const items = [];
for (const r of todo) {
  const lines = fileText[r.slug].split(/\r?\n/);
  const want = `label: ${esc(r.row.label)}, value: ${esc(r.row.value)}, label_en: ${esc(r.row.label_en)}, value_en: ${esc(r.row.value_en)}, `;
  const hits = lines.map((l, i) => [l, i]).filter(([l]) => l.includes(want));
  if (hits.length !== 1) throw new Error(`${keyOf(r)}: anchor found ${hits.length}×`);
  const lineNo = hits[0][1] + 1;
  const anchor = `value_en: ${esc(r.row.value_en)}, `;
  if (hits[0][0].split(anchor).length !== 2) throw new Error(`${keyOf(r)}: value_en anchor not unique in its line`);
  const base = idBase(r);
  const isHours = /المواعيد|ساعات/.test(r.row.label);
  const notice = !fmOf[r.slug].openSite && (isHours || /الرسوم|الدخول/.test(r.row.label));
  const common = {
    file: `src/content/attractions/${r.slug}.md`,
    row: { index: r.index, line: lineNo, label: r.row.label, value: r.row.value, label_en: r.row.label_en, value_en: r.row.value_en },
    position: `practical row ${r.index} (line ${lineNo}; the one line holding \`label: ${esc(r.row.label)}\` and \`${anchor.trim()}\`): insert \`label_de: "…", value_de: "…", \` immediately after \`${anchor}\``,
    status: 'new',
  };
  items.push({ id: `${base}.label_de`, ...common, key: `practical[${r.index}].label_de`, renders: `Besuchsinformationen <dt> (DetailView.astro practicalItems)${notice ? '; this row makes the card show det.hoursNotice on /de/, as on /en/ (not openSite)' : fmOf[r.slug].openSite ? '; openSite: true → no det.hoursNotice (C12/C13 unaffected)' : ''}`, en: r.row.label_en, ar: r.row.label, constraints: 'termbase „practical labels“ (Öffnungszeiten · Eintritt) / existing de labels; ≤ 22 chars per word' });
  items.push({ id: `${base}.value_de`, ...common, key: `practical[${r.index}].value_de`, position: `${common.position} — same insertion, after label_de`, renders: 'Besuchsinformationen <dd>', en: r.row.value_en, ar: r.row.value, constraints: isHours ? 'C83: same clock times and days as ar; 24-h clock, range without spaces, „Uhr“ once' : 'no number or fact beyond the row' });
}
const pack = {
  batch: BATCH, lang: 'de', round: 'seo-geo-de-2026-12', date: DATE,
  scope: 'practical rows in src/content/attractions/*.md lacking label_de/value_de, minus the eight drift-a/drift-b pages',
  excludedPages: [...EXCLUDE].sort(),
  counts: {
    rowsFound: rows.length, rowsVerified: rows.filter((r) => r.row.verified === true).length,
    rowsTranslated: todo.length, rowsSkippedByPrecedent: notApplied.length, rowsNotRendered: notRendered.length,
    strings: items.length, pagesAffected: new Set(todo.map((r) => r.slug)).size, pagesWithMissingRows: new Set(rows.map((r) => r.slug)).size,
  },
  items,
  notApplied: notApplied.map((r) => ({
    file: `src/content/attractions/${r.slug}.md`, row: { index: r.index, label: r.row.label, value: r.row.value, value_en: r.row.value_en },
    decision: `not translated — the German card already shows the same fact (${DUP_FEE[r.slug]}); a second „Eintritt“ row would repeat it. Rule and precedent: drift-b (this round) hubaish/salwa-beach; ru and zh carry no row here either.`,
    readyString: { label_de: 'Eintritt', value_de: 'Kostenlos' },
  })),
  notRendered: notRendered.map((r) => ({ file: `src/content/attractions/${r.slug}.md`, row: { index: r.index, label: r.row.label, value: r.row.value, value_en: r.row.value_en }, reason: 'verified: false — DetailView never renders it in any language; nothing to translate' })),
};
writeFileSync(join(OUT, 'pack.json'), JSON.stringify(pack, null, 2) + '\n');

// ── 5. TM / termbase additions ────────────────────────────────────────────
const pairs = new Map();
for (const r of todo) {
  for (const f of ['label', 'value']) {
    const en = r.row[`${f}_en`];
    const de = final[`${idBase(r)}.${f}_de`];
    const k = `${en}\u0000${de}`;
    if (!pairs.has(k)) pairs.set(k, { en, de, page: r.slug, field: `practical.${f}`, date: DATE, note: `${BATCH} (de)` });
  }
}
const tm = JSON.parse(readFileSync(join(ROOT, 'de-translation/memory/tm.json'), 'utf8'));
const inTm = new Set(tm.pairs.map((p) => `${p.en}\u0000${p.de}`));
writeFileSync(join(OUT, 'tm-additions.json'), JSON.stringify({ pairs: [...pairs.entries()].filter(([k]) => !inTm.has(k)).map(([, v]) => v) }, null, 2) + '\n');
writeFileSync(join(OUT, 'termbase-additions.json'), JSON.stringify({ terms: [{
  en: 'fountain shows (عروض النافورة) — king-abdullah-park practical hours row',
  de: 'die Wasserspiele (Pl.)',
  artikel: 'die (Pl.); Sg. das Wasserspiel',
  source: 'Duden, Lemma „Wasserspiel“ (meist Plural: Springbrunnenanlage mit wechselnden Fontänen). ar «عروض النافورة من بعد المغرب», en „fountain shows after sunset“.',
  note: 'Gattungswort, kein Eigenname. Nicht „Fontänenshow“/„Springbrunnenshow“ (Denglisch-Regel). Gemessen: 0 Vorkommen von Wasserspiel*, Fontäne*, Springbrunnen* in der Termbase vor diesem Eintrag.',
  status: 'derived', added: DATE, batch: `${BATCH} (seo-geo-de-2026-12)`,
}] }, null, 2) + '\n');

// ── 6. Self-checks ────────────────────────────────────────────────────────
const fails = [];
for (const [id, t] of Object.entries(final)) {
  if (/—/.test(t)) fails.push(`${id}: U+2014`);
  if (/\b(du|dich|dein\w*)\b/i.test(t)) fails.push(`${id}: du-form`);
  if (/[٠-٩۰-۹]/.test(t)) fails.push(`${id}: Arabic-Indic digit`);
  if (/[*_\[\]]/.test(t)) fails.push(`${id}: markdown`);
  if (/\d\s+[–-]\s*\d|\d\s*[–-]\s+\d/.test(t)) fails.push(`${id}: spaced range`);
  if ((t.match(/Uhr/g) ?? []).length > 1) fails.push(`${id}: „Uhr“ twice`);
  for (const w of t.split(/[\s–\-(),·]+/u)) if ([...w].length > 22) fails.push(`${id}: word > 22 chars «${w}»`);
  if (/\b(Spot|Location|Must-see|Hotspot|Guide|Show)\w*/i.test(t)) fails.push(`${id}: Denglisch`);
  if (/ss/.test(t) && /(Strasse|gross|schliess)/i.test(t)) fails.push(`${id}: ss for ß`);
}
for (const id of Object.keys(final)) if (id.endsWith('.label_de') && !['Öffnungszeiten', 'Eintritt', 'Aktueller Status', 'Kulturelle Besuche'].includes(final[id])) fails.push(`${id}: label outside the existing family`);

// In-memory C83: merge the final values into the parsed files, compare problems before/after.
const { checkHoursProse, collectAttractionFiles } = await import(pathToFileURL(join(ROOT, 'tools/check-hours-prose.mjs')).href);
const before = checkHoursProse(collectAttractionFiles(ROOT));
const files = collectAttractionFiles(ROOT);
for (const f of files) for (const r of todo.filter((x) => x.slug === f.slug)) {
  f.data.practical[r.index].label_de = final[`${idBase(r)}.label_de`];
  f.data.practical[r.index].value_de = final[`${idBase(r)}.value_de`];
}
const after = checkHoursProse(files);
const newProblems = after.problems.filter((p) => !before.problems.includes(p));
// Break test: one wrong German time must be caught.
const broken = collectAttractionFiles(ROOT);
const bf = broken.find((f) => f.slug === 'national-park');
bf.data.practical[0].label_de = 'Öffnungszeiten'; bf.data.practical[0].value_de = 'Täglich 6:00–19:00 Uhr';
const breakCaught = checkHoursProse(broken).problems.some((p) => p.startsWith('national-park') && p.includes(' de '));

console.log(JSON.stringify({ counts: pack.counts, selfCheckFails: fails, c83: { before: before.problems.length, after: after.problems.length, newProblems, rowLangsBefore: before.stats.rowLangs, rowLangsAfter: after.stats.rowLangs }, breakCaught }, null, 2));
if (fails.length || newProblems.length || !breakCaught) process.exitCode = 1;
