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
//   (د) No /fr/ page links (a[href], or url/item/@id in JSON-LD) to an /en/… URL whose /fr/… counterpart is built
//       in dist: a language branch that omits fr sends the French reader to English (souqs-parks-farms, 2026-12-07).
//       Language switches are excluded: <link rel="alternate"> (not an <a>), and an <a> carrying hreflang or a
//       lang other than fr (language switcher items, language suggestion banner).
//   حارس إيجابي: كل صفحات /fr/ في dist مفحوصة وعددها لا ينزل عن MIN_FR_PAGES، وكتلة fr في 404 موجودة،
//   وعدد المعلَن المفحوص في (ب) يساوي عدد صفوف /fr/ في sitemap.xml، والبند (د) رأى روابط في كل صفحة.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { cutBlocks } from './check-visit-card.mjs';
import { stripLangElements } from './check-ur-text.mjs';

/** الحدّ الأدنى لصفحات /fr/ المبنية — يرتفع مع كل دفعة ولا ينزل (حارس فارغ يمرّ بصمت). */
export const MIN_FR_PAGES = 136; // phase 5 (2026-12-07): 136 built (+ map, terrain map, my-trip, plan-your-trip, games hub and 4 games)
/** الحدّ الأدنى لصفحات /fr/ المعلَنة المفحوصة في (ب) — يمنع أن يمرّ الفحص لأن كل الصفحات صارت غير معلَنة. */
export const MIN_FR_LISTED = 128; // phase 5 (2026-12-07): 128 advertised (my-trip is noindex)

/** أعلام لاتينية مشتركة بين الفرنسية والإنجليزية بالتصميم (تُضاف إليها أسماء المصدر وقت التحميل). */
export const FR_NAMES = ['Visit Al-Ahsa', 'VISIT AL-AHSA', 'Al-Ahsa', 'visit-alahsa.com', 'Ctrl K', 'Esc', 'OpenStreetMap',
  // phase 3 (getting-around, visa guide): the Latin names these bodies and companies use, kept as such in the
  // French text (glossary entries of the data-transport and data-visa batches)
  'Saudi Arabia Railways (SAR)', 'King Fahd Causeway Authority', 'Budget Saudi',
  // phase 3 (travel tools): city names whose French exonym is the English one (data-markets-tools exonym list)
  'Kuala Lumpur', 'Los Angeles', 'New Delhi', 'New York', 'São Paulo',
  // phase 3 (Al-Asfar wildlife credits, UNESCO photo credits): the name of the photo source site, with and without its link arrow
  'Wikimedia Commons', 'Wikimedia Commons ↗',
  // phase 3 (Al-Asfar wildlife): a short citation, the press agency's acronym and the year (sources.spa.label)
  'SPA, 2021',
  // phase 4 (blog): place and product names kept as in English (glossary forms)
  'Bayt Al-Bay’ah', 'Dougha Al-Gharash', 'Bin Zuhairi',
  // phase 4 (blog): authors, publications, archives and organisations, and their short citations with a year
  'Jawad Ali', 'Andrew Watson', 'Al-Mu’jam Al-Wasit', 'Akhbaar 24', 'NC State Extension', 'APS Journals',
  'Internet Archive', 'Al-Maktaba Al-Shamela', 'Aramco World', 'Asian Journal of Earth Sciences', 'Umm Al-Qura',
  'Patronato de la Alhambra y Generalife', 'BirdLife International, Key Biodiversity Areas',
  'Aramco World, 1970', 'Aramco World, 1978', 'Al-Eqtisadiah, 2009', 'Al-Madina, 2019', 'Al-Yaum, 2018',
  'Al-Watan, 2020', 'Sabq, 2026', 'Al-Dakheel et al., Asian Journal of Earth Sciences, 2009',
  // phase 4 (blog): English-language works cited under their original titles (source lists)
  'Wu, G. A. et al., Genomics of the origin and evolution of Citrus, Nature 554 (2018).',
  'The Citrus Route Revealed: From Southeast Asia into the Mediterranean (2017).',
  'Andrew M. Watson, Agricultural Innovation in the Early Islamic World (700 to 1100).'];
