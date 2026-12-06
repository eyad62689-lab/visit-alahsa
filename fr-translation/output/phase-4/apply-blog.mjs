// Phase 4, blog: writes the reviewed French text of the blog batches into the site sources.
// Re-runnable: generated files are rewritten whole, and the block written into src/i18n/ui.ts sits in a
// marker-delimited region (`@fr-apply:begin/end blog-ui`), so a run on unchanged inputs changes nothing.
//
//   node fr-translation/output/phase-4/apply-blog.mjs          write
//   node fr-translation/output/phase-4/apply-blog.mjs --check  exit 1 if any file would change
//
// No argument is a path: the sources are fixed below, relative to this file.
//
// Steps:
//   1. Every Arabic value of ar.json is compared with today's source article (a stale batch stops the run).
//   2. fr.rev.json -> scripted edits (EDITS: rulings.md §11 and the inter-article link texts of §9, each with its
//      rule and expected count) -> normalizeFr -> verbatim source titles restored (VERBATIM, rulings.md §3/§8)
//      -> <batch>/final.json, and every scripted change listed in <batch>/edits.json.
//   3. Integrity per key: link targets and <span lang="ar"> passages equal those of the Arabic value (the spans
//      byte for byte), and lintFr has no error.
//   4. src/content/blog/<stem>-fr.md for the 11 batch articles and worth-visiting (output/sample-1, read only):
//      frontmatter on the model of the Arabic file (slug = the English slug), body rebuilt from the keys, internal
//      links turned into French routes (routeOf), the pages with no French version yet into English.
//   5. The blog ui keys of blog-ui into the fr block of src/i18n/ui.ts.
// Wording that is not in a fr.rev.json is limited to the scripted edits below, each quoting its ruling, and the
// link texts of EDITS.link, which are the final French title of the linked article (or its part before « : »).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse as parseYaml } from 'yaml';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..', '..');
const BLOG = path.join(REPO, 'src', 'content', 'blog');
const CHECK = process.argv.includes('--check');
const { normalizeFr, lintFr, loadMarkers } = await import(pathToFileURL(path.join(REPO, 'tools', 'fr-typo.mjs')).href);
const q = (s) => JSON.stringify(s);
const count = (s, a) => s.split(a).length - 1;

const BATCHES = {
  'blog-a': ['24-hours', '48-hours', 'crafts', 'souvenirs'],
  'blog-b': ['jabal-qarah', 'hasawi-lomi', 'hasawi-lomi-history'],
  'blog-c': ['qaisariyah-souq', 'tarafa-ibn-al-abd'],
  'blog-d': ['ahsa-irrigation-project', 'asfar-lake-history'],
};
const SAMPLE = { stem: 'worth-visiting', dir: path.join(HERE, '..', 'sample-1', 'blog-worth-visiting') };

// Titles of non-French sources quoted letter for letter (rulings.md §3, §8): normalizeFr would add French spacing
// or the typographic apostrophe inside them, so they are put back as published.
const VERBATIM = [
  'The Citrus Route Revealed: From Southeast Asia into the Mediterranean',
  "Narrative of a Year's Journey through Central and Eastern Arabia (1862-63)",
  'Arabia: The Cradle of Islam',
];

// Scripted edits on fr.rev.json, before normalizeFr. `n` = occurrences expected in that key (the run stops otherwise).
const EDITS = [
  // rulings.md §11: «بحر الهند» -> `mer des Indes` in batches c and d
  ...[['blog-c', 'tarafa-ibn-al-abd::fm.faq.1.a'], ['blog-c', 'tarafa-ibn-al-abd::body.29.p'], ['blog-d', 'asfar-lake-history::body.24.p']]
    .map(([batch, key]) => ({ batch, key, from: 'mer de l’Inde', to: 'mer des Indes', n: 1, rule: 'rulings.md §11 (mer des Indes)' })),
  // rulings.md §11: «سيل» in Lorimer's citation and what refers back to it -> `torrent` (the source has سيل 3 times)
  { batch: 'blog-d', key: 'asfar-lake-history::fm.faq.0.a', from: 'du cours d’eau Al-Sulaisil', to: 'du torrent Al-Sulaisil', n: 1, rule: 'rulings.md §11 (torrent)' },
  { batch: 'blog-d', key: 'asfar-lake-history::body.09.p', from: 'un cours d’eau semblable', to: 'un torrent semblable', n: 1, rule: 'rulings.md §11 (torrent)' },
  { batch: 'blog-d', key: 'asfar-lake-history::body.09.p', from: 'Ce cours d’eau naît', to: 'Ce torrent naît', n: 1, rule: 'rulings.md §11 (torrent)' },
];
// rulings.md §9: the text of a link to another article is that article's final French title; where the Arabic link
// text is the title before its colon («حرف الأحساء اليدوية»), the French title before « : ».
const LINK_EDITS = [
  { batch: 'blog-c', key: 'qaisariyah-souq::body.29.p', from: 'l’artisanat traditionnel d’Al-Ahsa', target: 'crafts', form: 'core-lower' },
  { batch: 'blog-c', key: 'tarafa-ibn-al-abd::body.47.p', from: 'l’artisanat traditionnel d’Al-Ahsa', target: 'crafts', form: 'core-lower' },
  { batch: 'blog-d', key: 'asfar-lake-history::body.41.li', from: 'Guide de visite du Jabal Al-Qarah', target: 'jabal-qarah', form: 'title' },
];

