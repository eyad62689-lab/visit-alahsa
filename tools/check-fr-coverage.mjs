// تغطية الفرنسية وتقادمها — الفحص القابل لإعادة التشغيل لمسار الترجمة الفرنسية (fr-translation/PLAN.md §الصيانة).
//
// يكشف على المصدر (لا على dist):
//   MISSING  كل وحدة عربية بلا مقابل فرنسي: مفتاح واجهة، حقل معلم/منشأة/إقامة، مقال، ملف بيانات، صفحة.
//   STALE    كل وحدة فرنسية تغيّر أصلها العربي بعد ترجمتها (بصمة العربية في fr-translation/memory/source-lock.json).
//   ORPHAN   مفتاح واجهة فرنسي لا أصل عربياً له.
//
// التشغيل:
//   node tools/check-fr-coverage.mjs            تقرير + خروج 1 عند أي MISSING أو STALE
//   node tools/check-fr-coverage.mjs --report   تقرير فقط (خروج 0) — أثناء المراحل
//   node tools/check-fr-coverage.mjs --json     المخرج JSON (للأدوات)
//   node tools/check-fr-coverage.mjs record <بادئة-وحدة>   يثبّت بصمة العربية للوحدات المترجمة المطابقة للبادئة
//       (مثل: record ui:  ·  record attractions/jabal-al-qarah  ·  record blog/  ·  record all)
//
// الاستثناءات المقصودة (ما يبقى ar/en بقرار) في fr-translation/coverage.json مع سبب كل منها.
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOCK_FILE = path.join(ROOT, 'fr-translation', 'memory', 'source-lock.json');
const CONF_FILE = path.join(ROOT, 'fr-translation', 'coverage.json');

const sha = (s) => createHash('sha256').update(String(s).replace(/\r\n/g, '\n').trim()).digest('hex').slice(0, 16);
const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8');
const hasArabic = (s) => /[؀-ۿ]/u.test(s);

// فكّ تهريب قيمة نصية JS (\n، \'، \\، \uXXXX …) كي تطابق القيمة المحلَّلة قيمة الوحدة الفعلية
const JS_ESC = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', 0: '\0' };
const unescapeJs = (s) => s.replace(/\\(u\{[\da-fA-F]+\}|u[\da-fA-F]{4}|x[\da-fA-F]{2}|[\s\S])/g, (_, e) => {
  if (e.length > 1 && e[0] === 'u') return String.fromCodePoint(parseInt(e[1] === '{' ? e.slice(2, -1) : e.slice(1), 16));
  if (e.length === 3 && e[0] === 'x') return String.fromCharCode(parseInt(e.slice(1), 16));
  return JS_ESC[e] ?? e;
});

/** كتل اللغات في ui.ts: { ar: {key: value}, fr: {...} } — بتحليل نصي (الملف TS، CRLF).
 *  المدخل يبدأ أول السطر أو بعد فاصلة: بعض الأسطر تحمل مفتاحين ('cat.x.t': …, 'cat.x.d': …). */
export function uiBlocks(src) {
  const out = {};
  const starts = [...src.matchAll(/\r?\n {2}([a-z]{2}): \{/g)];
  for (let i = 0; i < starts.length; i++) {
    const from = starts[i].index + starts[i][0].length;
    const to = i + 1 < starts.length ? starts[i + 1].index : src.length;
    const body = src.slice(from, to);
    const map = {};
    for (const m of body.matchAll(/(?:^|,)[ \t]*'([^'\r\n]+)':\s*('(?:[^'\\\r\n]|\\.)*'|"(?:[^"\\\r\n]|\\.)*"|`(?:[^`\\]|\\.)*`)/gm)) {
      map[m[1]] = unescapeJs(m[2].slice(1, -1));
    }
    out[starts[i][1]] = map;
  }
  return out;
}

// حضور الفرنسية في وحدة بيانات/واجهة: سطر يطابق frPattern وليس تراجعاً مؤقتاً إلى الإنجليزية.
// التراجع: السطر أو الذي قبله يحمل وسم «falls back to English»، أو القيمة معرّف إنجليزي (fr: EVENTS_EN)،
// أو فرع يعيد 'en'، أو مسار تحت /en/.
const FALLBACK_LINE = /falls back to English|\b[A-Z][A-Z\d_]*_EN\b|\?\s*['"]en['"]|['"]\/en\//;