/** مقادير بوحدة دولية تُكتب بالفرنسية والإنجليزية حرفاً واحداً (مقياس الخريطة في الرئيسية): نصّ متطابق بالتصميم لا متراجَع إليه. */
export const FR_INVARIANT = ['10 km',
  // phase 3: the area of Al-Asfar (wildlife facts), the Saudi socket type and its rating (travel tools)
  '326 km²', 'Type G', '50/60 Hz', '220 V · 60 Hz'];
// رقم الفصل وعَلَم مستثنى («03 · Jabal Al-Qarah»): الرقم والفاصل ليسا نصّاً، والباقي عَلَم من المجموعة نفسها
const NUMBERED_NAME = /^\d{1,2} · (.+)$/;
// a district in the dining filter with its count («Al-Khalidiyah (3)»): the count is not text, the rest a name
const COUNTED_NAME = /^(.+) \(\d+\)$/;
// a venue's social link label: the platform name, the separator and the venue name (DiningView `${label} — ${name}`)
const SOCIAL_NAME = /^(?:Instagram|TikTok|Snapchat|X|Facebook|YouTube|WhatsApp) — (.+)$/;
const isNumberedName = (t, names) => [NUMBERED_NAME, COUNTED_NAME, SOCIAL_NAME].some((re) => { const m = re.exec(t); return m !== null && names.has(m[1]); });

export const ARABIC_CHAR = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;
// لغات تُكتب بالحرف العربي: عنصر موسوم بإحداها يحمل العربي بالتصميم
// (exported: tools/fr-typo.mjs skips the same elements in normalizeFr/lintFr)
export const ARABIC_SCRIPT_LANGS = new Set(['ar', 'ur', 'fa', 'ps', 'sd', 'ug', 'ku']);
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
  if (h) return String.fromCodePoint(Number.parseInt(h, 16));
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

const SITE_ORIGIN = /^https:\/\/visit-alahsa\.com(?=\/)/;
const safeDecodeUri = (s) => { try { return decodeURI(s); } catch { return s; } };
/** The /fr/ counterpart of an /en/ href when it is among the built /fr/ paths, else null. */
export function frTwinOf(href, frBuilt) {
  const u = safeDecodeUri(decode(href).replace(SITE_ORIGIN, '')).split(/[?#]/)[0];
  if (!u.startsWith('/en/')) return null;
  const fr = `/fr/${u.slice(4)}`;
  return frBuilt.has(fr) ? fr : null;
}
/** Links of a page to /en/ URLs that have a built /fr/ counterpart: a[href] outside language switches, and JSON-LD url/item/@id. */
export function enLinksWithFrTwin(html, frBuilt) {
  const out = [];
  let anchors = 0;
  for (const m of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = m[1];
    const href = /\shref="([^"]*)"/i.exec(attrs)?.[1];
    if (href === undefined) continue;
    anchors++;
    if (isLanguageSwitch(attrs)) continue;
    const fr = frTwinOf(href, frBuilt);
    if (fr) out.push({ kind: 'a', href, fr });
  }
  for (const href of jsonLdUrls(html)) {
    const fr = frTwinOf(href.replaceAll(String.raw`\/`, '/'), frBuilt);
    if (fr) out.push({ kind: 'json-ld', href, fr });
  }
  return { links: out, anchors };
}
/** A language switch names its target language: hreflang, or lang other than fr. */
function isLanguageSwitch(attrs) {
  if (/\shreflang="/i.test(attrs)) return true;
  const lang = /\slang="([^"]*)"/i.exec(attrs)?.[1];
  return lang !== undefined && lang.split('-')[0].toLowerCase() !== 'fr';
}
/** Values of url / item / @id in the JSON-LD blocks of a page, as written. */
function jsonLdUrls(html) {
  const urls = [];
  for (const s of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    for (const m of s[1].matchAll(/"(?:url|item|@id)"\s*:\s*"([^"]+)"/g)) urls.push(m[1]);
  }
  return urls;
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
  const tally = { foreign: 0, listed: 0, blocks: 0, footers: 0 };
  for (const page of ctx.pages) checkFrPage(ctx, page, { problems, warnings }, tally);
  checkNotFoundBlock(ctx.notFound, problems);
  const { enTwinLinks, anchorless } = checkEnTwinLinks(ctx.pages, problems);
  checkCoverage(ctx, tally, anchorless, problems);
  return { problems, warnings, stats: { pages: ctx.pages.length, listed: tally.listed, blocks: tally.blocks, foreign: tally.foreign, footers: tally.footers, enTwinLinks } };
}