// Arabic pages with no French page in this phase: the link goes to the English page (rulings.md §1, phase 3 precedent)
const TO_ENGLISH = { '/خريطة/': '/en/map/', '/رحلتي/': '/en/plan/', '/خطط/': '/en/plan-your-trip/' };
// built in this phase (rulings.md §1)
const BUILT_NOW = { '/أكلات/': '/fr/food/' };

// ───────────── sources ─────────────
const readText = (file) => fs.readFileSync(file, 'utf8');
const tryRead = (file) => { try { return readText(file); } catch { return null; } };
const readJson = (file) => JSON.parse(readText(file));
const lf = (s) => s.replace(/\r\n/g, '\n');

function readPost(file) {
  const raw = lf(readText(file));
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`${path.basename(file)}: no frontmatter`);
  return { head: m[1], data: parseYaml(m[1]) ?? {}, body: m[2] };
}

// every article by stem and language; key -> { lang: slug }
const posts = new Map();
const slugsByKey = new Map();
for (const f of fs.readdirSync(BLOG).filter((n) => n.endsWith('.md'))) {
  const m = /^(.+)-([a-z]{2})\.md$/.exec(f);
  if (!m) continue;
  const p = readPost(path.join(BLOG, f));
  posts.set(`${m[1]}:${m[2]}`, p);
  if (p.data.key) slugsByKey.set(p.data.key, { ...slugsByKey.get(p.data.key), [m[2]]: p.data.slug });
}
const arPost = (stem) => { const p = posts.get(`${stem}:ar`); if (!p) throw new Error(`${stem}: no Arabic article`); return p; };
const enSlugOf = (stem) => {
  const s = slugsByKey.get(arPost(stem).data.key)?.en;
  if (!s) throw new Error(`${stem}: no English sibling`);
  return s;
};

// ───────────── Arabic source unchanged since extraction ─────────────
// Each ar.json (and the worth-visiting sample) against today's Arabic article: the frontmatter values one by one,
// and the body rebuilt from the body keys (joiner rule of extract-blog.mjs) against the body normalised as it does.
// (extract-blog.mjs --check cannot serve after this script: it also compares the ui keys and link tables this
// integration changes.)
const isLi = (k) => /\.(?:li|ol)$/.test(k);
const kindOf = (k) => k.slice(k.lastIndexOf('.') + 1);
function stripComments(text) {
  let out = text;
  for (let prev; prev !== out;) { prev = out; out = out.replace(/<!--[\s\S]*?-->/g, ''); }
  return out;
}
const normalBody = (body) => stripComments(body).split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n{3,}/g, '\n\n').trim();
function staleKeys(stem, ar) {
  const { data, body } = arPost(stem);
  const out = [];
  const fmVal = (key) => {
    const [, f, i, sub] = /^fm\.(\w+)(?:\.(\d+))?(?:\.(q|a))?$/.exec(key) ?? [];
    if (!f) return undefined;
    if (i === undefined) return data[f];
    const item = data[f]?.[Number(i)];
    return sub ? item?.[sub] : item;
  };
  for (const [k, v] of Object.entries(ar)) {
    if (k.startsWith('fm.') && String(fmVal(k) ?? '').trim() !== v) out.push(k);
  }
  const keys = Object.keys(ar).filter((k) => k.startsWith('body.'));
  let rebuilt = '';
  keys.forEach((k, i) => { rebuilt += (i ? (isLi(k) && kindOf(keys[i - 1]) === kindOf(k) ? '\n' : '\n\n') : '') + ar[k]; });
  if (rebuilt !== normalBody(body)) out.push('body');
  return out;
}
const STEMS = [...Object.values(BATCHES).flat(), SAMPLE.stem];

