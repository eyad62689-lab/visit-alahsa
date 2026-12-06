// C27 — سلامة المسارات المقترحة (/trails/ بلغاته الخمس؛ ar/en من trails.json، وzh/de/ru
// من ملفات خطوط الترجمة src/data/trails.<lang>.json).
//
// دالة نقية بلا قراءة ملفات: يستدعيها check-consistency.mjs بالمصدر (src/data/trails.json)
// وصفحات dist، ويستدعيها اختبار الكسر بنسخ معدَّلة في الذاكرة — فيُثبَت أن كل حارس يُخفق
// فعلاً دون مسّ المصدر ولا إعادة بناء (فخّ استعادة حلقة الكسر في CLAUDE.md).
//
// يحرس:
//   (أ) المصدر: كل مفتاح مصدر تحت محطة معرَّف في sources؛ نصوص ar/en كاملة لكل مسار
//       ومحطة؛ لا «المعتمدة/الرسمية/من روح السعودية/official/approved» في عنوان المسار
//       وتسميته ومقدّمته (هذه الحقول وحدها — نصوص المحطات والإسناد تحمل «رسمياً»
//       و«الجهات الرسمية» بحق)؛ «المسرح الروماني»/"Roman Theatre" لا يرد في نص محطة إلا
//       ومعه «لا أثر روماني»/"not a Roman antiquity" في النص نفسه.
//   (ب) المنشور لكل لغة (ar/en): 5 صفحات مسار بالضبط و13 محطة و5 شارات يونسكو على
//       المحطات الخمس المسمّاة وحدها؛ ملاحظة اليونسكو مرة واحدة في كل صفحة؛ الإسناد في
//       رأس الفهرس وذيل كل مسار (بعد آخر محطة)؛ نص كل محطة منشور حرفياً (التشكيل كما هو)؛
//       المصادر تحت كل محطة بعناوينها وروابطها وtarget=_blank rel=noopener؛ لا وصف رسمي في
//       <title> والوصف وog/twitter وh1؛ hreflang باللغات السبع (التركية منذ tr-trails-1).
//   (د) zh/de/ru: ملف كل لغة يحمل مسارات trails.json ومحطاتها ومصادرها بلا نقص ولا زيادة،
//       ويُفحص منشورُها بالقواعد نفسها مقارَناً بنص ملفها حرفياً.
//   (ج) عنوان المصدر نصٌّ واحد أو { ar, en } ويُقارَن المنشور بعنوان لغة الصفحة؛ ولا رابط
//       aawsat.com في أي مصدر، ومحطة بحيرة الأصفر منشورة بمصدر واس وبلا رابط aawsat.

export const EXPECT = {
  trails: 5,
  stops: 13,
  // قصر إبراهيم · سوق القيصرية · مسجد جواثى · بساتين الواحة · بحيرة الأصفر
  unescoStops: ['qasr-ibrahim', 'souq-al-qaisariya', 'jawatha-mosque', 'oasis-farms', 'al-asfar-lake'],
  // المحطات المرتبطة بصفحة معلم (التلميح الحرفي + جدول src/lib/trails.ts) — 11 من 13
  unlinkedStops: ['oasis-farms', 'natural-springs'],
};