// (أ) أول كتلة فيها حرف عربي: مشكلة واحدة لكل موضع
function checkArabic(problems, where, blocks) {
  for (const b of blocks) {
    const m = ARABIC_CHAR.exec(b);
    if (m) { problems.push(`${where}: حرف عربي خارج عنصر موسوم ⇐ «${snip(b, m.index)}»`); return; }
  }
}
// (ج) أول كتلة فيها U+202F: مشكلة واحدة لكل موضع
function checkNnbsp(problems, where, blocks) {
  for (const b of blocks) {
    const i = b.indexOf(NNBSP);
    if (i !== -1) { problems.push(`${where}: U+202F ⇐ «${snip(b, i)}»`); return; }
  }
}

/** صفحة معلَنة: ليست في unlisted.ts، وتحمل hreflang، وليست noindex. */
function isAdvertised(ctx, p, html) {
  const isUnlisted = ctx.unlisted.some((u) => u.path === p);
  const hasHreflang = /<link rel="alternate" hreflang=/.test(html);
  const noindex = /<meta name="robots" content="noindex/.test(html);
  return !isUnlisted && hasHreflang && !noindex;
}

// (ج) العنوان وسطر الحقوق يُركَّبان بفاصل اللغة (titleSep) فيُفحصان في كل صفحة؛ والأوصاف نصّ مترجَم،
// وصفحةٌ غير معلَنة تحمل وصفها الإنجليزي المتراجَع إليه حتى دفعتها، فتُفحص أوصاف المعلَنة وحدها.
function checkHeadDashes(problems, p, html, advertised) {
  for (const [k, v] of headTexts(html)) {
    const isTitle = k === 'title' || k === 'og:title' || k === 'twitter:title';
    if ((isTitle || advertised) && v.includes(EM_DASH)) problems.push(`${p}: U+2014 في ${k} ⇐ «${v.slice(0, 60)}»`);
  }
}

/** (ج) سطر الحقوق في التذييل؛ يعيد true إن وُجد السطر. */
function checkFooterLine(problems, p, html) {
  const copy = /class="container ft-bar"[^>]*>\s*<span[^>]*>([^<]*)<\/span>/.exec(html)?.[1];
  if (copy === undefined) return false;
  const line = decode(copy).replace(/\s+/g, ' ').trim();
  if (line.includes(EM_DASH)) problems.push(`${p}: U+2014 في سطر الحقوق ⇐ «${line}»`);
  return true;
}

// (ب) صفحة معلَنة: لا كتلة مطابقة حرفياً لكتلة في نظيرتها الإنجليزية
function checkEnglishBlocks(problems, ctx, p, html) {
  const enHref = /hreflang="en" href="https:\/\/visit-alahsa\.com([^"]+)"/.exec(html)?.[1];
  const en = enHref ? ctx.enHtml(enHref) : null;
  if (!en) { problems.push(`${p}: معلَنة بلا نظيرة إنجليزية مبنية`); return; }
  const enSet = new Set(c22Chunks(en, ctx.names).filter((t) => /[A-Za-z]{2,}/.test(t)));
  const same = c22Chunks(html, ctx.names).filter((t) => /[A-Za-z]{2,}/.test(t) && enSet.has(t));
  if (same.length) problems.push(`${p}: ${same.length} كتلة إنجليزية في صفحة معلَنة ⇐ «${same[0].slice(0, 50)}»`);
}

