// Phase 5, batch p5-maps-mytrip: writes the reviewed French text into the site sources so that /fr/map/,
// /fr/terrain-map/ and /fr/plan/ build, wired as the Turkish pages are (MapView, TerrainMapView, PlanView,
// the landmarks GeoJSON, FR_STATIC, the page files and the alt maps of the other languages, the sitemap row).
// Re-runnable: text sits in marker regions (`@fr-apply:begin/end <id>`) or in single edits that are no-ops once made.
//
//   node fr-translation/output/phase-5/apply-maps-mytrip.mjs          write
//   node fr-translation/output/phase-5/apply-maps-mytrip.mjs --check  exit 1 if any file would change
//
// Wording not in final.json: the count noun of the map lead, «lieu»/«lieux», is ruling 12 of RULINGS.md
// (the tourist place is lieu(x) throughout phase 5). Attraction names and summaries come from title_fr/summary_fr.
import { q, take, loadBatches, reportUnused, region, edit, gen, rd, uiRegion, verifyUiBlocks, finish } from './_apply-lib.mjs';

const B = loadBatches(['p5-maps-mytrip']);

// ───────────── ui.ts ─────────────
const uiPairs = Object.keys(B.FR).filter((k) => k.startsWith('ui:')).map((k) => [k.slice(3), take(B, k)]);
uiRegion('p5-maps-mytrip-ui', uiPairs);

// ───────────── MapView ─────────────
const MAP = 'src/components/views/MapView.astro';
edit(MAP, "const tr = lang === 'tr';\n", "const tr = lang === 'tr';\n// fr (phase 5): all attractions carry title_fr/summary_fr; their pages are gated by body_fr\nconst fr = lang === 'fr';\n");
edit(MAP, "tr ? (e.data.title_tr ?? e.data.title_en ?? e.data.title) : (e.data.title_en ?? e.data.title),",
  "tr ? (e.data.title_tr ?? e.data.title_en ?? e.data.title) : fr ? (e.data.title_fr ?? e.data.title_en ?? e.data.title) : (e.data.title_en ?? e.data.title),");
edit(MAP, "(tr && !e.data.title_tr) ? 'en' : lang),", "(tr && !e.data.title_tr) || (fr && !e.data.body_fr) ? 'en' : lang),");
edit(MAP, "tr ? (e.data.summary_tr ?? e.data.summary_en ?? e.data.summary) : (e.data.summary_en ?? e.data.summary),",
  "tr ? (e.data.summary_tr ?? e.data.summary_en ?? e.data.summary) : fr ? (e.data.summary_fr ?? e.data.summary_en ?? e.data.summary) : (e.data.summary_en ?? e.data.summary),");
edit(MAP, "$" + "{tr ? ` $" + "{e.data.title_tr ?? ''} $" + "{e.data.area_tr ?? ''}` : ''}`,", "$" + "{tr ? ` $" + "{e.data.title_tr ?? ''} $" + "{e.data.area_tr ?? ''}` : ''}$" + "{fr ? ` $" + "{e.data.title_fr ?? ''}` : ''}`,");
edit(MAP, "ur ? 'ur' : tr ? 'tr' : 'en'));", "ur ? 'ur' : tr ? 'tr' : fr ? 'fr' : 'en'));");
region(MAP, 'MapView-fr', [
  '// French lead (fr-translation phase 5, apply-maps-mytrip.mjs): pre/link from p5-maps-mytrip/final.json, the',
  '// count noun lieu/lieux from RULINGS.md (ruling 12), the link to the French getting-around page.',
  `const LOC_FR = { word: points.length === 1 ? 'lieu' : 'lieux', phrase: '', pre: ${q(take(B, 'MapView@loc.pre'))}, link: ${q(take(B, 'MapView@loc.link'))}, post: '.', href: TRANSPORT_ALL.fr };`,
  '',
].join('\n'), 'const loc = ar\n');
edit(MAP, "href: TRANSPORT_ALL.de }\n        : null;", "href: TRANSPORT_ALL.de }\n        : fr\n          ? LOC_FR\n          : null;");
edit(MAP, "ur ? '/ur/' : tr ? '/tr/' : '/en/', siteUrl).href },", "ur ? '/ur/' : tr ? '/tr/' : fr ? '/fr/' : '/en/', siteUrl).href },");

