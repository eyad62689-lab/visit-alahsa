# ui-titles (de): notes for the integrator and the independent reviewer (stages 6–7)

Date: 2026-12-02. The batch ran pipeline stages 1–5 as three fresh sub-agents (model opus), grouped 1 → 2+3 → 4+5 as the skill specifies. Stages 6 (blind reader on the BUILT page) and 7 (judge, threshold 90) have NOT been run, and nothing is self-approved.

Files in this folder:
- `pack.json`: 48 ids, each with target, render, en, ar, current de, facts and limits.
- `de-01…05.json`: one file per stage. `de-04.json` holds the per-id fact-fence trace under `fence`, and `de-05.json` holds the ten-item checklist.
- `de-final.json`: 48 ids.
- `termbase-additions.json`: 1 proposal.
- `tm-additions.json`: 48 pairs, in the shape of `memory/tm.json`.
- `attractions.json`: the 58 built de attraction pages with their evidence fields.
- `titles-composed.tsv`: every composed attraction title with its core and total lengths.
- `tools/`: read-only extractor and simulator, plus `finalize.mjs`.

## Code changes the integrator must make (no check weakened, no URL changed)
1. `src/data/seo-benefits.ts`: add the five `de` strings, all at once (`DE_BENEFITS_READY`):
   - hours-fees «Öffnungszeiten, Eintritt»
   - hours «Öffnungszeiten»
   - free «Eintritt frei»
   - unesco «Teil des UNESCO-Welterbes Oase Al-Ahsa»
   - guide «Infos zum Besuch»
   Then remove the TODO.
2. Attraction md: add `seoTitle_de` in `abubakr-mosque.md` and `bubakr-ribat.md`, using the values in de-final. Both have `title_de`, and both are within 30–60.
3. `src/i18n/ui.ts`, de block (CRLF): add 12 keys:
   - the 10 `meta.*` keys
   - `list.countLead`
   - `list.top`

   `{n}` stays a plain placeholder and governs no singular noun («{n} Orte», «{n} Sehenswürdigkeiten», «{n} Routen»), so `fillCount` works as is (n ≥ 2 on these hubs).
4. `AttractionsView.astro` `topSep()`: German needs «, » between items and « und » before the last, with no serial comma. Today de gets English «, and». Rendered result: «Besonders sehenswert: Jabal al-Qarah, Qasr Ibrahim, Al-Uqair und Jawatha-Moschee.»
5. `EventDetailView.astro`: `DE_SEASON_SUFFIX = ' in Al-Ahsa: Saison & Ort'`.
   - It applies to: Hasawi-Bischt-Festival, Qaisariyah-Nächte, Kafu-Nächte, Festival der verarbeiteten Datteln (core 59), Al-Uqair-Winter and Al-Wafrah-Winter.
   - The guard holds because `after.seoTitle` of palm-village ends with the suffix.
   - The regex `^Saison` in `deSeason` is harmless. «Pferderennsaison» is handled by its own `seoTitle` (next item).
6. `src/data/events.ts` TEXT_DE:
   - `horse-racing`: add `seoTitle`.
   - `palm-village`: add `seoTitle`, `seoDesc`, `after.seoTitle` and `after.seoDesc`. The `after` pair is mandatory, because `evView` takes `after.* ?? *`. Without it the dated title would outlive endISO 2027-02-28.
   - This resolves the C72 duplicate «Palmendorf – Visit Al-Ahsa». The attraction page becomes «Palmendorf in Al-Mubarraz: Infos zum Besuch».
7. Blog md (de files only): add frontmatter fields as follows. `title` (H1) and `description` (index card) are unchanged; BlogPostView uses `seoTitle ?? title` and `seoDescription ?? description`, so only `<title>` and the meta description change.
   - `seoTitle` in 5 files: souvenirs, crafts, hasawi-lomi-history, hasawi-lomi, tarafa-ibn-al-abd.
   - `seoDescription` in 10 files: 24-hours, 48-hours, crafts, hasawi-lomi, hasawi-lomi-history, jabal-qarah, qaisariyah-souq, souvenirs, tarafa-ibn-al-abd, worth-visiting.
   - Precedent: en uses both fields. ru did not use them.
   - Check the drift lock (`tools/translation/lock.json`) if it hashes de frontmatter.
8. Replace the following meta descriptions:
   - `LegalView.astro` `SEO_DESC.de`
   - `stores-directory.de.json` `seo.meta_description`
   - `PlanTripView.astro` DE `seoDesc`
9. `src/data/trails.de.json`: add `seoDesc` to each of the 5 trails. `trailL10nSeoDesc` already reads it. Same as the ru precedent.
10. After rebuild:
    - C72: unique titles, de core bounds.
    - C76: Gulf.
    - C15: «die größte Oase der Welt».
    - C16: unchanged wording of the jabal-qarah blog.
    - `check-seo-meta --lang de --write-baseline`, per tech-phase1.

The key names match `integ/tech-phase1.md`, which I re-checked at the end:
- `SEO_BENEFITS.<k>.de` ×5
- `seoTitle_de`
- `DE_SEASON_SUFFIX` (tech comment calls it `ev.seasonSuffix`; it is the same string)
- the four `TEXT_DE['palm-village']` keys

The `meta.*`, `list.*`, blog, trail, legal, stores and plan targets are gated by existing code (`Object.hasOwn` / per-file fields) and need no new hook. The one exception is `topSep`.

