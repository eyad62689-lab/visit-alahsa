// Phase 5, links: once /fr/map/, /fr/plan/, /fr/plan-your-trip/ and the games are built, French pages that linked to
// their English versions point to the French ones (INVENTORY.md §3). Shared components read the targets from
// src/lib/routes.ts (PLAN_TRIP_ALL, MY_TRIP_ALL, staticHref('map')), so every other language keeps the same links.
// No wording changes: only link targets. Re-runnable: single edits that are no-ops once made.
//
//   node fr-translation/output/phase-5/apply-links.mjs          write
//   node fr-translation/output/phase-5/apply-links.mjs --check  exit 1 if any file would change
import { edit, rd, finish } from './_apply-lib.mjs';

/** Every occurrence of `from` in the file becomes `to` (nothing to do on a re-run). */
const all = (rel, from, to) => { const o = rd(rel); o.s = o.s.replaceAll(from, to); };

// ───────────── routes.ts: one source for the two planning pages ─────────────
const RT = 'src/lib/routes.ts';
edit(RT, "export const EMERGENCY_ALL = {", [
  '/** «خطّط لرحلتك» and «رحلتي» (saved places) in every language, with trailing slash. */',
  "export const PLAN_TRIP_ALL = { ar: '/خطط/', en: '/en/plan-your-trip/', zh: '/zh/plan-your-trip/', de: '/de/plan-your-trip/', ru: '/ru/plan-your-trip/', ur: '/ur/plan-your-trip/', tr: '/tr/plan-your-trip/', fr: '/fr/plan-your-trip/' } as const;",
  'export const planTripHref = (lang: Lang): string => PLAN_TRIP_ALL[lang];',
  "export const MY_TRIP_ALL = { ar: '/رحلتي/', en: '/en/plan/', zh: '/zh/plan/', de: '/de/plan/', ru: '/ru/plan/', ur: '/ur/plan/', tr: '/tr/plan/', fr: '/fr/plan/' } as const;",
  'export const myTripHref = (lang: Lang): string => MY_TRIP_ALL[lang];',
  '',
  'export const EMERGENCY_ALL = {',
].join('\n'));

// ───────────── shared components ─────────────
const HD = 'src/components/Header.astro';
edit(HD, "import { storesHref, marketsHref } from '../lib/routes';", "import { storesHref, marketsHref, staticHref, planTripHref, myTripHref } from '../lib/routes';");
edit(HD, "  map: ar ? '/خريطة/' : zh ? '/zh/map/' : de ? '/de/map/' : ru ? '/ru/map/' : ur ? '/ur/map/' : tr ? '/tr/map/' : '/en/map/',", "  map: staticHref('map', lang),");
edit(HD, "  plan: ar ? '/خطط/' : zh ? '/zh/plan-your-trip/' : de ? '/de/plan-your-trip/' : ru ? '/ru/plan-your-trip/' : ur ? '/ur/plan-your-trip/' : tr ? '/tr/plan-your-trip/' : '/en/plan-your-trip/',", '  plan: planTripHref(lang),');
edit(HD, "  myTrip: ar ? '/رحلتي/' : zh ? '/zh/plan/' : de ? '/de/plan/' : ru ? '/ru/plan/' : lang === 'ur' ? '/ur/plan/' : tr ? '/tr/plan/' : '/en/plan/',", '  myTrip: myTripHref(lang),');

const FT = 'src/components/Footer.astro';
edit(FT, "import { staticHref, aboutHref, storesHref, guidesHref, toolsHref, playHref } from '../lib/routes';", "import { staticHref, aboutHref, storesHref, guidesHref, toolsHref, playHref, planTripHref, myTripHref } from '../lib/routes';");
edit(FT, "const planTrip = ar ? '/خطط/' : zh ? '/zh/plan-your-trip/' : de ? '/de/plan-your-trip/' : ru ? '/ru/plan-your-trip/' : ur ? '/ur/plan-your-trip/' : lang === 'tr' ? '/tr/plan-your-trip/' : '/en/plan-your-trip/';", 'const planTrip = planTripHref(lang);');
edit(FT, "{ label: t('nav.myTrip'), href: ar ? '/رحلتي/' : zh ? '/zh/plan/' : de ? '/de/plan/' : ru ? '/ru/plan/' : ur ? '/ur/plan/' : lang === 'tr' ? '/tr/plan/' : '/en/plan/' },", "{ label: t('nav.myTrip'), href: myTripHref(lang) },");
edit(FT, "{ label: t('nav.map'), href: ar ? '/خريطة/' : zh ? '/zh/map/' : de ? '/de/map/' : ru ? '/ru/map/' : ur ? '/ur/map/' : lang === 'tr' ? '/tr/map/' : '/en/map/' },", "{ label: t('nav.map'), href: staticHref('map', lang) },");
edit(FT, '// fr: the home, the attractions index, the policies, the error report and the about page are built under /fr/;\n// every other link goes to English until its batch lands.\n',
  '// fr: links follow the pages built under /fr/ (src/lib/routes.ts); a page not built yet links to English.\n');