// ───────────── TerrainMapView ─────────────
const TMAP = 'src/components/views/TerrainMapView.astro';
edit(TMAP, "      : lang === 'tr' ? (e.data.title_tr ?? e.data.title_en ?? e.data.title)\n      : (e.data.title_en ?? e.data.title),",
  "      : lang === 'tr' ? (e.data.title_tr ?? e.data.title_en ?? e.data.title)\n      : lang === 'fr' ? (e.data.title_fr ?? e.data.title_en ?? e.data.title)\n      : (e.data.title_en ?? e.data.title),");
edit(TMAP, '    href: attractionHref(e.data, lang),\n', "    // fr: an attraction page exists once it carries body_fr\n    href: attractionHref(e.data, lang === 'fr' && !e.data.body_fr ? 'en' : lang),\n");
region(TMAP, 'TerrainMapView-fr', [
  '// French tab title and H1 (fr-translation phase 5, apply-maps-mytrip.mjs; p5-maps-mytrip/final.json)',
  `const TMAP_FR = { seoCore: ${q(take(B, 'TerrainMapView@seoCore'))}, h1: ${q(take(B, 'TerrainMapView@markup.0'))} };`,
  '',
].join('\n'), 'const seoCore = ');
edit(TMAP, ": lang === 'de' ? 'Al-Ahsa-Geländekarte mit dem Jabal al-Qarah' : t('tmap.title');",
  ": lang === 'de' ? 'Al-Ahsa-Geländekarte mit dem Jabal al-Qarah' : lang === 'fr' ? TMAP_FR.seoCore : t('tmap.title');");
edit(TMAP, ": lang === 'de' ? 'Geländekarte von Al-Ahsa' : t('tmap.title')}</h1>",
  ": lang === 'de' ? 'Geländekarte von Al-Ahsa' : lang === 'fr' ? TMAP_FR.h1 : t('tmap.title')}</h1>");

// landmarks GeoJSON and its type: French name when the card is translated, French link when the page is built
const GEO = 'src/pages/data/landmarks.geojson.ts';
edit(GEO, "        ...(e.data.title_ru ? { name_ru: e.data.title_ru, url_ru: attractionHref(e.data, 'ru') } : {}),\n",
  "        ...(e.data.title_ru ? { name_ru: e.data.title_ru, url_ru: attractionHref(e.data, 'ru') } : {}),\n" +
  '        // fr: the name from title_fr (cards), the link only for a built page (body_fr); otherwise url_en\n' +
  '        ...(e.data.title_fr ? { name_fr: e.data.title_fr } : {}),\n' +
  "        ...(e.data.body_fr ? { url_fr: attractionHref(e.data, 'fr') } : {}),\n");
edit('src/scripts/terrain-map/shared.ts', '  name_ru?: string; url_ru?: string;\n', '  name_ru?: string; url_ru?: string;\n  name_fr?: string; url_fr?: string;\n');

// ───────────── PlanView («Mon voyage») ─────────────
const PLAN = 'src/components/views/PlanView.astro';
edit(PLAN, "const tr = lang === 'tr';\n", "const tr = lang === 'tr';\n// fr (phase 5): titles and summaries from title_fr/summary_fr; attraction pages gated by body_fr.\n// The saved-count forms: Intl.PluralRules('fr') gives «one» for 0 and 1, so savedOne covers both.\nconst fr = lang === 'fr';\n");
edit(PLAN, "(tr && !e.data.title_tr) ? 'en' : lang),", "(tr && !e.data.title_tr) || (fr && !e.data.body_fr) ? 'en' : lang),");
edit(PLAN, "tr ? (e.data.title_tr ?? e.data.title_en ?? e.data.title) : (e.data.title_en ?? e.data.title),",
  "tr ? (e.data.title_tr ?? e.data.title_en ?? e.data.title) : fr ? (e.data.title_fr ?? e.data.title_en ?? e.data.title) : (e.data.title_en ?? e.data.title),");
edit(PLAN, "tr ? (e.data.summary_tr ?? e.data.summary_en ?? e.data.summary) : (e.data.summary_en ?? e.data.summary),",
  "tr ? (e.data.summary_tr ?? e.data.summary_en ?? e.data.summary) : fr ? (e.data.summary_fr ?? e.data.summary_en ?? e.data.summary) : (e.data.summary_en ?? e.data.summary),");