// ───────────── link targets ─────────────
const arBlogSlugToStem = new Map(STEMS.map((s) => [arPost(s).data.slug, s]));
const contextTarget = new Map(); // Arabic target -> French route, from the context.json tables
for (const b of Object.keys(BATCHES)) {
  for (const c of Object.values(readJson(path.join(HERE, b, 'context.json')))) {
    for (const l of c.links) if (l.fr_exists) contextTarget.set(l.target, l.fr);
  }
}
const routes = new Map(); // Arabic target -> French route used
function routeOf(target) {
  let r;
  const blog = /^\/مدونة\/([^/]+)\/$/.exec(target);
  if (blog) {
    const stem = arBlogSlugToStem.get(blog[1]);
    if (!stem) throw new Error(`link to an article not in this phase: ${target}`);
    r = `/fr/blog/${enSlugOf(stem)}/`;
  } else r = TO_ENGLISH[target] ?? BUILT_NOW[target] ?? contextTarget.get(target);
  if (!r) throw new Error(`no French route for ${target}`);
  routes.set(target, r);
  return r;
}

// ───────────── batches -> final.json ─────────────
const markers = loadMarkers();
const VALUES = new Map(); // stem -> { key (no stem prefix) -> final value }
const AR = new Map(); // stem -> { key -> Arabic value }
const outputs = []; // [file, text]
const lintErrors = [];
const LINK = /\]\(([^)\s]+)\)/g;
const SPAN = /<span lang="ar" dir="rtl">([\s\S]*?)<\/span>/g;
const AR_SPANS = /<span lang="ar"/g;
const linksIn = (s) => [...s.matchAll(LINK)].map((m) => m[1]);
const spansIn = (s) => [...s.matchAll(SPAN)].map((m) => m[1]);

function restoreVerbatim(value) {
  let v = value;
  for (const t of VERBATIM) {
    const n = normalizeFr(t);
    if (n !== t) v = v.replaceAll(n, t);
  }
  return v;
}

function checkKey(label, fr, ar) {
  const fl = linksIn(fr), al = linksIn(ar ?? '');
  if (ar !== undefined && fl.join('\n') !== al.join('\n')) throw new Error(`${label}: link targets differ from the Arabic value`);
  for (const s of spansIn(fr)) if (!ar?.includes(s)) throw new Error(`${label}: <span lang="ar"> text not found verbatim in the Arabic value`);
  if (count(fr, '<span lang="ar"') !== spansIn(fr).length || (fr.match(AR_SPANS) ?? []).length !== spansIn(fr).length) throw new Error(`${label}: malformed Arabic span`);
  for (const p of lintFr(fr, { markers, verbatim: VERBATIM })) if (p.level === 'error') lintErrors.push(`${label}: ${p.id} ${p.msg}${p.at ? ` «${p.at}»` : ''}`);
}

/** final title of an article (before any link edit is resolved) */
const titleOf = (stem) => VALUES.get(stem)?.['fm.title'] ?? (() => { throw new Error(`title of ${stem} not loaded`); })();