const AV = 'src/components/views/AttractionsView.astro';
edit(AV, "import { attractionHref, marketsHref } from '../../lib/routes';", "import { attractionHref, marketsHref, staticHref } from '../../lib/routes';");
edit(AV, "const mapHref = ar ? '/خريطة/' : zh ? '/zh/map/' : de ? '/de/map/' : ru ? '/ru/map/' : ur ? '/ur/map/' : lang === 'tr' ? '/tr/map/' : '/en/map/';", "const mapHref = staticHref('map', lang);");

const EV = 'src/components/views/EventsView.astro';
edit(EV, "import { SITE, absUrl, breadcrumb } from '../../lib/schema';", "import { SITE, absUrl, breadcrumb } from '../../lib/schema';\nimport { planTripHref } from '../../lib/routes';");
edit(EV, "const planHref = ar ? '/خطط/' : zh ? '/zh/plan-your-trip/' : de ? '/de/plan-your-trip/' : ru ? '/ru/plan-your-trip/' : ur ? '/ur/plan-your-trip/' : tr ? '/tr/plan-your-trip/' : '/en/plan-your-trip/';", 'const planHref = planTripHref(lang);');

const TV = 'src/components/views/TravelToolsView.astro';
edit(TV, "import { TOOLS_ALT } from '../../lib/routes';", "import { TOOLS_ALT, planTripHref } from '../../lib/routes';");
edit(TV, "const planHref = ar ? '/خطط/' : '/en/plan-your-trip/';", 'const planHref = planTripHref(L);');

const PT = 'src/components/views/PlanTripView.astro';
edit(PT, "import { aboutHref, blogHref, guidesHref, toolsHref } from '../../lib/routes';", "import { aboutHref, blogHref, guidesHref, toolsHref, myTripHref } from '../../lib/routes';");
edit(PT, "const tripHref = ar ? '/رحلتي/' : zh ? '/zh/plan/' : ru ? '/ru/plan/' : de ? '/de/plan/' : lang === 'ur' ? '/ur/plan/' : tr ? '/tr/plan/' : fr ? '/fr/plan/' : '/en/plan/';", 'const tripHref = myTripHref(lang);');

// ───────────── French data and articles ─────────────
const HC = 'src/data/home-copy.ts';
edit(HC, "    // built under /fr/ in phase 2: the attractions index; the rest goes to English until its batch lands\n    paths: { attractions: '/fr/attractions/', map: '/en/map/', plan: '/en/plan-your-trip/', myTrip: '/en/plan/', trails: '/fr/trails/' },",
  "    paths: { attractions: '/fr/attractions/', map: '/fr/map/', plan: '/fr/plan-your-trip/', myTrip: '/fr/plan/', trails: '/fr/trails/' },");

const EVD = 'src/data/events.ts';
edit(EVD, '        "label": "Préparer votre voyage à Al-Ahsa",\n        "href": "/en/plan-your-trip/"', '        "label": "Préparer votre voyage à Al-Ahsa",\n        "href": "/fr/plan-your-trip/"');

const VG = 'src/data/visa-guide.fr.ts';
for (const t of ['/plan-your-trip/"', '/plan-your-trip/#getting-there"', '/plan-your-trip/#practical"', '/map/"', '/plan/"']) all(VG, `"href": "/en${t}`, `"href": "/fr${t}`);

for (const stem of ['worth-visiting', 'souvenirs', 'qaisariyah-souq', 'jabal-qarah', 'hasawi-lomi-history', 'hasawi-lomi', 'crafts', '48-hours', '24-hours']) {
  const rel = `src/content/blog/${stem}-fr.md`;
  for (const t of ['plan/', 'map/', 'plan-your-trip/']) all(rel, `](/en/${t})`, `](/fr/${t})`);
}

finish('p5-links');