edit(PLAN, "tr ? '/tr/attractions/' : '/en/attractions/';\nconst mapHref", "tr ? '/tr/attractions/' : fr ? '/fr/attractions/' : '/en/attractions/';\nconst mapHref");
edit(PLAN, "const mapHref = ar ? '/خريطة/' : zh ? '/zh/map/' : ru ? '/ru/map/' : de ? '/de/map/' : ur ? '/ur/map/' : tr ? '/tr/map/' : '/en/map/';",
  "const mapHref = staticHref('map', lang);");
edit(PLAN, "import { attractionHref } from '../../lib/routes';", "import { attractionHref, staticHref } from '../../lib/routes';");

// ───────────── routes, sitemap row, pages ─────────────
edit('src/lib/routes.ts', "const FR_STATIC: ReadonlySet<StaticPage> = new Set<StaticPage>(['legal', 'report', 'reportThanks', 'unesco']);",
  "const FR_STATIC: ReadonlySet<StaticPage> = new Set<StaticPage>(['legal', 'report', 'reportThanks', 'unesco', 'map', 'terrainMap']);");
edit('src/lib/routes.ts', ' *  thank-you page since phase 2, the UNESCO components page since phase 3; any page not listed here links to English. */',
  ' *  thank-you page since phase 2, the UNESCO components page since phase 3, the two maps since phase 5; any page not\n *  listed here links to English. */');
edit('src/lib/page-dates.ts', "ur: '/ur/map/', tr: '/tr/map/', lastmod: dateOf(`$" + "{V}MapView.astro`", "ur: '/ur/map/', tr: '/tr/map/', fr: '/fr/map/', lastmod: dateOf(`$" + "{V}MapView.astro`");

const crlfOf = (rel) => rd(rel).crlf;
gen('src/pages/fr/map/index.astro', [
  '---',
  '// French map of the attractions: map.* keys of ui.fr (fr-translation phase 5, batch p5-maps-mytrip),',
  '// attraction names and summaries from title_fr/summary_fr.',
  "import MapView from '../../../components/views/MapView.astro';",
  "const alt = { ar: '/خريطة/', en: '/en/map/', zh: '/zh/map/', de: '/de/map/', ru: '/ru/map/', ur: '/ur/map/', tr: '/tr/map/', fr: '/fr/map/' };",
  '---',
  '<MapView lang="fr" alt={alt} />',
  '',
].join('\n'), crlfOf('src/pages/tr/map/index.astro'));
gen('src/pages/fr/plan/index.astro', [
  '---',
  '// French "Mon voyage" page: plan.* keys of ui.fr (fr-translation phase 5, batch p5-maps-mytrip).',
  '// noindex like its counterparts; not in the sitemap.',
  "import PlanView from '../../../components/views/PlanView.astro';",
  "const alt = { ar: '/رحلتي/', en: '/en/plan/', zh: '/zh/plan/', de: '/de/plan/', ru: '/ru/plan/', ur: '/ur/plan/', tr: '/tr/plan/', fr: '/fr/plan/' };",
  '---',
  '<PlanView lang="fr" alt={alt} />',
  '',
].join('\n'), crlfOf('src/pages/tr/plan/index.astro'));
gen('src/pages/fr/terrain-map/index.astro', [
  '---',
  "import TerrainMapView from '../../../components/views/TerrainMapView.astro';",
  "import { staticAlt } from '../../../lib/routes';",
  '---',
  '<TerrainMapView lang="fr" alt={staticAlt(\'terrainMap\')} />',
  '',
].join('\n'), crlfOf('src/pages/tr/terrain-map/index.astro'));
for (const l of ['خريطة', 'en', 'zh', 'de', 'ru', 'ur', 'tr']) {
  const rel = l === 'خريطة' ? 'src/pages/خريطة/index.astro' : `src/pages/${l}/map/index.astro`;
  edit(rel, "tr: '/tr/map/' };", "tr: '/tr/map/', fr: '/fr/map/' };");
}
for (const l of ['رحلتي', 'en', 'zh', 'de', 'ru', 'ur', 'tr']) {
  const rel = l === 'رحلتي' ? 'src/pages/رحلتي/index.astro' : `src/pages/${l}/plan/index.astro`;
  edit(rel, "tr: '/tr/plan/' };", "tr: '/tr/plan/', fr: '/fr/plan/' };");
}

reportUnused(B, {});
await verifyUiBlocks([['ar', 'map.title', 'خريطة معالم الأحساء'], ['tr', 'map.count', 'Gösterilen yerler'], ['fr', 'map.title', B.FR['ui:map.title']]]);
finish('p5-maps-mytrip');