// (أ) و(ب) و(ج) على صفحة /fr/ واحدة
function checkFrPage(ctx, { path: p, html }, { problems, warnings }, tally) {
  const { blocks, foreign } = frTextBlocks(html);
  tally.foreign += foreign;
  tally.blocks += blocks.length;
  checkArabic(problems, p, blocks);
  checkNnbsp(problems, p, blocks);
  const advertised = isAdvertised(ctx, p, html);
  checkHeadDashes(problems, p, html, advertised);
  if (checkFooterLine(problems, p, html)) tally.footers++;
  const apos = blocks.find((b) => /\p{L}'\p{L}/u.test(b));
  if (apos) warnings.push(`${p}: فاصلة عليا ASCII بين حرفين ⇐ «${apos.slice(0, 50)}»`);
  // (ب) المعلَنة وحدها
  if (!advertised) return;
  tally.listed++;
  checkEnglishBlocks(problems, ctx, p, html);
}

// كتلة fr في 404: (أ) و(ج) على نصّها وعلى data-title (يصير عنوان الصفحة بالسكربت)
function checkNotFoundBlock(notFound, problems) {
  const nf = notFound === null ? null : notFoundFrBlock(notFound);
  if (!nf) { problems.push('404.html: كتلة fr مفقودة'); return; }
  const { blocks } = frTextBlocks(nf);
  const title = decode(/data-title="([^"]*)"/.exec(nf)?.[1] ?? '');
  checkArabic(problems, '404.html#fr', [...blocks, title]);
  checkNnbsp(problems, '404.html#fr', [...blocks, title]);
  if (!title) problems.push('404.html#fr: بلا data-title');
  else if (title.includes(EM_DASH)) problems.push(`404.html#fr: U+2014 في العنوان ⇐ «${title}»`);
}

// (d) /en/ links with a built /fr/ counterpart
function checkEnTwinLinks(pages, problems) {
  const frBuilt = new Set(pages.map((pg) => pg.path));
  let enTwinLinks = 0, anchorless = 0;
  for (const { path: p, html } of pages) {
    const { links, anchors } = enLinksWithFrTwin(html, frBuilt);
    if (anchors === 0) anchorless++;
    if (!links.length) continue;
    enTwinLinks += links.length;
    problems.push(`${p}: ${links.length} رابطاً إلى /en/ ونظيره الفرنسي مبنيّ ⇐ ${links[0].kind} ${links[0].href} ← ${links[0].fr}`);
  }
  return { enTwinLinks, anchorless };
}