## Decisions by precedent
- **Benefit strings.** They use the termbase practical labels («Öffnungszeiten», «Eintritt»), which are also what the research shows people search for («timing / ticket price / entrance fee» → Öffnungszeiten / Eintritt).
  - hours-fees takes a comma instead of «und»/«&»: with either of those, „Land of Civilisations“ in Al-Ahsa reaches 61–63 and loses its place name.
  - guide: stage 1's «Reiseführer» was replaced in stage 2 with «Infos zum Besuch». On a single sight «Reiseführer» reads as a guidebook, or as a person (the termbase defines it as a person). «Infos zum Besuch» matches the visit-card heading («Besuchsinformationen») and promises nothing the card lacks.
- **UNESCO benefit.** It names the property in its German UNESCO-Kommission form, «Oase Al-Ahsa», and says «Teil des …», because the attraction is a component, not the property.
  - qasr-ibrahim («… in Hofuf: …» = 61) and sahood fall back to the form without the town. Both still name Al-Ahsa, through the benefit.
- **Event suffix.** « in Al-Ahsa: Saison & Ort» follows the approved de lomi after-title «Saison, Ort & Höhepunkte». The «&» keeps «Festival der verarbeiteten Datteln» within 60.
- **Horse racing.** «Pferderennen in Al-Ahsa: Saison & Ort» avoids «Pferderennsaison … Saison». «Pferderennen» is one of the TEXT_DE acts.
- **Palm Village after-title.** «Palmendorf-Veranstaltung in Al-Ahsa: Saison & Ort» mirrors en «Palm Village Event in Al-Ahsa».
  - The dated `seoDesc` uses «Tickets über den Link auf der Seite». This is the termbase «Tickets über …», and the wording follows ar «من رابط الحجز» / ru, because the button links out.
- **Attractions hub title.** «Sehenswürdigkeiten in Al-Ahsa, Saudi-Arabien» (44). The research shows «saudi arabien sehenswürdigkeiten» and «al ahsa saudi arabien» are both typed. H1 unchanged.
- **Map title.** «Al-Ahsa-Karte mit allen Sehenswürdigkeiten» does not say «Oase», because the map includes the Al-Uqair coast and Al-Asfar. This is the ru fence precedent.
- **Alternative spellings.** No «Al-Hasa» or «Qaisariya» in any title or description of this batch. This is the manager's decision. Rule 3 places the gloss in the first body mention, which is the task of gap 21, not of this batch.
- **Blog hub description.** It follows the ar list of posts (24/48 h, souvenirs, «lohnt sich»), plus crafts and history, which the posts cover. en is generic.
- **Blog descriptions.** Each one only cuts the approved de description, never adds to it. Where en has a `seoDescription`, the cuts follow it: tarafa drops the Yaqut clause, and lime-history drops the Al-Ahsa/Qatif question.

## Source defects / divergences (logged, not fixed)
- **Palm Village `after.seoDesc`.** ar lists a 4th activity, «تسويق المنتجات الريفية», which en omits. de follows en (length), as ru did.
- **Trail qarah-and-jawatha.** The third stop is shortened to «die Jawatha-Moschee» (full name «… und archäologische Stätte»: 175). ru shortened it the same way.
- **Map description.** «Ostprovinz» appears without the termbase gloss «(asch-Scharqiyya)», for length.
- **`blog.worth-visiting.seoDescription`.** It opens «Lohnt sich Al-Ahsa?» (colloquial short form), because «Lohnt sich eine Reise nach Al-Ahsa?» does not fit in 160.
- **Palmblattgeflecht vs Palmwedel-Flechtwaren.** «Palmblattgeflecht» (souvenirs post) and «Palmwedel-Flechtwaren» (events data) are both published. A termbase proposal is in `termbase-additions.json`.

## Gaps / out of scope, noticed
- Five noindex attraction pages have no `seo` field and keep cores under 30: king-abdullah-park, lemon-farm, sawsan-gardens, stadium-park, strawberry-farm. en is the same.
- abubakr-mosque: the full termbase name plus «in Hofuf» is 60, so «Eintritt frei» does not fit. en drops the place instead.
- Not assigned to this batch:
  - descriptions over 160 on `/de/restaurants-cafes/koud/` (162) and `/de/report/` (168)
  - the horse-racing event description (112 < 120)
  - the events index title (core 68; batch hub-answers)
- `ui.meta.trails.desc` is exactly 160 with n=5. At 10 or more trails it would be 161, and C72/seo-meta would flag it.

## Length target «total ≤ 60» (core + « – Visit Al-Ahsa», 16 characters)
Code and C72 bound the core at 60. A core of 44 or less, the only way to keep the total within 60, is reached by:
- 29 of 53 composed attraction titles
- hubs: attractions, leisure, map
- all six season event titles
- blog: crafts (43)

The rest keep the place name, and with it a core of 45–60 (total 61–76). en totals run up to 76 as well. Cutting the place or the benefit to reach 44 would undo gap #2.

## Fact fence
Summary; the full per-id trace is in `de-04.json` under `fence`. Stage 4 deleted nothing.
- `{n}` appears once in each of meta.attractions.desc, meta.map.desc, meta.trails.desc and list.countLead. No hard-coded hub count was written.
- Featured sights: `featured: true` in jabal-al-qarah, qasr-ibrahim, al-uqair, jawatha-mosque.
- 18 leisure places / 10 de posts: dist-base.
- Palm Village dates and hours are identical to TEXT_DE: «11. November 2026 – 28. Februar 2027», «16:00–24:00 Uhr».
- Trail facts: stops, durations and modes come from trails.json + trails.de.json, and the labels are the ui.ts de `trails.*` values.
- Legal section names = the six h2 headings of /de/legal/.
- Blog descriptions are subsets of the approved de descriptions.
