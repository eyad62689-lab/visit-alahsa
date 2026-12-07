// Phase 5, batch p5-advisor: the advisor serves French. Writes the reviewed interface strings (advisor.* of ui.fr),
// adds fr to the advisor function's languages, lets /fr/ pages send their own language, and writes French entries
// into the knowledge base (src/pages/data/advisor-kb.json.ts) with French links where the French page is built.
// The tests follow (tools/test-advisor.mjs). Re-runnable: marker regions or single edits that are no-ops once made.
//
//   node fr-translation/output/phase-5/apply-advisor.mjs          write
//   node fr-translation/output/phase-5/apply-advisor.mjs --check  exit 1 if any file would change
//
// Wording not in final.json: the French topic keywords of the anonymous usage statistics (matched, never shown).
// Each one is a French form found in fr-translation/glossary/termbase.json, checked below on every run.
import fs from 'node:fs';
import path from 'node:path';
import { q, sq, take, loadBatches, reportUnused, region, edit, rd, src, uiRegion, verifyUiBlocks, REPO, finish } from './_apply-lib.mjs';

/** Removes `text` (a stale comment) when present; nothing on a re-run. */
const drop = (rel, text) => { const o = rd(rel); if (o.s.split(text).length > 2) throw new Error(`${rel}: text to drop found more than once`); o.s = o.s.replace(text, ''); };

const B = loadBatches(['p5-advisor']);

// ───────────── ui.ts ─────────────
uiRegion('p5-advisor-ui', Object.keys(B.FR).filter((k) => k.startsWith('ui:')).map((k) => [k.slice(3), take(B, k)]));

// ───────────── advisor function ─────────────
const CORE = 'netlify/functions/advisor/core.mjs';
edit(CORE, '/** اللغات السبع — بالترتيب نفسه في src/i18n/langs.ts */', '/** اللغات الثماني — بالترتيب نفسه في src/i18n/langs.ts */');
edit(CORE, "export const LANGS = ['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr']\n", "export const LANGS = ['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr', 'fr']\n");
edit(CORE, "ur: 'Urdu', tr: 'Turkish' }\n", "ur: 'Urdu', tr: 'Turkish', fr: 'French' }\n");
edit(CORE, '(Arabic, English, Chinese, German, Russian, Urdu, Turkish), reply', '(Arabic, English, Chinese, German, Russian, Urdu, Turkish, French), reply');
edit(CORE, '// - كلمة لاتينية (en/de/tr) تطابق', '// - كلمة لاتينية (en/de/tr/fr) تطابق');

