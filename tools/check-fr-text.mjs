// C88 — نصّ الصفحات الفرنسية المبنية (/fr/ وكتلة fr في 404.html). منطق الفحص دالةٌ نقية على قائمة صفحات
// في الذاكرة، كي يُكسر في نسخة لا في dist ولا في المصدر (tools/test-fr-text.mjs). قراءة الملفات في
// loadFrContext وحدها، ومساراها من المستدعي (جذر المستودع وdist) لا من argv.
//
//   (أ) لا حرف عربي في النص المرئي ولا في <title> ولا في قيم alt/title/aria-label/placeholder/content
//       لأي صفحة /fr/ ولا لكتلة fr في 404 — خارج العناصر الموسومة بلغة عربية الكتابة (lang="ar|ur|fa…":
//       بنود مبدّل اللغة، كتل اقتراح اللغة، سطر العلامة). يُستثنى <script> (JSON-LD يحمل alternateName
//       العربي) و<style> وhref وdata-*.
//   (ب) صفر كتلة إنجليزية في صفحات /fr/ المعلَنة (لا في src/i18n/unlisted.ts، ولا noindex، وتحمل hreflang):
//       خوارزمية C22 نفسها (كتلة نصّ من كلمتين فأكثر مطابقة حرفياً لكتلة في النظيرة الإنجليزية) بعتبة 0،
//       بعد استثناء الأعلام: أسماء المصدر (title/title_en/name_en/area_en/kicker_en) والقائمة الصريحة FR_NAMES،
//       والمقادير الثابتة FR_INVARIANT، ورقم فصل يتبعه عَلَم مستثنى («03 · <عَلَم>»).
//   (ج) لا U+2014 في العنوان (title وog/twitter) وسطر الحقوق في كل صفحة /fr/ (يُركَّبان بفاصل اللغة)، ولا في
//       الأوصاف (description وog/twitter) في الصفحات المعلَنة (غير المعلَنة تحمل وصفها الإنجليزي حتى دفعتها)،
//       ولا U+202F في أي نص. وتحذير (لا إخفاق) عند فاصلة عليا ASCII بين حرفين في النص المرئي (الطباعة ’).
//   حارس إيجابي: كل صفحات /fr/ في dist مفحوصة وعددها لا ينزل عن MIN_FR_PAGES، وكتلة fr في 404 موجودة،
//   وعدد المعلَن المفحوص في (ب) يساوي عدد صفوف /fr/ في sitemap.xml.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { cutBlocks } from './check-visit-card.mjs';
import { stripLangElements } from './check-ur-text.mjs';

/** الحدّ الأدنى لصفحات /fr/ المبنية — يرتفع مع كل دفعة ولا ينزل (حارس فارغ يمرّ بصمت). */
export const MIN_FR_PAGES = 6;
/** الحدّ الأدنى لصفحات /fr/ المعلَنة المفحوصة في (ب) — يمنع أن يمرّ الفحص لأن كل الصفحات صارت غير معلَنة. */
export const MIN_FR_LISTED = 4;

/** أعلام لاتينية مشتركة بين الفرنسية والإنجليزية بالتصميم (تُضاف إليها أسماء المصدر وقت التحميل). */
export const FR_NAMES = ['Visit Al-Ahsa', 'VISIT AL-AHSA', 'Al-Ahsa', 'visit-alahsa.com', 'Ctrl K', 'Esc', 'OpenStreetMap'];
/** مقادير بوحدة دولية تُكتب بالفرنسية والإنجليزية حرفاً واحداً (مقياس الخريطة في الرئيسية): نصّ متطابق بالتصميم لا متراجَع إليه. */
export const FR_INVARIANT = ['10 km'];
// رقم الفصل وعَلَم مستثنى («03 · Jabal Al-Qarah»): الرقم والفاصل ليسا نصّاً، والباقي عَلَم من المجموعة نفسها
const NUMBERED_NAME = /^\d{1,2} · (.+)$/;
const isNumberedName = (t, names) => { const m = NUMBERED_NAME.exec(t); return m !== null && names.has(m[1]); };