// الحرّاس الإيجابية
function checkCoverage(ctx, { listed, footers }, anchorless, problems) {
  if (anchorless) problems.push(`${anchorless} صفحة /fr/ بلا أي رابط <a href> — فحص الروابط الإنجليزية (د) صار فارغاً`);
  if (ctx.pages.length !== ctx.distFrCount) problems.push(`فُحصت ${ctx.pages.length} صفحة /fr/ من ${ctx.distFrCount} في dist`);
  if (ctx.pages.length < MIN_FR_PAGES) problems.push(`${ctx.pages.length} صفحة /fr/ فقط (الحدّ الأدنى ${MIN_FR_PAGES}) — الحارس صار فارغاً`);
  if (listed < MIN_FR_LISTED) problems.push(`${listed} صفحة /fr/ معلَنة فقط (الحدّ الأدنى ${MIN_FR_LISTED}) — الفحص (ب) صار فارغاً`);
  if (listed < ctx.sitemapFr) problems.push(`فُحصت ${listed} صفحة /fr/ معلَنة و${ctx.sitemapFr} في sitemap.xml`);
  if (footers < ctx.pages.length) problems.push(`سطر الحقوق في ${footers} صفحة /fr/ من ${ctx.pages.length} — حارس التذييل صار فارغاً`);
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
  addFrontMatterNames(names, root);
  addDataNames(names, root);
  const smPath = path.join(dist, 'sitemap.xml');
  const sitemapFr = existsSync(smPath) ? [...readLf(smPath).matchAll(/<loc>https:\/\/visit-alahsa\.com\/fr\//g)].length : 0;
  const enHtml = (href) => {
    if (!href.startsWith('/en/')) return null;
    const f = path.join(dist, decodeURIComponent(href), 'index.html');
    return f.startsWith(path.join(dist, 'en')) && existsSync(f) ? readLf(f) : null;
  };
  return { pages, notFound: existsSync(nfFile) ? readLf(nfFile) : null, unlisted, names, enHtml, sitemapFr, distFrCount: files.length };
}

const FRONT_MATTER_NAME_KEY = /^(?:title|title_en|name_en|area_en|kicker_en):/;
/**
 * The name on a front-matter line («key: value», the value optionally in double quotes), trimmed; null when the
 * line is not a name line or its value is empty or holds an inner double quote. `line` is one line (no "\n").
 * Whitespace-only values give '' (as the earlier single regex did).
 */
export function frontMatterName(line) {
  const key = FRONT_MATTER_NAME_KEY.exec(line);
  if (!key) return null;
  const rest = line.slice(key[0].length);
  const t = rest.trim();
  if (t === '') return rest === '' ? null : '';
  if (t === '"') return rest.length > 1 ? '' : null;
  const inner = t.slice(t.startsWith('"') ? 1 : 0, t.endsWith('"') ? -1 : undefined);
  if (inner === '' || inner.includes('"')) return null;
  return inner.trim();
}

// source names: title/title_en/name_en/area_en/kicker_en of the attraction, dining and stay entries
function addFrontMatterNames(names, root) {
  for (const dir of ['src/content/attractions', 'src/content/dining', 'src/content/stay']) {
    for (const f of readdirSync(path.join(root, dir)).filter((n) => n.endsWith('.md'))) {
      const head = /^---\n([\s\S]*?)\n---/.exec(readLf(path.join(root, dir, f)))?.[1] ?? '';
      for (const line of head.split('\n')) {
        const name = frontMatterName(line);
        if (name !== null) names.add(name);
      }
    }
  }
}

function addDataNames(names, root) {
  // the categories C22 already takes as names (tools/check-consistency.mjs): UNESCO photo credits and the
  // satellite source, and the scientific names, photo credits, licences and citations of the Al-Asfar wildlife
  // section; a credit holder is drawn followed by « ·» in the same node
  for (const m of readLf(path.join(root, 'src/data/unesco-components.ts')).matchAll(/\b(?:holder|license): '([^']+)'/g)) names.add(m[1]);
  names.add('EOX Sentinel-2 cloudless ↗');
  for (const m of readLf(path.join(root, 'src/data/asfar-wildlife.ts')).matchAll(/\b(sci|holder|license|cite): '([^']+)'/g)) {
    names.add(m[2]);
    if (m[1] === 'holder') names.add(`${m[2]} ·`);
  }
  // phase 3: the scientific names of the fruits page
  for (const m of readLf(path.join(root, 'src/data/fruits.ts')).matchAll(/\bsci: '([^']+)'/g)) names.add(m[1]);
  // phase 3: the emergency phrases, shown in Arabic and English on every language page by design (lang="en";
  // the French page adds its own gloss beside each)
  for (const m of readLf(path.join(root, 'src/data/emergency.ts')).matchAll(/^ {2}\["[^"]+", "([^"]+)"\],$/gm)) names.add(m[1]);
  // phase 3: online store names, the Latin name each store uses (rulings: kept as shown in every language)
  for (const m of readLf(path.join(root, 'src/data/stores-directory.fr.json')).matchAll(/^ {6}"name": "([^"]+)",$/gm)) names.add(m[1]);
  // phase 3: the French district names of the dining filter (DISTRICT_NAMES.fr), names as in the other languages
  const districts = readLf(path.join(root, 'src/data/districts.ts'));
  const frDistricts = districts.slice(districts.indexOf('\n  fr: {'), districts.indexOf('// @fr-apply:end districts'));
  for (const m of frDistricts.matchAll(/^ {4}"[\w-]+": "([^"]+)",?$/gm)) names.add(m[1]);
}