// French topic keywords: Latin words match a whole word, `*` a word prefix (classifyTopics). Each stem is a French
// form of the termbase; words that would match common French words of another sense are left out
// (ferme: "closes", été: "been", fort: "strong", parcours for parc*, plateau for plat*).
const FR_TOPICS = {
  plan: ['itinéraire*', 'programme*', 'voyage*', 'visiter', 'visite*', 'journée*', 'vacances'],
  hours: ['horaire*', 'tarif*', 'ouvert*', 'fermé*', 'gratuit*', 'entrée', 'prix'],
  food: ['restaurant*', 'cuisine', 'café*', 'plats', 'repas'],
  shopping: ['souk*', 'boutique*', 'dattes', 'datte', 'marché*', 'cadeau*', 'achat*', 'bisht', 'poterie'],
  events: ['événement*', 'festival*', 'exposition*', 'saison*', 'tournoi*'],
  stay: ['hôtel*', 'séjourner', 'séjour', 'chalet*', 'chambre*', 'nuits'],
  transport: ['aéroport*', 'gare', 'autoroute', 'route', 'accès', 'déplacements', 'transport*', 'vol'],
  family: ['enfant*', 'famille*'],
  sights: ['musée*', 'palais', 'mosquée*', 'grotte*', 'patrimoine', 'historique*', 'forteresse*', 'site', 'sites', 'montagne', 'archéolog*'],
  nature: ['parc', 'parcs', 'jardin*', 'oasis', 'palmier*', 'palmeraie*', 'fermes', 'source*', 'lac', 'désert*', 'dune*', 'plage*', 'nature', 'oiseaux', 'sable*', 'mer', 'puits'],
  weather: ['hiver'],
  contact: ['contact*', 'signaler', 'erreur*', 'numéro*'],
  visa: ['visa*'],
};
{
  const terms = JSON.parse(fs.readFileSync(path.join(REPO, 'fr-translation', 'glossary', 'termbase.json'), 'utf8')).terms;
  const words = new Set();
  for (const t of terms) if (typeof t.fr === 'string') for (const w of t.fr.toLowerCase().split(/[^\p{L}\p{M}-]+/u)) if (w) words.add(w);
  const missing = Object.values(FR_TOPICS).flat().filter((w) => (w.endsWith('*') ? ![...words].some((x) => x.startsWith(w.slice(0, -1))) : !words.has(w)));
  if (missing.length) throw new Error(`French topic words not in the termbase: ${missing.join(', ')}`);
}
region(CORE, 'advisor-fr-topics', [
  '// French keywords (fr-translation phase 5, apply-advisor.mjs): French forms of fr-translation/glossary/termbase.json.',
  '// A French question (lang fr) is matched against this list alone, and this list never tags another language:',
  '// keywords of other languages (German quelle*, English site) would otherwise tag common French words.',
  `const TOPIC_WORDS_FR = {\n${Object.entries(FR_TOPICS).map(([k, ws]) => `  ${k}: [${ws.map((w) => sq(w)).join(', ')}],`).join('\n')}\n}`,
  '',
  '',
].join('\n'), '/** تطبيع للمطابقة: ');
edit(CORE, "const TOPIC_MATCHERS = Object.entries(TOPIC_WORDS).map(([topic, words]) => [topic, words.map((w) => {\n  const n = normalizeAr(w)\n  if (!LATIN_WORD.test(n)) return { mode: 'sub', w: n }\n  return n.endsWith('*') ? { mode: 'prefix', w: n.slice(0, -1) } : { mode: 'word', w: n }\n})])\n",
  "const toMatchers = (table) => Object.entries(table).map(([topic, words]) => [topic, words.map((w) => {\n  const n = normalizeAr(w)\n  if (!LATIN_WORD.test(n)) return { mode: 'sub', w: n }\n  return n.endsWith('*') ? { mode: 'prefix', w: n.slice(0, -1) } : { mode: 'word', w: n }\n})])\nconst TOPIC_MATCHERS = toMatchers(TOPIC_WORDS)\n// fr: French questions use the French list alone (TOPIC_WORDS_FR)\nconst TOPIC_MATCHERS_FR = toMatchers(TOPIC_WORDS_FR)\n");
edit(CORE, "/** مواضيع السؤال من كلمات مفتاحية (قواعد المطابقة فوق TOPIC_WORDS) */\nexport function classifyTopics(text) {",
  "/** مواضيع السؤال من كلمات مفتاحية (قواعد المطابقة فوق TOPIC_WORDS); lang 'fr' uses TOPIC_WORDS_FR alone */\nexport function classifyTopics(text, lang) {");
edit(CORE, '  return TOPIC_MATCHERS.filter(([, ms]) => ms.some((m) => matches(m, norm, tokens))).map(([topic]) => topic)',
  "  return (lang === 'fr' ? TOPIC_MATCHERS_FR : TOPIC_MATCHERS).filter(([, ms]) => ms.some((m) => matches(m, norm, tokens))).map(([topic]) => topic)");
edit(CORE, '    topics: classifyTopics(last),', '    topics: classifyTopics(last, lang),');
edit('netlify/functions/advisor/advisor.mjs', "topics: classifyTopics(messages[messages.length - 1].content) })",
  "topics: classifyTopics(messages[messages.length - 1].content, lang) })");

