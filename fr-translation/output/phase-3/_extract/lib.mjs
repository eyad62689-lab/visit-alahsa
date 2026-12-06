// Shared helpers of the phase-3 extractors: a small JS-literal reader for .astro/.ts sources, flatteners,
// Arabic word counts and the batch writer. No argument of any script here is a path.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const OUT = path.resolve(HERE, '..'); // fr-translation/output/phase-3
export const REPO = path.resolve(HERE, '..', '..', '..', '..');
export const readRepo = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8').replace(/\r\n/g, '\n');

// Arabic letters; Urdu-only letters excluded so Urdu blocks are never taken for Arabic source.
const URDU_ONLY = /[ٹڈڑںےہھکگیپچژۓۃۂ]/;
export const hasAr = (s) => typeof s === 'string' && /[ء-ي]/.test(s);
export const isUrdu = (s) => typeof s === 'string' && URDU_ONLY.test(s);
export const arWords = (s) => (typeof s === 'string' ? (s.match(/[؀-ۿݐ-ݿ]+/g) ?? []).length : 0);

// ───────────── JS literal reader ─────────────
// Reads one value starting at src[i] (after whitespace): string, template, object, array, or an opaque
// expression (kept as { expr }) that ends at a top-level , } ] or ). Returns { v, end }.
// A template literal is returned as { tpl: raw } with its ${…} parts verbatim.
const WS = /\s/;
function skipWs(src, i) {
  for (;;) {
    while (i < src.length && WS.test(src[i])) i++;
    if (src.startsWith('//', i)) { i = src.indexOf('\n', i); if (i < 0) return src.length; continue; }
    if (src.startsWith('/*', i)) { const e = src.indexOf('*/', i); if (e < 0) return src.length; i = e + 2; continue; }
    return i;
  }
}
export function readQuoted(src, i) {
  const q = src[i];
  let out = '', j = i + 1;
  while (j < src.length && src[j] !== q) {
    if (src[j] === '\\') {
      const c = src[j + 1];
      const map = { n: '\n', t: '\t', r: '\r', '\\': '\\', "'": "'", '"': '"', '`': '`', '0': '\0' };
      if (c === 'u') {
        if (src[j + 2] === '{') { const e = src.indexOf('}', j); out += String.fromCodePoint(parseInt(src.slice(j + 3, e), 16)); j = e + 1; continue; }
        out += String.fromCharCode(parseInt(src.slice(j + 2, j + 6), 16)); j += 6; continue;
      }
      if (c === 'x') { out += String.fromCharCode(parseInt(src.slice(j + 2, j + 4), 16)); j += 4; continue; }
      out += map[c] ?? c; j += 2; continue;
    }
    out += src[j++];
  }
  return { v: out, end: j + 1 };
}
export function readTemplate(src, i) {
  let j = i + 1, depth = 0;
  while (j < src.length) {
    const c = src[j];
    if (depth === 0 && c === '\\') { j += 2; continue; }
    if (depth === 0 && c === '`') break;
    if (c === '$' && src[j + 1] === '{' && depth === 0) { depth = 1; j += 2; continue; }
    if (depth > 0) {
      if (c === '{') depth++;
      else if (c === '}') depth--;
      else if (c === "'" || c === '"') { j = readQuoted(src, j).end; continue; }
      else if (c === '`') { j = readTemplate(src, j).end; continue; }
    }
    j++;
  }
  const raw = src.slice(i + 1, j);
  // a template with no ${} is a plain string (unescape the common escapes)
  if (!raw.includes('${')) return { v: raw.replace(/\\`/g, '`').replace(/\\\\/g, '\\'), end: j + 1 };
  return { v: { tpl: raw }, end: j + 1 };
}
function readKey(src, i) {
  if (src[i] === "'" || src[i] === '"') return readQuoted(src, i);
  if (src[i] === '[') { const e = src.indexOf(']', i); return { v: `[${src.slice(i + 1, e)}]`, end: e + 1 }; }
  if (src.startsWith('...', i)) { let j = i + 3; while (j < src.length && /[\w$.]/.test(src[j])) j++; return { v: `...${src.slice(i + 3, j)}`, end: j, spread: true }; }
  let j = i;
  while (j < src.length && /[\w$-]/.test(src[j])) j++;
  return { v: src.slice(i, j), end: j };
}
export function readValue(src, i) {
  i = skipWs(src, i);
  const c = src[i];
  if (c === "'" || c === '"') return withTail(src, readQuoted(src, i), i);
  if (c === '`') return withTail(src, readTemplate(src, i), i);
  if (c === '{') return readObject(src, i);
  if (c === '[') return readArray(src, i);
  return readExpr(src, i);
}
// a literal followed by an operator (`'a' + b`, `'x'.repeat()`) is an expression, not a plain string
function withTail(src, r, start) {
  const k = skipWs(src, r.end);
  if (k < src.length && !',}])'.includes(src[k]) && !src.startsWith('as ', k) && !src.startsWith('satisfies', k)) {
    const e = readExpr(src, start);
    return e;
  }
  if (src.startsWith('as ', k) || src.startsWith('satisfies', k)) { const e = readExpr(src, k); return { v: r.v, end: e.end }; }
  return r;
}
function readExpr(src, i) {
  let j = i, depth = 0;
  while (j < src.length) {
    const c = src[j];
    if (c === "'" || c === '"') { j = readQuoted(src, j).end; continue; }
    if (c === '`') { j = readTemplate(src, j).end; continue; }
    if (src.startsWith('//', j)) { j = src.indexOf('\n', j); continue; }
    if (src.startsWith('/*', j)) { j = src.indexOf('*/', j) + 2; continue; }
    if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) { if (depth === 0) break; depth--; }
    else if (c === ',' && depth === 0) break;
    j++;
  }
  return { v: { expr: src.slice(i, j).trim() }, end: j };
}
function readObject(src, i) {
  const o = {};
  let j = i + 1;
  for (;;) {
    j = skipWs(src, j);
    if (src[j] === '}') return { v: o, end: j + 1 };
    const k = readKey(src, j);
    if (k.end === j) { j = Math.max(readExpr(src, j).end, j + 1); continue; } // not a key: skip to the next entry
    j = skipWs(src, k.end);
    if (k.spread) { o[k.v] = { expr: k.v }; }
    else if (src[j] === ':') { const r = readValue(src, j + 1); o[k.v] = r.v; j = r.end; }
    else if (src[j] === '(') { const r = readExpr(src, j); o[k.v] = { expr: `${k.v}${r.v.expr}` }; j = r.end; } // method
    else o[k.v] = { expr: k.v }; // shorthand
    j = skipWs(src, j);
    // `… as Type`, `satisfies …` and other tails up to the next entry
    if (src[j] !== ',' && src[j] !== '}') j = readExpr(src, j).end;
    if (src[j] === ',') j++;
  }
}
function readArray(src, i) {
  const a = [];
  let j = i + 1;
  for (;;) {
    j = skipWs(src, j);
    if (src[j] === ']') {
      const after = skipWs(src, j + 1);
      // `[...].map(…)` and friends are expressions
      if (src[after] === '.') { const e = readExpr(src, i); return e; }
      return { v: a, end: j + 1 };
    }
    const r = readValue(src, j);
    a.push(r.v);
    j = skipWs(src, Math.max(r.end, j + 1));
    if (src[j] !== ',' && src[j] !== ']') j = readExpr(src, j).end;
    if (src[j] === ',') j++;
  }
}
/** The object/array literal assigned by `const NAME = …` (or `NAME = localize(lang, {…})`). */
export function constLiteral(src, name) {
  const re = new RegExp(String.raw`(?:^|\n)\s*(?:export\s+)?const\s+${name}\b[^=]*=\s*`);
  const m = re.exec(src);
  if (!m) throw new Error(`const ${name} not found`);
  return readValue(src, m.index + m[0].length).v;
}
/** The `{ ar: …, en: … }` argument of `const NAME = localize(lang, {…})`. */
export function localizeArg(src, name) {
  const re = new RegExp(String.raw`const\s+${name}\s*=\s*localize\(lang,\s*`);
  const m = re.exec(src);
  if (!m) throw new Error(`localize ${name} not found`);
  return readValue(src, m.index + m[0].length).v;
}

// ───────────── flatteners ─────────────
/** [path, value] for every string leaf (template → { tpl }), skipping keys in `skip`. */
export function leaves(o, prefix = '', out = [], skip = () => false) {
  if (typeof o === 'string' || (o && typeof o === 'object' && 'tpl' in o)) { out.push([prefix, o]); return out; }
  if (Array.isArray(o)) { o.forEach((v, i) => leaves(v, prefix ? `${prefix}.${i}` : String(i), out, skip)); return out; }
  if (o && typeof o === 'object' && !('expr' in o) && !(o instanceof RegExp)) {
    for (const [k, v] of Object.entries(o)) {
      const p = prefix ? `${prefix}.${k}` : k;
      if (skip(p, k)) continue;
      leaves(v, p, out, skip);
    }
  }
  return out;
}
export const text = (v) => (typeof v === 'string' ? v : v && v.tpl !== undefined ? v.tpl : undefined);
/** value at a dotted path */
export function at(o, p) {
  let cur = o;
  for (const k of p.split('.')) { if (cur == null) return undefined; cur = cur[k]; }
  return cur;
}
/** Rich text (string | { t, href } | { tel } | { t, page }) joined into one string with markdown links. */
export function richToMd(parts) {
  return parts.map((p) => {
    if (typeof p === 'string') return p;
    if (p.tel !== undefined) return `{tel:${p.tel}}`;
    if (p.href !== undefined) return `[${p.t}](${p.href})`;
    if (p.page !== undefined) return `[${p.t}](page:${p.page})`;
    throw new Error(`unknown rich part ${JSON.stringify(p)}`);
  }).join('');
}
export const isRich = (a) => Array.isArray(a) && a.some((p) => p && typeof p === 'object' && ('href' in p || 'tel' in p || 'page' in p)) && a.every((p) => typeof p === 'string' || (p && typeof p === 'object' && ('t' in p || 'tel' in p)));

// ───────────── batch writer ─────────────
const ORDER_NOTE = 'keys in reading order of the page; values copied verbatim from the Arabic source';
/**
 * Writes OUT/<name>/ar.json, context.json (if any) and constraints.md.
 * batch: { name, sources: string[], ar: [key, value][], en: Map|Object, frKnown: Object, constraints: string[] (markdown lines),
 *          keep: [key, why][] (values that stay Arabic/Latin on purpose, listed for the translator) }
 */
export function writeBatch(b) {
  const dir = path.join(OUT, b.name);
  fs.mkdirSync(dir, { recursive: true });
  const ar = {};
  for (const [k, v] of b.ar) {
    if (k in ar) throw new Error(`${b.name}: duplicate key ${k}`);
    if (typeof v !== 'string') throw new Error(`${b.name}: ${k} is not a string`);
    ar[k] = v;
  }
  fs.writeFileSync(path.join(dir, 'ar.json'), JSON.stringify(ar, null, 2) + '\n');
  const ctx = {};
  const en = b.en ?? {};
  const enOf = (k) => (en instanceof Map ? en.get(k) : en[k]);
  const enMap = {};
  for (const k of Object.keys(ar)) { const e = enOf(k); if (typeof e === 'string' && e !== '') enMap[k] = e; }
  if (Object.keys(enMap).length) ctx.en = enMap;
  if (b.frKnown && Object.keys(b.frKnown).length) ctx.fr_known = b.frKnown;
  if (b.ctxExtra) Object.assign(ctx, b.ctxExtra);
  if (Object.keys(ctx).length) {
    fs.writeFileSync(path.join(dir, 'context.json'), JSON.stringify({ _doc: 'reference only: en = the English counterpart of the same key (consult only when the Arabic is ambiguous; Arabic governs); fr_known = French forms already approved in earlier batches for names that occur here', ...ctx }, null, 2) + '\n');
  } else if (fs.existsSync(path.join(dir, 'context.json'))) fs.rmSync(path.join(dir, 'context.json'));
  const words = Object.values(ar).reduce((n, v) => n + arWords(v), 0);
  const missingEn = Object.keys(ar).filter((k) => !(k in enMap));
  const ph = [...new Set(Object.values(ar).flatMap((v) => v.match(/\{[a-zA-Z_:0-9]+\}|\$\{[^}]+\}/g) ?? []))];
  const md = [
    `# ${b.name} — قيود الدفعة`,
    '',
    `> مولَّد بـ\`_extract/extract-phase-3.mjs\` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.`,
    '',
    `- **المصادر:** ${b.sources.map((s) => `\`${s}\``).join('، ')}`,
    `- **المفاتيح:** ${Object.keys(ar).length} · **الكلمات العربية:** ${words}`,
    `- **ترتيب المفاتيح:** ${ORDER_NOTE}.`,
    missingEn.length ? `- **بلا نظير إنجليزي في context.json** (${missingEn.length}): ${missingEn.length > 12 ? missingEn.slice(0, 12).map((k) => `\`${k}\``).join('، ') + '…' : missingEn.map((k) => `\`${k}\``).join('، ')}` : '- لكل مفتاح نظير إنجليزي في `context.json`.',
    ph.length ? `- **عناصر نائبة تُحفظ حرفياً:** ${ph.map((p) => `\`${p}\``).join(' ')}` : '- لا عناصر نائبة.',
    '',
    '## قيود عامة (كل الدفعات)',
    '- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.',
    '- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).',
    '- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.',
    '- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).',
    '',
    '## قيود هذه الدفعة',
    ...(b.constraints ?? []).map((l) => (l.startsWith('#') || l.startsWith('|') || l === '' ? l : `- ${l}`)),
  ];
  if (b.keep?.length) {
    md.push('', '## قيم تبقى كما هي عمداً (لا تُترجم)', '', '| المفتاح | السبب |', '|---|---|', ...b.keep.map(([k, why]) => `| \`${k}\` | ${why} |`));
  }
  fs.writeFileSync(path.join(dir, 'constraints.md'), md.join('\n') + '\n');
  return { name: b.name, keys: Object.keys(ar).length, words, sources: b.sources };
}