export const ARABIC_CHAR = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;
// لغات تُكتب بالحرف العربي: عنصر موسوم بإحداها يحمل العربي بالتصميم
const ARABIC_SCRIPT_LANGS = new Set(['ar', 'ur', 'fa', 'ps', 'sd', 'ug', 'ku']);
const EM_DASH = '—';
const NNBSP = ' ';
// سطر الحقوق في التذييل: «© <سنة> <العلامة> <فاصل اللغة> visit-alahsa.com»
export const COPYRIGHT_LINE = /^© \d{4} Visit Al-Ahsa [–—|] visit-alahsa\.com$/;

const tagsToBreaks = (html) => {
  let prev;
  do { prev = html; html = html.replace(/<[^<>]*>/g, '\n'); } while (html !== prev);
  return html;
};
const stripUntilStable = (html, re) => {
  let prev;
  do { prev = html; html = html.replace(re, ''); } while (html !== prev);
  return html;
};
// تمريرة واحدة: فكّ «&amp;» قبل غيره يفكّ «&amp;lt;» مرتين
const ENT = { '&amp;': '&', '&quot;': '"', '&#39;': "'", '&#x27;': "'", '&apos;': "'", '&lt;': '<', '&gt;': '>', '&nbsp;': ' ' };
const decode = (s) => s.replace(/&(?:amp|quot|#39|#x27|apos|lt|gt|nbsp);|&#(\d+);|&#x([\da-f]+);/gi, (e, d, h) => {
  if (d) return String.fromCodePoint(Number(d));
  if (h) return String.fromCodePoint(parseInt(h, 16));
  return ENT[e.toLowerCase()] ?? e;
});
const textAttrs = (html) => [...html.matchAll(/\s(?:alt|title|aria-label|placeholder|content)="([^"]*)"/g)].map((m) => m[1]);
const snip = (text, i) => text.slice(Math.max(0, i - 20), i + 21).replace(/\s+/g, ' ');

/** النص المرئي وقيم السمات النصية بعد إسقاط script/style والعناصر الموسومة بلغة عربية الكتابة. */
export function frTextBlocks(html) {
  const bare = cutBlocks(cutBlocks(html, 'script').out, 'style').out;
  const own = stripLangElements(bare, (code) => ARABIC_SCRIPT_LANGS.has(code.split('-')[0]));
  // المسافات تُطبَّع إلا U+202F (\s يطابقها فتختفي قبل أن يراها البند ج)
  const blocks = [...tagsToBreaks(own.html).split('\n'), ...textAttrs(own.html)]
    .map((t) => decode(t).replace(/(?:(?! )\s)+/g, ' ').trim())
    .filter(Boolean);
  return { blocks, foreign: own.removed };
}

// العنوان والأوصاف: <title> وmeta description وog:title/og:description وtwitter:title/twitter:description
function headTexts(html) {
  const out = [];
  const t = /<title>([^<]*)<\/title>/.exec(html);
  if (t) out.push(['title', decode(t[1])]);
  for (const m of html.matchAll(/<meta\s+(?:name|property)="(description|og:title|og:description|twitter:title|twitter:description)"\s+content="([^"]*)"/g)) {
    out.push([m[1], decode(m[2])]);
  }
  return out;
}

// كتل C22 (للبند ب): بلا الرأس ولا script/style/التعليقات ولا كتل اقتراح اللغة، مع alt/aria-label/placeholder
function c22Chunks(html, names) {
  let body = stripUntilStable(html, /<head\b[^>]*>[\s\S]*?<\/head\b[^>]*>/gi);
  body = stripUntilStable(body, /<script\b[^>]*>[\s\S]*?<\/script\b[^>]*>/gi);
  body = stripUntilStable(body, /<style\b[^>]*>[\s\S]*?<\/style\b[^>]*>/gi);
  body = stripUntilStable(body, /<!--[\s\S]*?--!?>/g);
  body = stripUntilStable(body, /<div class="ls-opt"[^>]*>[\s\S]*?<\/div>/g);
  const attrs = [...body.matchAll(/(?:alt|aria-label|placeholder)="([^"]{3,})"/g)].map((m) => m[1]);
  return [...tagsToBreaks(body).split(/\n+/), ...attrs]
    .map((t) => decode(t).replace(/\s+/g, ' ').trim())
    .filter((t) => t.split(' ').length >= 2 && !/^[\d\s.,:%+\-–—/·|]+$/.test(t) && !names.has(t) && !isNumberedName(t, names) && !COPYRIGHT_LINE.test(t));
}