// Patterns accepted in coverage.json (frPattern / arPattern): [exact JSON text, literal regex].
// No pattern is compiled at run time: one absent from this table is an error. A module with a new
// pattern adds its literal here; the source check below fails on a literal that drifts from its text.
const PATTERNS = new Map([
  ['TEXT_FR\\b', /TEXT_FR\b/u],
  ['LEGAL_SECTIONS_FR\\b', /LEGAL_SECTIONS_FR\b/u],
  ['FRUIT_GROUPS_FR\\b', /FRUIT_GROUPS_FR\b/u],
  ['DISH_GROUPS_FR\\b', /DISH_GROUPS_FR\b/u],
  ['(?:\\bfr:\\s*(?:[{[]|[\'"`](?!\\/))|_FR\\b)', /(?:\bfr:\s*(?:[{[]|['"`](?!\/))|_FR\b)/u],
  ['// @fr\\b', /\/\/ @fr\b/u],
]);
for (const [text, re] of PATTERNS) {
  if (re.source !== text.replace(/(?<!\\)\//g, '\\/')) throw new Error(`check-fr-coverage: PATTERNS literal differs from its text: ${text}`);
}
function knownPattern(pattern) {
  const re = PATTERNS.get(pattern);
  if (!re) throw new Error(`check-fr-coverage: unknown pattern in coverage.json (add its literal to PATTERNS): ${pattern}`);
  return re;
}

export function frPresentIn(src, pattern) {
  const re = knownPattern(pattern);
  const lines = src.split(/\r?\n/);
  return lines.some((l, i) => re.test(l) && !FALLBACK_LINE.test(l) && !(i > 0 && FALLBACK_LINE.test(lines[i - 1])));
}

function frontmatter(rel) {
  const raw = read(rel);
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) return { data: {}, body: '' };
  return { data: parseYaml(m[1]) ?? {}, body: m[2] };
}

/** وحدات مجموعة محتوى: لكل حقل له نظير `_en` يُطلب `_fr`؛ والمتن العربي (جسم md) يقابله body_fr. */
function collectionUnits(dir, units) {
  const abs = path.join(ROOT, 'src/content', dir);
  for (const f of readdirSync(abs).filter((n) => n.endsWith('.md')).sort()) {
    const rel = `src/content/${dir}/${f}`;
    const { data, body } = frontmatter(rel);
    const id = `${dir}/${f.replace(/\.md$/, '')}`;
    const visit = (obj, prefix) => {
      for (const [k, v] of Object.entries(obj)) {
        if (!k.endsWith('_en')) continue;
        const base = k.slice(0, -3);
        if (base === 'slug' || typeof v !== 'string') continue;
        // not visitor text: practical source names are internal data (never rendered), kicker is rendered by no
        // component (an fr counterpart would be dead text)
        if ((prefix.startsWith('practical.') && base === 'source') || (prefix === '' && base === 'kicker')) continue;
        // المصدر العربي: الحقل الأساس (title) أو جسم الملف لحقل body
        const ar = base === 'body' ? body : obj[base];
        if (typeof ar !== 'string' || !ar.trim()) continue;
        units.push({ id: `${id}#${prefix}${base}`, ar, fr: obj[`${base}_fr`], kind: dir });
      }
    };
    visit(data, '');
    for (const listKey of ['practical', 'faq']) {
      (Array.isArray(data[listKey]) ? data[listKey] : []).forEach((item, i) => {
        if (item && typeof item === 'object') visit(item, `${listKey}.${i}.`);
      });
    }
    if (data.cta && typeof data.cta === 'object') visit(data.cta, 'cta.');
  }
}

function walk(dirAbs, base = '') {
  const out = [];
  for (const n of readdirSync(dirAbs)) {
    const p = path.join(dirAbs, n);
    if (statSync(p).isDirectory()) out.push(...walk(p, `${base}${n}/`));
    else out.push(`${base}${n}`);
  }
  return out;
}

export function collect() {
  const conf = existsSync(CONF_FILE) ? JSON.parse(readFileSync(CONF_FILE, 'utf8')) : { exclude: [], modules: [] };
  const units = [];

  // 1) مفاتيح الواجهة
  const ui = uiBlocks(read('src/i18n/ui.ts'));
  const ar = ui.ar ?? {}, fr = ui.fr ?? {};
  for (const [k, v] of Object.entries(ar)) units.push({ id: `ui:${k}`, ar: v, fr: fr[k], kind: 'ui' });
  const orphans = Object.keys(fr).filter((k) => !(k in ar)).map((k) => `ui:${k}`);

  // 2) المجموعات
  for (const dir of ['attractions', 'dining', 'stay']) collectionUnits(dir, units);

  // 3) المدونة: كل مقال عربي غير مسودة يقابله ملف -fr
  const blogDir = path.join(ROOT, 'src/content/blog');
  for (const f of readdirSync(blogDir).filter((n) => n.endsWith('-ar.md')).sort()) {
    const { data } = frontmatter(`src/content/blog/${f}`);
    if (data.draft === true) continue;
    const stem = f.replace(/-ar\.md$/, '');
    const frFile = path.join(blogDir, `${stem}-fr.md`);
    units.push({ id: `blog/${stem}`, ar: read(`src/content/blog/${f}`), fr: existsSync(frFile) ? 'x' : undefined, kind: 'blog' });
  }

  // 4) وحدات البيانات والواجهات المضمّنة — من البيان (coverage.json → modules)
  //    { id, source, arPattern?, frFile? , frPattern? }: الفرنسية حاضرة إن وُجد frFile أو طابق frPattern ملف المصدر.
  for (const mod of conf.modules ?? []) {
    if (!existsSync(path.join(ROOT, mod.source))) { units.push({ id: `module:${mod.id}`, ar: '', fr: undefined, kind: 'module', note: `المصدر مفقود: ${mod.source}` }); continue; }
    const src = read(mod.source);
    let arText;
    if (mod.arPattern) { const m = knownPattern(mod.arPattern).exec(src); arText = m ? m[0] : src; }
    else arText = src.split(/\r?\n/).filter(hasArabic).join('\n'); // الأسطر العربية وحدها: تعديل لغة أخرى لا يُقادِم الفرنسية
    let present = false;
    if (mod.frFile) present = existsSync(path.join(ROOT, mod.frFile));
    if (mod.frPattern) present = frPresentIn(mod.frIn ? read(mod.frIn) : src, mod.frPattern);
    units.push({ id: `module:${mod.id}`, ar: arText, fr: present ? 'x' : undefined, kind: 'module' });
  }

  // 5) الصفحات: كل ملف تحت src/pages/en له نظير تحت src/pages/fr.
  //    صفحة المعلم الفرنسية تُبنى بشرط body_fr (attractionPagesBy('body_fr'))، فوحدتها لكل معلم على حدة:
  //    حاضرة متى حمل المعلم body_fr، لا متى وُجد ملف المسار.
  const enPages = walk(path.join(ROOT, 'src/pages/en'));
  const frRoot = path.join(ROOT, 'src/pages/fr');
  const ATTRACTION_ROUTE = 'attractions/[slug].astro';
  for (const p of enPages.sort()) {
    if (p === ATTRACTION_ROUTE) {
      const routed = existsSync(path.join(frRoot, p));
      const dir = path.join(ROOT, 'src/content/attractions');
      for (const f of readdirSync(dir).filter((n) => n.endsWith('.md')).sort()) {
        const { data } = frontmatter(`src/content/attractions/${f}`);
        const gate = routed && typeof data.body_fr === 'string' && data.body_fr.trim() !== '';
        units.push({ id: `page:attractions/${data.slug_en ?? f.replace(/\.md$/, '')}/`, ar: '', fr: gate ? 'x' : undefined, kind: 'page', noStale: true });
      }
      continue;
    }
    units.push({ id: `page:${p}`, ar: '', fr: existsSync(path.join(frRoot, p)) ? 'x' : undefined, kind: 'page', noStale: true });
  }

  // an exclude id holds at most one `*`: the part before it is a prefix and the part after it a suffix
  // ("ui:guides.*" or "dining/*#name"); no regular expression is built from the configuration
  const excluded = (id) => (conf.exclude ?? []).find((e) => {
    if (id === e.id) return true;
    const star = e.id.indexOf('*');
    if (star < 0 || e.id.indexOf('*', star + 1) >= 0) return false;
    const pre = e.id.slice(0, star), post = e.id.slice(star + 1);
    return id.length >= pre.length + post.length && id.startsWith(pre) && id.endsWith(post);
  });
  return { units: units.filter((u) => !excluded(u.id)), skipped: units.filter((u) => excluded(u.id)).length, orphans, conf };
}

export function evaluate({ units, orphans }, lock) {
  const missing = [], stale = [], unlocked = [];
  let done = 0;
  for (const u of units) {
    const has = typeof u.fr === 'string' && u.fr.trim() !== '';
    if (!has) { missing.push(u); continue; }
    done++;
    if (u.noStale) continue;
    const rec = lock[u.id];
    if (!rec) unlocked.push(u);
    else if (rec.arSha !== sha(u.ar)) stale.push(u);
  }
  return { missing, stale, unlocked, done, total: units.length, orphans };
}

function byKind(list) {
  const m = {};
  for (const u of list) m[u.kind] = (m[u.kind] ?? 0) + 1;
  return Object.entries(m).map(([k, n]) => `${k} ${n}`).join(' · ') || '0';
}

function main() {
  const args = process.argv.slice(2);
  let lock = {};
  try { lock = JSON.parse(readFileSync(LOCK_FILE, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  const col = collect();

  if (args[0] === 'record') {
    const prefix = args[1] ?? '';
    if (!/^[\w:./#-]{2,80}$/.test(prefix)) { console.error('record يلزمه بادئة وحدة (أو all)'); process.exit(2); }
    const today = new Date().toISOString().slice(0, 10);
    let n = 0;
    for (const u of col.units) {
      if (u.noStale || !(typeof u.fr === 'string' && u.fr.trim())) continue;
      if (prefix !== 'all' && !u.id.startsWith(prefix)) continue;
      lock[u.id] = { arSha: sha(u.ar), at: lock[u.id]?.arSha === sha(u.ar) ? lock[u.id].at : today };
      n++;
    }
    const sorted = Object.fromEntries(Object.keys(lock).sort((a, b) => a.localeCompare(b)).map((k) => [k, lock[k]]));
    writeFileSync(LOCK_FILE, `${JSON.stringify(sorted, null, 1)}\n`);
    console.log(`source-lock: ثُبّتت ${n} وحدة (${prefix})`);
    return;
  }

  const r = evaluate(col, lock);
  if (args.includes('--json')) {
    console.log(JSON.stringify({ total: r.total, done: r.done, missing: r.missing.map((u) => u.id), stale: r.stale.map((u) => u.id), unlocked: r.unlocked.map((u) => u.id), orphans: r.orphans }, null, 1));
  } else {
    const pct = r.total ? Math.round((r.done / r.total) * 1000) / 10 : 0;
    console.log(`تغطية الفرنسية: ${r.done}/${r.total} وحدة (${pct}%) · مستثناة بقرار: ${col.skipped}`);
    console.log(`MISSING ${r.missing.length} — ${byKind(r.missing)}`);
    console.log(`STALE   ${r.stale.length} — ${byKind(r.stale)}`);
    console.log(`UNLOCKED ${r.unlocked.length} (مترجمة بلا بصمة: شغّل record بعد الاعتماد) — ${byKind(r.unlocked)}`);
    console.log(`ORPHAN  ${r.orphans.length}`);
    const show = (title, list) => { if (list.length) { console.log(`\n${title}:`); for (const u of list.slice(0, args.includes('--all') ? Infinity : 40)) console.log(`  ${u.id ?? u}${u.note ? ` — ${u.note}` : ''}`); if (list.length > 40 && !args.includes('--all')) console.log(`  … +${list.length - 40} (‎--all للكل)`); } };
    show('STALE (تغيّر الأصل العربي بعد الترجمة)', r.stale);
    show('MISSING', r.missing);
    show('ORPHAN', r.orphans);
  }
  const bad = r.missing.length + r.stale.length + r.orphans.length;
  process.exit(bad && !args.includes('--report') && !args.includes('--json') ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