// محطة بحيرة الأصفر: مصدرها واس، ورابط الصحيفة القديم منقطع (404) فلا يُعاد
const RETIRED_HOST = 'aawsat.com';
const ASFAR_SPA_URL = 'https://www.spa.gov.sa/1901639';
const hostOf = (u) => { try { return new URL(u).hostname.toLowerCase(); } catch { return ''; } };
const isRetired = (u) => { const h = hostOf(u); return h === RETIRED_HOST || h.endsWith(`.${RETIRED_HOST}`); };
/** كل الروابط المطلقة في مقطع HTML (بعد فكّ الكيانات) */
const urlsIn = (html) => [...decode(html).matchAll(/https?:\/\/[^\s"'<>]+/g)].map((m) => m[0]);

const FORBIDDEN_AR = ['المعتمدة', 'الرسمية', 'من روح السعودية'];
const FORBIDDEN_EN = [/\bofficial\b/i, /\bapproved\b/i];
// نظائر «المعتمدة/الرسمية» في لغات الخطوط — تُفحص في حقول المسار ورأس صفحته بلغتها
const FORBIDDEN_L10N = {
  zh: ['官方', '正式', '认证', '批准', '认可'],
  de: [/\boffiziell/i, /\bamtlich/i, /\bgenehmigt/i, /\banerkannt/i],
  ru: [/официальн/i, /утвержд/i, /одобренн/i],
  ur: ['سرکاری', 'منظور شدہ', 'مستند', 'باضابطہ'],
  tr: [/\bresm[iî]\b/i, /\bonayl[ıi]\b/i, /\bonaylanm[ıi]ş\b/i],
  // the adjectives only (the adverb «officiellement», an inauguration date in a stop text, is not a descriptor);
  // (?!\p{L}) and not \b after «é» (ASCII \b)
  fr: [/\bofficiel(?:le)?s?(?!\p{L})/iu, /\bapprouvée?s?(?!\p{L})/iu, /\bagréée?s?(?!\p{L})/iu],
};
const hasForbidden = (s, l) => FORBIDDEN_AR.filter((w) => s.includes(w))
  .concat(FORBIDDEN_EN.filter((re) => re.test(s)).map(String))
  .concat((FORBIDDEN_L10N[l] ?? []).filter((w) => (typeof w === 'string' ? s.includes(w) : w.test(s))).map(String));

// «المسرح الروماني» بلغات الخطوط: التسمية المحلية ونفيُ الأثر الروماني في النص نفسه
const ROMAN_L10N = {
  zh: [/罗马剧场/, '并非古罗马遗迹'],
  de: [/Römische[sn]? Theater/, 'kein antikes römisches Bauwerk'],
  ru: [/Римск[а-яё]* театр/, 'не памятник римской эпохи'],
  ur: [/المسرح الرومانی/, 'رومی دور کے آثار میں سے نہیں'],
  tr: [/Roma Tiyatrosu/, 'Roma dönemine ait bir eser değildir'],
  fr: [/théâtre romain/, 'non un vestige romain'],
};

export const L10N_LANGS = ['zh', 'de', 'ru', 'ur', 'tr', 'fr'];
const same = (a, b) => [...a].sort((a, b) => a.localeCompare(b)).join('\n') === [...b].sort((a, b) => a.localeCompare(b)).join('\n');
// قارئات النص بلغة الصفحة: ar/en من trails.json، وغيرهما من ملف لغته
const isBase = (l) => l === 'ar' || l === 'en';
const stopTx = (l10n, t, s, l) => (isBase(l) ? s[l] : l10n?.[l]?.trails?.[t.slug]?.stops?.[s.key]);
const metaTx = (data, l10n, f, l) => (isBase(l) ? data.meta?.[f]?.[l] : l10n?.[l]?.meta?.[f]);
const srcTitle = (data, l10n, k, l) => {
  if (!isBase(l)) return l10n?.[l]?.sources?.[k];
  const title = data.sources[k].title;
  return typeof title === 'string' ? title : title[l];
};

/** الفحص على ملفات zh/de/ru وحدها: اكتمال المفاتيح ولا وصف رسمي */
export function checkTrailsL10n(data, l10n) {
  const problems = [];
  for (const l of L10N_LANGS) {
    const d = l10n?.[l];
    if (!d) { problems.push(`${l}: ملف الترجمة غائب`); continue; }
    for (const f of ['attribution', 'unescoNote']) if (!d.meta?.[f]?.trim()) problems.push(`${l}: meta.${f} فارغ`);
    if (!same(Object.keys(d.sources ?? {}), Object.keys(data.sources ?? {}))) problems.push(`${l}: مفاتيح المصادر لا تطابق trails.json`);
    for (const [k, v] of Object.entries(d.sources ?? {})) if (!String(v ?? '').trim()) problems.push(`${l}: عنوان المصدر ${k} فارغ`);
    if (!same(Object.keys(d.trails ?? {}), (data.trails ?? []).map((t) => t.slug))) problems.push(`${l}: المسارات لا تطابق trails.json`);
    for (const t of data.trails ?? []) {
      const tx = d.trails?.[t.slug];
      if (!tx) continue;
      for (const f of ['title', 'tagline', 'intro']) {
        if (!tx[f]?.trim()) problems.push(`${l}/${t.slug}: ${f} فارغ`);
        else { const bad = hasForbidden(tx[f], l); if (bad.length) problems.push(`${l}/${t.slug}: ${f} يحمل وصفاً رسمياً (${bad.join('، ')})`); }
      }
      if (!same(Object.keys(tx.stops ?? {}), t.stops.map((s) => s.key))) problems.push(`${l}/${t.slug}: المحطات لا تطابق trails.json`);
      for (const s of t.stops) for (const f of ['name', 'text']) {
        if (tx.stops?.[s.key] && !tx.stops[s.key][f]?.trim()) problems.push(`${l}/${t.slug}/${s.key}: ${f} فارغ`);
      }
      for (const s of t.stops) {
        const text = tx.stops?.[s.key]?.text ?? '';
        const [needle, must] = ROMAN_L10N[l];
        if (needle.test(text) && !text.includes(must)) problems.push(`${l}/${t.slug}/${s.key}: «المسرح الروماني» بلا نفي الأثر الروماني («${must}»)`);
      }
    }
  }
  return problems;
}

const decode = (s) => s
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#0*39;|&#x0*27;|&apos;/gi, "'").replace(/&amp;/g, '&');
const strip = (s) => { let p; do { p = s; s = s.replace(/<[^<>]*>/g, ''); } while (s !== p); return s; };
const count = (s, needle) => s.split(needle).length - 1;

/** الفحص على المصدر وحده */
export function checkTrailsSource(data) {
  const problems = [];
  const langs = ['ar', 'en'];
  for (const t of data.trails ?? []) {
    for (const l of langs) {
      for (const f of ['title', 'tagline', 'intro']) {
        const v = t[l]?.[f];
        if (!v || !String(v).trim()) problems.push(`${t.slug}: ${l}.${f} فارغ`);
        else { const bad = hasForbidden(v); if (bad.length) problems.push(`${t.slug}: ${l}.${f} يحمل وصفاً رسمياً (${bad.join('، ')})`); }
      }
    }
    for (const s of t.stops ?? []) {
      for (const l of langs) for (const f of ['name', 'text']) {
        if (!s[l]?.[f] || !String(s[l][f]).trim()) problems.push(`${t.slug}/${s.key}: ${l}.${f} فارغ`);
      }
      for (const k of s.sources ?? []) if (!data.sources?.[k]) problems.push(`${t.slug}/${s.key}: مفتاح مصدر غير معرَّف «${k}»`);
      if (!(s.sources ?? []).length) problems.push(`${t.slug}/${s.key}: بلا مصادر`);
      const ar = s.ar?.text ?? '', en = s.en?.text ?? '';
      if (ar.includes('المسرح الروماني') && !ar.includes('لا أثر روماني')) problems.push(`${t.slug}/${s.key}: «المسرح الروماني» بلا «لا أثر روماني»`);
      if (/roman theatre/i.test(en) && !en.includes('not a Roman antiquity')) problems.push(`${t.slug}/${s.key}: "Roman Theatre" بلا "not a Roman antiquity"`);
    }
  }
  for (const [k, src] of Object.entries(data.sources ?? {})) {
    if (isRetired(src.url)) problems.push(`sources.${k}: رابط منقطع (aawsat)`);
    if (typeof src.title !== 'string' && !(src.title?.ar && src.title?.en)) problems.push(`sources.${k}: عنوان ناقص بإحدى اللغتين`);
  }
  for (const l of langs) {
    if (!data.meta?.attribution?.[l]) problems.push(`meta.attribution.${l} فارغ`);
    if (!data.meta?.unescoNote?.[l]) problems.push(`meta.unescoNote.${l} فارغ`);
  }
  return problems;
}

/** رأس الصفحة: العنوان والوصف ووسوم og/twitter وh1 — لا وصف رسمي */
const headTexts = (html) => {
  const out = [];
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  if (title) out.push(['title', title]);
  for (const m of html.matchAll(/<meta (?:name|property)="(description|og:title|og:description|twitter:title|twitter:description)" content="([^"]*)"/g)) out.push([m[1], m[2]]);
  for (const m of html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)) out.push(['h1', strip(m[1])]);
  return out.map(([k, v]) => [k, decode(v)]);
};

/**
 * pages: { ar: { index: html, trails: Map(slug → html) }, en: {...}, zh: {...}, de: {...}, ru: {...} }
 * l10n: { zh, de, ru } — محتوى src/data/trails.<lang>.json
 * يعيد { problems, stats }
 */
export function checkTrails(data, pages, l10n) {
  const problems = [...checkTrailsSource(data), ...checkTrailsL10n(data, l10n)];
  const stats = {};
  const trails = [...(data.trails ?? [])].sort((a, b) => a.order - b.order);
  const allStops = trails.flatMap((t) => t.stops);
  if (trails.length !== EXPECT.trails) problems.push(`المصدر ${trails.length} مسارات — المتوقع ${EXPECT.trails}`);
  if (allStops.length !== EXPECT.stops) problems.push(`المصدر ${allStops.length} محطة — المتوقع ${EXPECT.stops}`);
  const srcUnesco = allStops.filter((s) => s.unesco).map((s) => s.key).sort((a, b) => a.localeCompare(b)).join(',');
  if (srcUnesco !== [...EXPECT.unescoStops].sort((a, b) => a.localeCompare(b)).join(',')) problems.push(`محطات اليونسكو في المصدر [${srcUnesco}] ≠ المتوقع`);

  for (const l of ['ar', 'en', ...L10N_LANGS]) {
    if (!isBase(l) && !l10n?.[l]) continue;
    const P = pages?.[l];
    if (!P?.index) { problems.push(`${l}: فهرس المسارات غير منشور`); continue; }
    const st = { pages: P.trails.size, stops: 0, badges: 0, landmarks: 0, sources: 0 };
    stats[l] = st;
    const attr = metaTx(data, l10n, 'attribution', l) ?? '';
    const note = metaTx(data, l10n, 'unescoNote', l) ?? '';
    const checkHead = (rel, html) => {
      for (const [k, v] of headTexts(html)) { const bad = hasForbidden(v, l); if (bad.length) problems.push(`${rel}: ${k} يحمل وصفاً رسمياً (${bad.join('، ')})`); }
      const langs = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((m) => m[1]).sort((a, b) => a.localeCompare(b)).join(',');
      if (langs !== 'ar,de,en,fr,ru,tr,ur,x-default,zh') problems.push(`${rel}: hreflang [${langs}] — المتوقع اللغات الثماني وx-default`);
      const notes = count(html, 'data-unesco-note');
      if (notes !== 1) problems.push(`${rel}: ملاحظة اليونسكو ${notes} مرة — المطلوب مرة واحدة`);
      else if (!decode(html).includes(note)) problems.push(`${rel}: نص ملاحظة اليونسكو لا يطابق المصدر`);
    };

    // الفهرس: الإسناد في الرأس (داخل الهيرو قبل القائمة) وبطاقة لكل مسار
    const idx = P.index;
    checkHead(`${l}/trails/index`, idx);
    const attrAt = idx.indexOf('data-trail-attribution');
    const listAt = idx.indexOf('data-trail-card');
    const heroAt = idx.indexOf('page-hero');
    if (attrAt === -1 || !decode(idx).includes(attr)) problems.push(`${l}/trails/index: الإسناد غائب أو لا يطابق المصدر`);
    else if (!(heroAt !== -1 && heroAt < attrAt && attrAt < listAt)) problems.push(`${l}/trails/index: الإسناد ليس في رأس الصفحة`);
    const cards = count(idx, 'data-trail-card=');
    if (cards !== EXPECT.trails) problems.push(`${l}/trails/index: ${cards} بطاقات — المتوقع ${EXPECT.trails}`);

    // صفحات المسار
    if (P.trails.size !== EXPECT.trails) problems.push(`${l}: ${P.trails.size} صفحة مسار منشورة — المتوقع ${EXPECT.trails}`);
    for (const t of trails) {
      const html = P.trails.get(t.slug);
      const rel = `${l}/trails/${t.slug}`;
      if (!html) { problems.push(`${rel}: غير منشورة`); continue; }
      checkHead(rel, html);
      const segs = html.split('data-stop="').slice(1);
      const keys = segs.map((s) => s.slice(0, s.indexOf('"')));
      if (keys.join(',') !== t.stops.map((s) => s.key).join(',')) problems.push(`${rel}: المحطات [${keys}] ≠ المصدر مرتّباً`);
      st.stops += segs.length;
      segs.forEach((seg, i) => {
        const end = seg.indexOf('data-unesco-note');
        const body = end === -1 ? seg : seg.slice(0, end);
        const s = t.stops[i];
        if (!s) return;
        const badge = body.includes('data-unesco-badge');
        if (badge) st.badges++;
        if (badge !== s.unesco) problems.push(`${rel}/${s.key}: شارة اليونسكو ${badge ? 'ظاهرة' : 'غائبة'} و unesco=${s.unesco}`);
        const text = body.match(/<p class="trd-text"[^>]*>([\s\S]*?)<\/p>/)?.[1];
        if (text === undefined || decode(strip(text)) !== stopTx(l10n, t, s, l)?.text) problems.push(`${rel}/${s.key}: نص المحطة المنشور لا يطابق المصدر حرفياً`);
        if (body.includes('data-landmark-link')) st.landmarks++;
        const links = [...body.matchAll(/<a\b([^>]*\bdata-source="([^"]+)"[^>]*)>([\s\S]*?)<\/a>/g)];
        st.sources += links.length;
        if (links.map((m) => m[2]).join(',') !== s.sources.join(',')) problems.push(`${rel}/${s.key}: المصادر [${links.map((m) => m[2])}] ≠ [${s.sources}]`);
        for (const m of links) {
          const src = data.sources[m[2]];
          if (!src) continue;
          const href = decode(m[1].match(/href="([^"]*)"/)?.[1] ?? '');
          if (href !== src.url) problems.push(`${rel}/${s.key}: رابط ${m[2]} ≠ المصدر`);
          if (!/target="_blank"/.test(m[1]) || !/rel="noopener"/.test(m[1])) problems.push(`${rel}/${s.key}: رابط ${m[2]} بلا target=_blank rel=noopener`);
          const want = srcTitle(data, l10n, m[2], l);
          if (decode(strip(m[3])).trim() !== want) problems.push(`${rel}/${s.key}: عنوان ${m[2]} ≠ المصدر`);
        }
        // مصادر محطة الأصفر: رابط الصحيفة المنقطع لا يعود، ومصدر واس حاضر
        if (s.key === 'al-asfar-lake') {
          const urls = urlsIn(body);
          if (urls.some(isRetired)) problems.push(`${rel}/${s.key}: رابط مصدر منقطع (aawsat) منشور`);
          if (!urls.some((u) => u === ASFAR_SPA_URL)) problems.push(`${rel}/${s.key}: مصدر واس غائب`);
        }
      });
      // الإسناد في ذيل الصفحة: بعد آخر محطة
      const a = html.lastIndexOf('data-trail-attribution');
      const lastStop = html.lastIndexOf('data-stop="');
      if (a === -1 || !decode(html).includes(attr)) problems.push(`${rel}: الإسناد غائب أو لا يطابق المصدر`);
      else if (a < lastStop) problems.push(`${rel}: الإسناد ليس في ذيل الصفحة`);
    }
    if (st.stops !== EXPECT.stops) problems.push(`${l}: ${st.stops} محطة منشورة — المتوقع ${EXPECT.stops}`);
    if (st.badges !== EXPECT.unescoStops.length) problems.push(`${l}: ${st.badges} شارة يونسكو — المتوقع ${EXPECT.unescoStops.length}`);
    const wantLinks = EXPECT.stops - EXPECT.unlinkedStops.length;
    if (st.landmarks !== wantLinks) problems.push(`${l}: ${st.landmarks} رابط معلم — المتوقع ${wantLinks}`);
  }
  return { problems, stats };
}