/** كتلة fr في 404.html: من وسم فتحها إلى الكتلة التالية أو نهاية القسم. */
export function notFoundFrBlock(html) {
  const s = html.indexOf('<div class="nf-block" data-lang="fr"');
  if (s === -1) return null;
  const nextBlock = html.indexOf('<div class="nf-block"', s + 1);
  const sectionEnd = html.indexOf('</section>', s);
  const ends = [nextBlock, sectionEnd].filter((i) => i !== -1);
  return html.slice(s, ends.length ? Math.min(...ends) : html.length);
}

/**
 * @param {{
 *   pages: { path: string, html: string }[],       صفحات /fr/ (path بصيغة /fr/…/)
 *   notFound: string | null,                         نصّ 404.html
 *   unlisted: { path: string, noindex: boolean }[],
 *   names: Set<string>,
 *   enHtml: (href: string) => string | null,         نصّ النظيرة الإنجليزية من مسارها
 *   sitemapFr: number,                               صفوف /fr/ في sitemap.xml
 *   distFrCount: number,                             ملفات html تحت dist/fr
 * }} ctx
 */
export function checkFrText(ctx) {
  const problems = [];
  const warnings = [];
  let foreign = 0, listed = 0, blocksSeen = 0, footers = 0;
  const checkArabic = (where, blocks) => {
    for (const b of blocks) {
      const m = ARABIC_CHAR.exec(b);
      if (m) { problems.push(`${where}: حرف عربي خارج عنصر موسوم ⇐ «${snip(b, m.index)}»`); return; }
    }
  };
  const checkNnbsp = (where, blocks) => {
    for (const b of blocks) {
      const i = b.indexOf(NNBSP);
      if (i !== -1) { problems.push(`${where}: U+202F ⇐ «${snip(b, i)}»`); return; }
    }
  };
  for (const { path: p, html } of ctx.pages) {
    const { blocks, foreign: f } = frTextBlocks(html);
    foreign += f;
    blocksSeen += blocks.length;
    checkArabic(p, blocks);
    checkNnbsp(p, blocks);
    const isUnlisted = ctx.unlisted.some((u) => u.path === p);
    const hasHreflang = /<link rel="alternate" hreflang=/.test(html);
    const noindex = /<meta name="robots" content="noindex/.test(html);
    const advertised = !isUnlisted && hasHreflang && !noindex;
    // العنوان وسطر الحقوق يُركَّبان بفاصل اللغة (titleSep) فيُفحصان في كل صفحة؛ والأوصاف نصّ مترجَم،
    // وصفحةٌ غير معلَنة تحمل وصفها الإنجليزي المتراجَع إليه حتى دفعتها، فتُفحص أوصاف المعلَنة وحدها.
    for (const [k, v] of headTexts(html)) {
      const isTitle = k === 'title' || k === 'og:title' || k === 'twitter:title';
      if ((isTitle || advertised) && v.includes(EM_DASH)) problems.push(`${p}: U+2014 في ${k} ⇐ «${v.slice(0, 60)}»`);
    }
    const copy = /class="container ft-bar"[^>]*>\s*<span[^>]*>([^<]*)<\/span>/.exec(html)?.[1];
    if (copy !== undefined) {
      footers++;
      const line = decode(copy).replace(/\s+/g, ' ').trim();
      if (line.includes(EM_DASH)) problems.push(`${p}: U+2014 في سطر الحقوق ⇐ «${line}»`);
    }
    const apos = blocks.find((b) => /\p{L}'\p{L}/u.test(b));
    if (apos) warnings.push(`${p}: فاصلة عليا ASCII بين حرفين ⇐ «${apos.slice(0, 50)}»`);

    // (ب) المعلَنة وحدها
    if (!advertised) continue;
    listed++;
    const enHref = /hreflang="en" href="https:\/\/visit-alahsa\.com([^"]+)"/.exec(html)?.[1];
    const en = enHref ? ctx.enHtml(enHref) : null;
    if (!en) { problems.push(`${p}: معلَنة بلا نظيرة إنجليزية مبنية`); continue; }
    const enSet = new Set(c22Chunks(en, ctx.names).filter((t) => /[A-Za-z]{2,}/.test(t)));
    const same = c22Chunks(html, ctx.names).filter((t) => /[A-Za-z]{2,}/.test(t) && enSet.has(t));
    if (same.length) problems.push(`${p}: ${same.length} كتلة إنجليزية في صفحة معلَنة ⇐ «${same[0].slice(0, 50)}»`);
  }

  // كتلة fr في 404: (أ) و(ج) على نصّها وعلى data-title (يصير عنوان الصفحة بالسكربت)
  const nf = ctx.notFound === null ? null : notFoundFrBlock(ctx.notFound);
  if (!nf) problems.push('404.html: كتلة fr مفقودة');
  else {
    const { blocks } = frTextBlocks(nf);
    const title = decode(/data-title="([^"]*)"/.exec(nf)?.[1] ?? '');
    checkArabic('404.html#fr', [...blocks, title]);
    checkNnbsp('404.html#fr', [...blocks, title]);
    if (!title) problems.push('404.html#fr: بلا data-title');
    else if (title.includes(EM_DASH)) problems.push(`404.html#fr: U+2014 في العنوان ⇐ «${title}»`);
  }

  // الحرّاس الإيجابية
  if (ctx.pages.length !== ctx.distFrCount) problems.push(`فُحصت ${ctx.pages.length} صفحة /fr/ من ${ctx.distFrCount} في dist`);
  if (ctx.pages.length < MIN_FR_PAGES) problems.push(`${ctx.pages.length} صفحة /fr/ فقط (الحدّ الأدنى ${MIN_FR_PAGES}) — الحارس صار فارغاً`);
  if (listed < MIN_FR_LISTED) problems.push(`${listed} صفحة /fr/ معلَنة فقط (الحدّ الأدنى ${MIN_FR_LISTED}) — الفحص (ب) صار فارغاً`);
  if (listed < ctx.sitemapFr) problems.push(`فُحصت ${listed} صفحة /fr/ معلَنة و${ctx.sitemapFr} في sitemap.xml`);
  if (footers < ctx.pages.length) problems.push(`سطر الحقوق في ${footers} صفحة /fr/ من ${ctx.pages.length} — حارس التذييل صار فارغاً`);
  return { problems, warnings, stats: { pages: ctx.pages.length, listed, blocks: blocksSeen, foreign, footers } };
}