const editLog = new Map(); // batch -> [{ key, from, to, rule }]
let normalized = 0;
const pending = []; // [batch, stem, key, value] after edits, before normalisation of link edits
for (const [batch, stems] of Object.entries(BATCHES)) {
  const ar = readJson(path.join(HERE, batch, 'ar.json'));
  for (const stem of stems) {
    const own = Object.fromEntries(Object.entries(ar).filter(([k]) => k.startsWith(`${stem}::`)).map(([k, v]) => [k.slice(stem.length + 2), v]));
    const stale = staleKeys(stem, own);
    if (stale.length) throw new Error(`${batch}/${stem}: Arabic source changed since extraction: ${stale.join(', ')}`);
  }
  const rev = readJson(path.join(HERE, batch, 'fr.rev.json'));
  const arKeys = Object.keys(ar);
  const extra = Object.keys(rev).filter((k) => !(k in ar));
  const missing = arKeys.filter((k) => !(k in rev));
  if (missing.length) throw new Error(`${batch}: keys missing in fr.rev.json: ${missing.join(', ')}`);
  // the only keys a translator may add: fm.seoTitle / fm.seoDescription (rulings.md §5)
  const bad = extra.filter((k) => !/::fm\.seo(?:Title|Description)$/.test(k));
  if (bad.length) throw new Error(`${batch}: unexpected keys in fr.rev.json: ${bad.join(', ')}`);
  const bodyOrder = (o) => Object.keys(o).filter((k) => k.includes('::body.')).join('\n');
  if (bodyOrder(ar) !== bodyOrder(rev)) throw new Error(`${batch}: body keys of fr.rev.json differ from ar.json in order`);
  for (const [k, raw] of Object.entries(rev)) {
    if (typeof raw !== 'string' || !raw.trim()) throw new Error(`${batch}: ${k} empty or not a string`);
    const [stem, key] = k.split('::');
    if (!stems.includes(stem)) throw new Error(`${batch}: key of another article: ${k}`);
    let v = raw;
    for (const e of EDITS.filter((x) => x.batch === batch && x.key === k)) {
      const n = count(v, e.from);
      if (n !== e.n) throw new Error(`${k}: «${e.from}» found ${n}x, expected ${e.n} (${e.rule})`);
      v = v.replaceAll(e.from, e.to);
      (editLog.get(batch) ?? editLog.set(batch, []).get(batch)).push({ key: k, from: e.from, to: e.to, rule: e.rule });
    }
    pending.push({ batch, stem, key, k, v, raw });
    (AR.get(stem) ?? AR.set(stem, {}).get(stem))[key] = ar[k];
  }
}
const finish = (v) => restoreVerbatim(normalizeFr(v));
for (const p of pending) {
  const vals = VALUES.get(p.stem) ?? VALUES.set(p.stem, {}).get(p.stem);
  vals[p.key] = finish(p.v);
  if (vals[p.key] !== p.v) normalized++;
}
// worth-visiting: output/sample-1 final.json (flat keys), compared with today's Arabic by extract-blog.mjs --check
{
  const fin = readJson(path.join(SAMPLE.dir, 'final.json'));
  const ar = readJson(path.join(SAMPLE.dir, 'ar.json'));
  const stale = staleKeys(SAMPLE.stem, ar);
  if (stale.length) throw new Error(`${SAMPLE.stem}: Arabic source changed since the sample: ${stale.join(', ')}`);
  if (Object.keys(fin).join('\n') !== Object.keys(ar).join('\n')) throw new Error('worth-visiting: final.json keys differ from ar.json');
  VALUES.set(SAMPLE.stem, Object.fromEntries(Object.entries(fin).map(([k, v]) => { const f = finish(v); if (f !== v) normalized++; return [k, f]; })));
  AR.set(SAMPLE.stem, ar);
}
// link texts (rulings.md §9), from the final titles just computed
for (const e of LINK_EDITS) {
  const title = titleOf(e.target);
  const core = title.split(/ :\s/)[0];
  const text = e.form === 'title' ? title : core.charAt(0).toLowerCase() + core.slice(1);
  const p = pending.find((x) => x.k === e.key);
  if (!p) throw new Error(`${e.key}: not in ${e.batch}`);
  const from = `[${e.from}](`;
  const n = count(p.v, from);
  if (n !== 1) throw new Error(`${e.key}: link «${e.from}» found ${n}x`);
  p.v = p.v.replace(from, () => `[${text}](`);
  VALUES.get(p.stem)[p.key] = finish(p.v);
  (editLog.get(e.batch) ?? editLog.set(e.batch, []).get(e.batch)).push({ key: e.key, from: e.from, to: text, rule: `rulings.md §9 (link text = ${e.form === 'title' ? 'title' : 'title before « : »'} of ${e.target})` });
}
// integrity and final.json per batch
for (const [batch, stems] of Object.entries(BATCHES)) {
  const final = {};
  for (const p of pending.filter((x) => x.batch === batch)) {
    const v = VALUES.get(p.stem)[p.key];
    checkKey(p.k, v, AR.get(p.stem)[p.key]);
    final[p.k] = v;
  }
  if (Object.keys(final).length === 0 || !stems.every((s) => VALUES.has(s))) throw new Error(`${batch}: empty`);
  outputs.push([path.join(HERE, batch, 'final.json'), `${JSON.stringify(final, null, 2)}\n`]);
  outputs.push([path.join(HERE, batch, 'edits.json'), `${JSON.stringify({ generator: 'apply-blog.mjs', edits: editLog.get(batch) ?? [], verbatim: VERBATIM.filter((t) => Object.values(final).some((v) => v.includes(t))) }, null, 2)}\n`]);
}
for (const [k, v] of Object.entries(VALUES.get(SAMPLE.stem))) checkKey(`${SAMPLE.stem}::${k}`, v, AR.get(SAMPLE.stem)[k]);