// ───────────── Advisor.astro: /fr/ pages send their own language ─────────────
const ADV = 'src/components/Advisor.astro';
drop(ADV, '// fr: the advisor does not serve French yet (LANGS in netlify/functions/advisor/core.mjs), so it talks\n// English on /fr/ (data-lang below) until its advisor batch lands.\n');
edit(ADV, '// النصوص: advisor.* في ui.ts باللغات السبع (zh/de/ru/ur/tr عبر خطوط ترجمتها، دفعة advisor-ui).',
  '// النصوص: advisor.* في ui.ts باللغات الثماني (zh/de/ru/ur/tr عبر خطوط ترجمتها، دفعة advisor-ui؛ fr دفعة p5-advisor).');
edit(ADV, "data-lang={lang === 'fr' ? 'en' : lang}", 'data-lang={lang}');

// ───────────── knowledge base ─────────────
const KB = 'src/pages/data/advisor-kb.json.ts';
edit(KB, "// اللغات السبع كلها في قاعدة المعرفة (التركية منذ دفعة advisor-ui بخطها).\n// fr stays out of the knowledge base until its advisor batch lands: the advisor talks English on /fr/\n// (Advisor.astro), and no French entries are written before that.\nconst L_ALL: readonly Lang[] = LANGS.filter((l) => l !== 'fr');",
  "// اللغات الثماني كلها في قاعدة المعرفة (التركية منذ دفعة advisor-ui بخطها، والفرنسية منذ دفعة p5-advisor).\nconst L_ALL: readonly Lang[] = LANGS;");
edit(KB, "      if (!isUnlisted(h)) href[l] = h;\n    }\n  }\n  const thin = isThinAttraction(e);",
  "      if (!isUnlisted(h)) href[l] = h;\n    }\n  }\n  // fr: an attraction page exists once it carries body_fr (title_fr alone is a translated card)\n  if (e.data.body_fr) { const h = attractionHref(e.data, 'fr'); if (!isUnlisted(h)) href.fr = h; }\n  const thin = isThinAttraction(e);");
edit(KB, "  for (const l of ['zh', 'de', 'ru', 'ur', 'tr'] as const) {\n    const body = d[`body_$" + "{l}`];",
  "  for (const l of ['zh', 'de', 'ru', 'ur', 'tr', 'fr'] as const) {\n    const body = d[`body_$" + "{l}`];");
edit(KB, "tr: '/tr/restaurants-cafes/', fr: '/en/restaurants-cafes/' }; // fr: falls back to English until its batch lands",
  "tr: '/tr/restaurants-cafes/', fr: '/fr/restaurants-cafes/' };");
edit(KB, "tr: '/tr/stay/', fr: '/en/stay/' };", "tr: '/tr/stay/', fr: '/fr/stay/' };");
drop(KB, "    // a language outside L_ALL (fr) stays out of the knowledge base with the rest of its pages\n");
edit(KB, "  const langs: TrailLang[] = ['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr'];", "  const langs: TrailLang[] = ['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr', 'fr'];");
edit(KB, "tr: '/tr/food/', fr: '/en/food/' };", "tr: '/tr/food/', fr: '/fr/food/' };");
edit(KB, "tr: '/tr/fruits/', fr: '/en/fruits/' };", "tr: '/tr/fruits/', fr: '/fr/fruits/' };");
edit(KB, 'DISH_GROUPS_UR, DISH_GROUPS_TR, type DishGroup }', 'DISH_GROUPS_UR, DISH_GROUPS_TR, DISH_GROUPS_FR, type DishGroup }');
edit(KB, 'tr: DISH_GROUPS_TR, fr: DISH_GROUPS_EN };', 'tr: DISH_GROUPS_TR, fr: DISH_GROUPS_FR };');
edit(KB, 'tr: `/tr/$' + '{latin}`, fr: `/en/$' + '{latin}`,', 'tr: `/tr/$' + '{latin}`, fr: `/fr/$' + '{latin}`,');
edit(KB, "ru: '/ru/', ur: '/ur/', tr: '/tr/' } },", "ru: '/ru/', ur: '/ur/', tr: '/tr/', fr: '/fr/' } },");
edit(KB, "ru: '/ru/plan/', tr: '/tr/plan/' } },", "ru: '/ru/plan/', tr: '/tr/plan/', fr: '/fr/plan/' } },");
edit(KB, "(['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr'] as TrailLang[]).map((l) => [l, trailsIndexHref(l)])",
  "(['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr', 'fr'] as TrailLang[]).map((l) => [l, trailsIndexHref(l)])");
