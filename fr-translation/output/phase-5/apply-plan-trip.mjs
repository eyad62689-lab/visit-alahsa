// Phase 5, batch p5-plan-trip: writes the reviewed French text into the site sources so that
// /fr/plan-your-trip/ builds, wired as the Turkish page is (PlanTripView fr block, the itineraries list, the
// hours-and-fees table, the trip planner in French, the page file, the alt maps of the other languages, the sitemap row).
// Re-runnable: text sits in marker regions (`@fr-apply:begin/end <id>`) or in single edits that are no-ops once made.
//
//   node fr-translation/output/phase-5/apply-plan-trip.mjs          write
//   node fr-translation/output/phase-5/apply-plan-trip.mjs --check  exit 1 if any file would change
//
// Wording not in final.json: none. The hours column head «Horaires» and the fees head «Tarifs» are the labels
// of the French visit cards (label_fr of the attractions), read by practicalTable as for every language.
import { q, take, loadBatches, reportUnused, region, edit, gen, rd, src, uiRegion, verifyUiBlocks, frSource, finish } from './_apply-lib.mjs';
import { localizeArg } from '../phase-3/_extract/lib.mjs';

const B = loadBatches(['p5-plan-trip']);

// ───────────── ui.ts ─────────────
const uiPairs = Object.keys(B.FR).filter((k) => k.startsWith('ui:')).map((k) => [k.slice(3), take(B, k)]);
uiRegion('p5-plan-trip-ui', uiPairs);

// ───────────── PlanTripView ─────────────
const V = 'src/components/views/PlanTripView.astro';
edit(V, "// fr: falls back to English until its batch lands (fr is not in HOME_LANGS and has no /fr/plan-your-trip/ yet)\nconst planLang: HomeLang = lang === 'fr' ? 'en' : lang;\n",
  'const planLang: HomeLang = lang;\n');
edit(V, "const posts = ar || lang === 'en' || lang === 'ru' || lang === 'de' || lang === 'zh' ? await getCollection(",
  "const posts = ar || lang === 'en' || lang === 'ru' || lang === 'de' || lang === 'zh' || lang === 'fr' ? await getCollection(");
edit(V, "const itinItems = ar || lang === 'en' || lang === 'ru' || lang === 'de' || lang === 'zh' ? ITIN.items",
  "const itinItems = ar || lang === 'en' || lang === 'ru' || lang === 'de' || lang === 'zh' || lang === 'fr' ? ITIN.items");
region(V, 'PlanTripView-fr-itin', [
  '// French itineraries block (fr-translation phase 5, apply-plan-trip.mjs; p5-plan-trip/final.json)',
  'const FR_ITIN = {',
  `  h: ${q(take(B, 'PlanTripView@ITIN.h'))},`,
  `  lead: ${q(take(B, 'PlanTripView@ITIN.lead'))},`,
  '  items: [',
  `    { href: postHref('24-hours-itinerary'), h: ${q(take(B, 'PlanTripView@ITIN.h.2'))}, d: ${q(take(B, 'PlanTripView@ITIN.d'))} },`,
  `    { href: postHref('48-hours-itinerary'), h: ${q(take(B, 'PlanTripView@ITIN.h.3'))}, d: ${q(take(B, 'PlanTripView@ITIN.d.2'))} },`,
  `    { href: '#ch-plan', h: ${q(take(B, 'PlanTripView@ITIN.h.4'))}, d: ${q(take(B, 'PlanTripView@ITIN.d.3'))} },`,
  '  ],',
  '};',
  '',
].join('\n'), 'const ITIN = ar\n');
edit(V, "  : lang === 'de'\n  ? {\n      h: 'Welche Route", "  : lang === 'fr'\n  ? FR_ITIN\n  : lang === 'de'\n  ? {\n      h: 'Welche Route");

const arC = localizeArg(src(V), 'C').ar;
const frC = frSource(B, arC, 'PlanTripView', { indent: '  ' });
region(V, 'PlanTripView-fr', `  // fr-translation phase 5 (apply-plan-trip.mjs; p5-plan-trip/final.json)\n  fr: ${frC},\n`,
  (s) => { const i = s.indexOf('\n});\n\nconst zh = lang === \'zh\';'); return i < 0 ? -1 : i + 1; }, { indent: '  ' });