// ───────────── blog ui ─────────────
const uiRev = readJson(path.join(HERE, 'blog-ui', 'fr.rev.json'));
const uiAr = readJson(path.join(HERE, 'blog-ui', 'ar.json'));
if (Object.keys(uiRev).join('\n') !== Object.keys(uiAr).join('\n')) throw new Error('blog-ui: fr.rev.json keys differ from ar.json');
const uiFinal = Object.fromEntries(Object.entries(uiRev).map(([k, v]) => [k, normalizeFr(v)]));
for (const [k, v] of Object.entries(uiFinal)) checkKey(k, v, undefined);
outputs.push([path.join(HERE, 'blog-ui', 'final.json'), `${JSON.stringify(uiFinal, null, 2)}\n`]);
outputs.push([path.join(HERE, 'blog-ui', 'edits.json'), `${JSON.stringify({ generator: 'apply-blog.mjs', edits: [], verbatim: [] }, null, 2)}\n`]);

if (lintErrors.length) throw new Error(`lintFr errors:\n  ${lintErrors.join('\n  ')}`);

// ───────────── articles ─────────────
function bodyOf(vals) {
  const keys = Object.keys(vals).filter((k) => k.startsWith('body.'));
  let s = '';
  keys.forEach((k, i) => {
    if (i) s += isLi(k) && kindOf(keys[i - 1]) === kindOf(k) ? '\n' : '\n\n';
    s += vals[k];
  });
  return s.replace(LINK, (m, href) => (href.startsWith('/') ? `](${routeOf(href)})` : m));
}
const interLinks = [];
function frontmatter(stem, vals) {
  const ar = arPost(stem);
  const L = [];
  const fm = (k) => vals[`fm.${k}`];
  const list = (prefix) => Object.keys(vals).filter((k) => k.startsWith(`fm.${prefix}.`) && /^\d+$/.test(k.slice(prefix.length + 4))).map((k) => vals[k]);
  for (const line of ar.head.split('\n')) {
    const m = /^([A-Za-z]+):/.exec(line);
    if (!m) continue; // list items and faq lines are written below with their key
    const f = m[1];
    if (f === 'title') { L.push(`title: ${q(fm('title'))}`); if (fm('seoTitle')) L.push(`seoTitle: ${q(fm('seoTitle'))}`); }
    else if (f === 'seoTitle') { if (!fm('seoTitle')) throw new Error(`${stem}: the Arabic has a seoTitle, the French not`); }
    else if (f === 'description') { L.push(`description: ${q(fm('description'))}`); if (fm('seoDescription')) L.push(`seoDescription: ${q(fm('seoDescription'))}`); }
    else if (f === 'seoDescription') { if (!fm('seoDescription')) throw new Error(`${stem}: the Arabic has a seoDescription, the French not`); }
    else if (f === 'lang') L.push('lang: fr');
    else if (f === 'slug') L.push(`slug: ${q(enSlugOf(stem))}`);
    else if (f === 'topic') L.push(`topic: ${q(fm('topic'))}`);
    else if (f === 'tags') L.push(`tags: [${list('tags').map(q).join(', ')}]`);
    else if (f === 'faq') {
      L.push('faq:');
      for (let i = 0; vals[`fm.faq.${i}.q`] !== undefined; i++) L.push(`  - q: ${q(vals[`fm.faq.${i}.q`])}`, `    a: ${q(vals[`fm.faq.${i}.a`])}`);
    } else if (['key', 'pubDate', 'updatedDate', 'heroImage'].includes(f)) L.push(line);
    else throw new Error(`${stem}: frontmatter field ${f} not handled`);
  }
  return L.join('\n');
}
const titles = new Map(STEMS.map((s) => [s, VALUES.get(s)['fm.title']]));
for (const stem of STEMS) {
  const vals = VALUES.get(stem);
  const body = bodyOf(vals);
  // inter-article links: text and target, for the report
  for (const [k, v] of Object.entries(vals)) {
    for (const m of v.matchAll(/\[([^\]]+)\]\((\/مدونة\/[^)]+)\)/g)) {
      const target = arBlogSlugToStem.get(/^\/مدونة\/([^/]+)\/$/.exec(m[2])[1]);
      const t = titles.get(target);
      const core = t.split(/ :\s| \?\s/)[0];
      const rel = m[1] === t ? 'title' : m[1].toLowerCase() === core.toLowerCase() ? 'title before « : »/« ? »' : 'descriptive';
      interLinks.push({ from: stem, key: k, text: m[1], target, title: t, rel });
    }
  }
  const eol = (tryRead(path.join(BLOG, `${stem}-ar.md`)) ?? '').includes('\r\n') ? '\r\n' : '\n';
  const text = `---\n${frontmatter(stem, vals)}\n---\n\n${body}\n`;
  outputs.push([path.join(BLOG, `${stem}-fr.md`), eol === '\n' ? text : text.replace(/\n/g, eol)]);
}

