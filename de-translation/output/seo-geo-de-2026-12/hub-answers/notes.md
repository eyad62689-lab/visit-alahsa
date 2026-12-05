# hub-answers — notes (seo-geo-de-2026-12)

## Process
- Stage 1 (translator) written directly from `_strings.mjs` (58 ids; en/ar/old de per id in `pack.json`).
- Stages 2+3 and 4+5 run by fresh sub-agents that re-read `prompts/02..05` each; outputs `de-02.json` .. `de-05.json`.
- `de-final.json` = de-05 strings + `_helpers` (deCount/joinDe), nouns, groupLabels, durations.
- Stages 6 (blind reader on the built page) and 7 (judge, threshold 90) are NOT run here; left to the independent reviewer. Nothing is self-approved.
- `node _render.mjs de-05.json` renders every template at today's values and checks hero +10%, desc 120–160, U+2014, du-form, straight quotes, bare „Golf“, „Souq“, C15 qualifiers, segments > 22 chars. Result: no issues.
- Scope respected: no repo file outside this folder edited; no build; no commit.

## Decisions by precedent
- Model = ru round (87c1e34): computed answer templates (answerRu, diningAnswerRu, ruCount/joinRu), `meta.*` ui keys gated by `Object.hasOwn`, `list.countLead`/`list.top`, MapView `loc` head/word/pre/link/post, PlanTripView ITIN/itinItems/MORE/posts.
- C43: H1 of restaurants, souqs (leisure), stay must equal the nav label → those H1s unchanged; only title/desc/lead change.
- H1 changed only where ru changed it: home gate.title, events, trails, terrain.
- Al-Hasa gloss «(auch: Al-Hasa)» once, first body mention, never in title/H1: home gate.lead, unesco page.lead, map loc. Plan-your-trip: in the FAQ „Wo liegt Al-Ahsa?“ as „Der Name wird auch Al-Hasa geschrieben.“ (mirrors the en FAQ sentence and the ru precedent); the plan lead cannot take it within +10%. FLAG for judge: not the literal first body mention on that page.
- Ostprovinz: termbase note gloss omitted in home gate.lead, plan FAQ where, map loc, map meta.desc (space; stage-4 ruling). FLAG for judge.
- König-Fahd-Flughafen (auch: Flughafen Dammam) once in transport dammam paras[0] (termbase entry form).
- Guinness attribution dropped from the home lead (ru precedent; the attribution line stays in the water chapter on the same page).
- Fruits keeps published „Hasawi-Limette (Lomi)“ (Hasawi accepted in Latin-script languages, 2026-11-23 ruling).
- Events: example names quoted „…“ as apposition after „darunter“.
- Emergency: lead is already a direct answer identical in content to en → unchanged; only 2 H2s changed. Embassy/country section untouched (dach-traveller batch).
- Blog index: lead unchanged (already equals en); only meta title/desc new.
- Plan official-source link: no German Saudipedia article found (saudipedia.com/de exists, `/de/gouvernement-al-ahsa` 404, search client-rendered) → SAUDIPEDIA_EN with label „Saudipedia: Al-Ahsa Governorate (englisch) ↗“.
- Plan „about“ link for de → `/de/legal/` labelled `t('foot.l.privacy')` (ru precedent).
- Qaisariyah Friday ruling: the new itinerary block only links the 24h/48h posts (`24-hours-de.md`, `48-hours-de.md`), which already carry the Friday-evening warning; no new text proposes a morning visit.
- C15: „größte Oase der Welt“ only, never with Palmen/natürlich.

## Fact fence (every number/name traced)
- home gate.lead: Ostprovinz, Hofuf, Al-Mubarraz, largest oasis, UNESCO 2018 — all shown on the home page (chapters + facts).
- plan lead / FAQ days: one day / two days (historic Hofuf, then oasis and coast) / planner one–three days — from the en FAQ and the 24h/48h post titles and planner on the same page.
- plan FAQ where: Riyadh–Dammam line, motorways, Al-Ahsa airport — en FAQ text. Official FAQ: en text.
- attractions {n}=items.length; souqs counts 18 = 4/11/3 from data; events 10 + 2 example titles from EVENTS_DE; dining 31 = 11/17/3 and towns from data; fruits 15 (FRUIT_GROUPS_DE), palms 2,5 Mio. from OASIS_FACTS.palms; trails 5 = 3 half-day + 2 full-day from data; map 59 from data; unesco 8.544 ha from {total}.
- transport lead: modes listed are the page's own groups; no times/prices.
- No distances, times, fees invented. Pre-existing Riyadh 326 km on the transport page left untouched (not from this batch).

## Gaps
- No German Saudipedia article (English link used, labelled „(englisch)“).
- n=1 grammar quirks in templates (countLead, attractions/trails/map meta.desc, events) — same quirk exists in en; harmless at current counts.
- Dining hofufFaq: en has 8 FAQs, de 7 (ru also 7) — not added, out of this batch.
- DACH time/currency FAQ entries belong to the dach-traveller batch.

## Source defects
- None new. tm-additions excludes unesco.page.lead and transport.dammam.p1 (en in pack truncated).

## Possible overlap
- `ui.ts` meta.* and list.countLead/list.top keys may overlap a ui-titles batch — integrator to dedupe.

## Code changes needed (integrator)
1. Helper `deCount(n,[one,other])` and `joinDe(items)` ("a, b und c", no serial comma), e.g. `src/lib/de-count.ts`.
2. `home-copy.ts` HOME_COPY.de.gate.title / gate.lead. HomeChaptersView:84 condition add `lang==='de'` so TouristDestination description uses gate.lead.
3. PlanTripView: de branches for `posts`, `ITIN`, `itinItems`, `MORE`; FAQ inserts — where at index 1 (more ['transport','srcEn']), days at index 2 (more ['day1','day2']), official before dining (more ['about']) → 16 FAQs; `C.de.lead`, `getThereH`, `practicalH`, `seoDesc`, itin h/lead/items.
4. EventsView: `answerDe` over EVENTS_DE (lead + exClause + oneOffClause), de H1 branch, `C.de.seoTitle`.
5. DiningView: `diningAnswerDe` with nouns + towns, de branches for pageTitle and description.
6. AttractionsView: `leisure && de` heroLead with GROUP_LABELS; list.countLead/list.top keys.
7. FruitsView: template; palmsMillion = (OASIS_FACTS.palms.value/1e6).toLocaleString('de-DE'); nFruits from FRUIT_GROUPS_DE.
8. FoodView `listH` de.
9. TrailsIndexView: de heroTitle and heroLead (durations template).
10. MapView: de `loc` head/word/pre/link/post, href TRANSPORT_ALL.de.
11. TerrainMapView: de H1 and seoCore.
12. ui.ts de block (CRLF): list.countLead, list.top, meta.attractions/leisure/map/trails/blog .title/.desc.
13. transport.de.ts: lead, groups[0].h, groups[1].h, dammam paras[0].
14. emergency.de.ts: coreH and what-to-say h.
15. unesco-components-i18n.ts de page.lead (gloss only).

## Termbase additions
- None (all names from termbase).