edit(KB, "ru: '/ru/blog/', tr: '/tr/blog/' } },", "ru: '/ru/blog/', tr: '/tr/blog/', fr: '/fr/blog/' } },");
edit(KB, "href: { ar: aboutHref('ar'), en: aboutHref('en') } },", "href: { ar: aboutHref('ar'), en: aboutHref('en'), fr: aboutHref('fr') } },");

// ───────────── tests ─────────────
const T = 'tools/test-advisor.mjs';
edit(T, "ok(!validateRequest({ ...good, lang: 'fr' }).ok, 'لغة خارج السبع تُرفض');\nok(LANGS.length === 7 && ",
  "ok(!validateRequest({ ...good, lang: 'it' }).ok, 'لغة خارج الثماني تُرفض');\nok(LANGS.length === 8 && ");
edit(T, "'التركية لغة سابعة مقبولة');\n", "'التركية لغة سابعة مقبولة');\nok(validateRequest({ ...good, lang: 'fr', page: '/fr/attractions/jabal-al-qarah/' }).lang === 'fr', 'الفرنسية لغة ثامنة مقبولة');\n");
edit(T, "ok(pageContext(kb, 'tr', '/tr/attractions/jabal-al-qarah/').includes('[jabal-al-qarah]'), 'سياق الصفحة التركية يطابق معلمها');\n",
  "ok(pageContext(kb, 'tr', '/tr/attractions/jabal-al-qarah/').includes('[jabal-al-qarah]'), 'سياق الصفحة التركية يطابق معلمها');\n" +
  "const sysFr = buildSystem('fr', 'KB');\n" +
  "ok(sysFr[0].text.includes('Reply in French') && sysFr[1].text.includes('language: French'), 'الفرنسية تُسمّى في القواعد وفي رأس البطاقة');\n" +
  "const frCard = renderKb(kb, 'fr');\n" +
  "ok(frCard.includes('/fr/attractions/') && !/\\/en\\/(attractions|events|plan-your-trip|souqs-parks-farms|food|fruits|stay|restaurants-cafes)\\/(?=[\\s)\\]]|$)/m.test(frCard), 'بطاقة الفرنسية تحيل إلى فهارسها لا إلى الإنجليزية');\n" +
  "ok(pageContext(kb, 'fr', '/fr/attractions/jabal-al-qarah/').includes('[jabal-al-qarah]'), 'سياق الصفحة الفرنسية يطابق معلمها');\n");