edit(V, "const tr = lang === 'tr';\nconst browseHref", "const tr = lang === 'tr';\nconst fr = lang === 'fr';\nconst browseHref");
edit(V, "tr ? '/tr/attractions/' : '/en/attractions/';", "tr ? '/tr/attractions/' : fr ? '/fr/attractions/' : '/en/attractions/';");
// tripHref: set by apply-links.mjs (myTripHref from src/lib/routes.ts), which runs after this script.
edit(V, "ur ? '/ur/' : tr ? '/tr/' : '/en/', siteUrl).href },", "ur ? '/ur/' : tr ? '/tr/' : fr ? '/fr/' : '/en/', siteUrl).href },");
edit(V, "        {/* أدوات السفر — عربي/إنجليزي فقط (src/lib/routes.ts TOOLS_ALT) */}\n        {(lang === 'ar' || lang === 'en') && (",
  "        {/* travel tools: the languages of src/lib/routes.ts TOOLS_ALT (ar, en, fr) */}\n        {(lang === 'ar' || lang === 'en' || lang === 'fr') && (");

// ───────────── hours-and-fees table ─────────────
const TB = 'src/lib/tables.ts';
edit(TB, "|Часы работы|اوقات|Ziyaret saatleri)$/", "|Часы работы|اوقات|Ziyaret saatleri|Horaires)$/");
edit(TB, "ur: 'سیاحتی مقام', tr: 'Gezilecek yer' } as Partial", `ur: 'سیاحتی مقام', tr: 'Gezilecek yer', fr: ${q(take(B, 'tables:practical.nameHead'))} } as Partial`);
edit(TB, "en: 'Hours and fees — as shown on each attraction’s visit card' } as Partial",
  `en: 'Hours and fees — as shown on each attraction’s visit card', fr: ${q(take(B, 'tables:practical.caption'))} } as Partial`);

// ───────────── trip planner: French trail names and Friday sentence (trails.fr.json) ─────────────
edit('src/lib/plan-data.ts', "  // fr: no French trail texts yet, so trail names and the Friday sentence fall back to English\n  const trailLang: TrailLang = lang === 'fr' ? 'en' : lang;\n",
  '  const trailLang: TrailLang = lang;\n');

// ───────────── page, alt maps, sitemap ─────────────
const ALT = "const alt = { ar: '/خطط/', en: '/en/plan-your-trip/', zh: '/zh/plan-your-trip/', de: '/de/plan-your-trip/', ru: '/ru/plan-your-trip/', ur: '/ur/plan-your-trip/', tr: '/tr/plan-your-trip/', fr: '/fr/plan-your-trip/' };";
gen('src/pages/fr/plan-your-trip/index.astro', [
  '---',
  '// French "Préparer votre voyage" page: the fr block of PlanTripView (fr-translation phase 5, batch p5-plan-trip).',
  "import PlanTripView from '../../../components/views/PlanTripView.astro';",
  ALT,
  '---',
  '<PlanTripView lang="fr" alt={alt} />',
  '',
].join('\n'), rd('src/pages/tr/plan-your-trip/index.astro').crlf);
for (const l of ['خطط', 'en', 'zh', 'de', 'ru', 'ur', 'tr']) {
  const rel = l === 'خطط' ? 'src/pages/خطط/index.astro' : `src/pages/${l}/plan-your-trip/index.astro`;
  edit(rel, "tr: '/tr/plan-your-trip/' };", "tr: '/tr/plan-your-trip/', fr: '/fr/plan-your-trip/' };");
}
edit('src/lib/page-dates.ts', "tr: '/tr/plan-your-trip/', lastmod: dateOf(`$" + "{V}PlanTripView.astro`)",
  "tr: '/tr/plan-your-trip/', fr: '/fr/plan-your-trip/', lastmod: dateOf(`$" + "{V}PlanTripView.astro`)");

reportUnused(B, {
  'HomeEventsNow@C.': 'the seasonal events block shows on ar/en only (evLang), as on the Turkish page',
  'PlanTripView@MORE': 'the MORE links (Saudipedia, about, itineraries under answers) are ar/en/ru/de only; empty for fr as for tr',
});
await verifyUiBlocks([['ar', 'plan.visa', 'دليل التأشيرات'], ['tr', 'plan.tableEvent', 'etkinlik'], ['fr', 'plan.visa', B.FR['ui:plan.visa']]]);
finish('p5-plan-trip');