function listHtml(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listHtml(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}
const readLf = (p) => readFileSync(p, 'utf8').replace(/\r\n?/g, '\n');

/** سياق الفحص من جذر المستودع وdist (المساران من المستدعي). */
export function loadFrContext(root, dist) {
  const files = listHtml(path.join(dist, 'fr'));
  const pages = files.map((f) => ({
    path: '/' + path.relative(dist, f).split(path.sep).join('/').replace(/index\.html$/, ''),
    html: readLf(f),
  }));
  const nfFile = path.join(dist, '404.html');
  const unlistedSrc = readLf(path.join(root, 'src/i18n/unlisted.ts'));
  const unlisted = [...unlistedSrc.matchAll(/\{\s*path:\s*'([^']+)',\s*noindex:\s*(true|false)/g)].map((m) => ({ path: m[1], noindex: m[2] === 'true' }));
  const names = new Set([...FR_NAMES, ...FR_INVARIANT]);
  for (const dir of ['src/content/attractions', 'src/content/dining', 'src/content/stay']) {
    for (const f of readdirSync(path.join(root, dir)).filter((n) => n.endsWith('.md'))) {
      const head = /^---\n([\s\S]*?)\n---/.exec(readLf(path.join(root, dir, f)))?.[1] ?? '';
      for (const line of head.split('\n')) {
        const m = /^(title|title_en|name_en|area_en|kicker_en):\s*"?([^"\n]+?)"?\s*$/.exec(line);
        if (m) names.add(m[2].trim());
      }
    }
  }
  const smPath = path.join(dist, 'sitemap.xml');
  const sitemapFr = existsSync(smPath) ? [...readLf(smPath).matchAll(/<loc>https:\/\/visit-alahsa\.com\/fr\//g)].length : 0;
  const enHtml = (href) => {
    if (!/^\/en\//.test(href)) return null;
    const f = path.join(dist, decodeURIComponent(href), 'index.html');
    return f.startsWith(path.join(dist, 'en')) && existsSync(f) ? readLf(f) : null;
  };
  return { pages, notFound: existsSync(nfFile) ? readLf(nfFile) : null, unlisted, names, enHtml, sitemapFr, distFrCount: files.length };
}