// TOPIC_CASES and FALSE_FRIENDS keep the seven languages classified without a language; the French questions
// are classified with lang 'fr' in their own region (French has its own keyword list).
edit(T, '// سؤال طبيعي لكل موضوع بكل لغة من لغات الموقع الثماني', "// سؤال طبيعي لكل موضوع بكل لغة من لغات الموقع السبع");
const FR_CASES = {
  plan: 'Pouvez-vous proposer un programme de deux jours ?',
  hours: 'Quels sont les horaires du musée ?',
  food: 'Où trouver un bon restaurant ?',
  shopping: 'Où acheter des dattes ?',
  events: 'Quels événements ce mois-ci ?',
  stay: 'Pouvez-vous conseiller un hôtel ?',
  transport: 'Comment venir depuis l’aéroport ?',
  family: 'Est-ce adapté aux enfants ?',
  sights: 'Quels musées visiter ?',
  nature: 'Y a-t-il des parcs ou un lac ?',
  weather: 'Fait-il froid en hiver ?',
  contact: 'Comment vous contacter ?',
  visa: 'Ai-je besoin d’un visa ?',
};
for (const frq of Object.values(FR_CASES)) drop(T, `, ${q(frq)}`);
edit(T, '($' + '{Object.keys(TOPIC_CASES).length} موضوعاً × 8 لغات)', '($' + '{Object.keys(TOPIC_CASES).length} موضوعاً × 7 لغات)');
drop(T, "  ['Le musée ferme à 18 h ?', 'nature'], ['Il a été fermé hier', 'weather'], ['Un parcours à pied', 'nature'],\n");
// French false friends: «quelle»/«quel» (German quelle*), «ferme» (closes, not farm), «été» (been, not summer),
// «parcours» (not parc*); and the French list must not tag a question in another language.
const FR_FALSE = [
  ['Le musée ferme à quelle heure ?', 'nature'], ['Quelle est l’heure d’ouverture du musée ?', 'nature'], ['Quel temps fait-il ?', 'nature'],
  ['Il a été fermé hier', 'weather'], ['Un parcours à pied', 'nature'],
];
region(T, 'advisor-fr-topics-test', [
  '// French questions are classified with lang fr against the French keyword list (classifyTopics(text, \'fr\'))',
  `const FR_TOPIC_CASES = {\n${Object.entries(FR_CASES).map(([k, v]) => `  ${k}: ${q(v)},`).join('\n')}\n};`,
  "const frMissed = Object.entries(FR_TOPIC_CASES).filter(([topic, q]) => !classifyTopics(q, 'fr').includes(topic)).map(([topic, q]) => `$" + "{topic}: $" + "{q}`);",
  "ok(frMissed.length === 0, `كل موضوع يُلتقط بالفرنسية ($" + "{Object.keys(FR_TOPIC_CASES).length} موضوعاً)`, frMissed.join(' | '));",
  `const FR_FALSE_FRIENDS = [\n${FR_FALSE.map(([s, t]) => `  [${q(s)}, ${q(t)}],`).join('\n')}\n];`,
  "const frWrong = FR_FALSE_FRIENDS.filter(([q, topic]) => classifyTopics(q, 'fr').includes(topic)).map(([q, topic]) => `$" + "{topic}: $" + "{q}`);",
  "ok(frWrong.length === 0, `لا وسم فرنسي بكلمة لغة أخرى أو بكلمة شائعة ($" + "{FR_FALSE_FRIENDS.length} حالة)`, frWrong.join(' | '));",
  `ok(classifyTopics(${q(FR_FALSE[1][0])}, 'fr').includes('hours'), 'سؤال «Quelle est…» عن المواعيد يُوسم hours لا nature');`,
  "ok(classifyTopics('Quelle est la plus belle source ?', 'de').includes('nature'), 'بلا lang fr تبقى القوائم كما هي (quelle* الألمانية)');",
  "ok(classifyTopics('Le prix du vol', 'en').length === 0 && classifyTopics('Le prix du vol', 'fr').length === 2, 'القائمة الفرنسية لا توسم لغة أخرى');",
  '',
].join('\n'), "const secret = 'رقمي 0551234567 وأبي مطعم';");

reportUnused(B, {});
await verifyUiBlocks([['ar', 'advisor.open', src('src/i18n/ui.ts').match(/\n {4}'advisor\.open': '([^']*)'/)[1]], ['fr', 'advisor.title', B.FR['ui:advisor.title']]]);
finish('p5-advisor');