// ───────────── src/i18n/ui.ts: the blog keys in the fr block ─────────────
{
  const rel = path.join(REPO, 'src', 'i18n', 'ui.ts');
  const raw = readText(rel);
  const crlf = raw.includes('\r\n');
  let s = lf(raw);
  const start = s.indexOf('\n  fr: {\n');
  if (start < 0 || s.indexOf('\n  fr: {\n', start + 1) >= 0) throw new Error('ui.ts: fr block not found once');
  const close = s.indexOf('\n  } as Record<string, string>,\n', start);
  const nextBlock = s.slice(start + 1).search(/\n {2}[a-z]{2}: \{\n/);
  if (close < 0 || (nextBlock >= 0 && start + 1 + nextBlock < close)) throw new Error('ui.ts: end of the fr block not found');
  const frBlock = s.slice(start, close + 1);
  const begin = '    // @fr-apply:begin blog-ui\n', end = '    // @fr-apply:end blog-ui\n';
  const lines = Object.entries(uiFinal).map(([k, v]) => {
    const key = k.slice('ui::'.length);
    const outside = frBlock.replace(/ {4}\/\/ @fr-apply:begin blog-ui\n[\s\S]*? {4}\/\/ @fr-apply:end blog-ui\n/, '');
    if (outside.includes(`\n    '${key}':`)) throw new Error(`ui.ts: fr.${key} already set outside the blog-ui region`);
    return `    '${key}': ${q(v)},\n`;
  }).join('');
  const region = begin + lines + end;
  const b = count(frBlock, begin), e = count(frBlock, end);
  if (b === 1 && e === 1) {
    const i = s.indexOf(begin, start), j = s.indexOf(end, start) + end.length;
    s = s.slice(0, i) + region + s.slice(j);
  } else if (b === 0 && e === 0) {
    s = s.slice(0, close + 1) + region + s.slice(close + 1);
  } else throw new Error(`ui.ts: blog-ui markers ${b}/${e}`);
  outputs.push([rel, crlf ? s.replace(/\n/g, '\r\n') : s]);
}

// ───────────── write ─────────────
let changed = 0;
for (const [file, text] of outputs) {
  if (tryRead(file) === text) continue;
  changed++;
  if (CHECK) { console.log(`would change: ${path.relative(REPO, file)}`); continue; }
  fs.writeFileSync(file, text);
}
const fmt = (o) => `${o.from}: ${o.key} [${o.text}] -> ${o.target} (${o.rel})`;
console.log(`${STEMS.length} articles · ${[...editLog.values()].flat().length} scripted edits · ${normalized} value(s) changed by normalizeFr · ${VERBATIM.length} verbatim titles`);
console.log(`routes: ${[...routes].map(([a, r]) => `${a} -> ${r}`).join(' · ')}`);
console.log(`inter-article links (${interLinks.length}):\n  ${interLinks.map(fmt).join('\n  ')}`);
console.log(`${changed} file(s) ${CHECK ? 'would change' : 'written'}`);
if (CHECK && changed) process.exit(1);
