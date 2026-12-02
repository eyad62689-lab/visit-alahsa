# ui-titles — notes for the integrator and the independent reviewer (stages 6–7)

Date: 2026-12-02. Pipeline stages 1–5 run as three fresh sub-agents (model opus), grouping per the skill: 1 → 2+3 → 4+5. Stages 6 (blind reader on the BUILT page) and 7 (judge, threshold 90) are NOT done — not self-approved.

Files: `pack.json` (38 ids: target, render, en, ar, current ru, limits) · `ru-01…05.json` (stage outputs with change logs; ru-04 has the full fact-fence trace per id) · `ru-final.json` (39 ids = 38 + `stay.desc.variantB`) · `termbase-additions.json` (2) · `tm-additions.json` (42 pairs) · `heads-base.json`/`heads-ar.json` (current ru/en/ar title, desc, H1 extracted from dist-base) · `tools/` (read-only extractors).

## Code changes the integrator must make (no text weakening, no URL change)
1. `src/i18n/ui.ts` ru block (CRLF!): add the 10 `meta.*` keys, `list.top`, 5 `det.nearDining.*`. `list.countLead` is a {one,few,many,other} forms object — ui.ts values are strings, so either add 4 keys (e.g. `list.countLead.one|few|many|other`) and pick with `new Intl.PluralRules('ru').select(n)` in `AttractionsView.astro:70-71`, or a ru-specific branch there. The gate `Object.hasOwn(ui[lang],'list.countLead')` must still fire for ru.
2. `AttractionsView.astro` `topSep()`: non-ar languages get English `', and '`. ru needs `', '` and `' и '` before the last item, no serial comma → «Главные достопримечательности: Джабаль-эль-Кара, Каср-Ибрахим, Эль-Укайр и мечеть Джавата.»
3. `{n}` strings: `meta.attractions.desc`, `meta.map.desc`, `meta.trails.desc` are phrased so the number governs no noun («всего {n}», «а их {n}») → plain `.replace('{n}')` (existing code) is enough.
4. H1 branches (hero title only — keep `RU.title`/`trails.title`/`map.title`/`tmap.title` for breadcrumb/ItemList): `EventsView.astro:416`, `TrailsIndexView.astro:43` heroTitle, `MapView.astro:88` mapH1, `TerrainMapView.astro:103` h1. `TerrainMapView.astro:90` seoCore ru branch.
5. Title/desc ru branches: `StayView.astro:304/308` (ru currently = C.title / C.heroSum), `DiningView.astro:621/625` (same), `PlanTripView.astro` RU `seoTitle`, `EventsView.astro` RU `seoTitle`, `stores-directory.ru.json` `seo.meta_description`.
6. Palm Village: `src/data/events.ts` TEXT_RU['palm-village'] add `seoTitle`, `seoDesc`, and **`after.seoTitle` + `after.seoDesc` (mandatory)**: `evView` uses `ev.after.seoTitle ?? ev.seoTitle` and `ev.after.seoDesc ?? ev.seoDesc`, so without the `after` pair the dated title/description would survive past `endISO` 2027-02-28. With them the repo drops the seasonal text automatically after endISO (build-time `evView` + client `EventEdition`). The after-title stays distinct from the attraction page title «Пальмовая деревня» (C72).
7. Trails: `trailSeo()` (`src/lib/trails.ts`) is ar/en only and TrailView falls back to the tagline. Either add a ru `seoDesc` per trail in `trails.ru.json` (+ schema) and read it in TrailView, or extend trailSeo to ru. The ru strings are final texts, not templates (stop names in running text are lower-cased descriptions, so a template join would not reproduce them). historic-hofuf follows the seoClause precedent (no stop names: Al-Amiriya School is temporarily closed); its clause is a literal substring of the ru intro: «Маршрут проходит по старому центру Эль-Хуфуфа, между районом Эль-Кут и рынком Эль-Кайсария».
8. `stay.desc.variantB` replaces `stay.desc` only when the chalet batch makes /ru/stay/ show 13 places; until then use `stay.desc` (2 places).
9. After rebuild: C43 must still pass (restaurants-cafes, stay, souqs H1s untouched); C72 unique titles; C76 Gulf.

## H1s: changed vs left
- Changed (en changed them too): events, trails, map, terrain-map.
- Left (C43 ties H1 = header label): restaurants-cafes «Рестораны и кафе», stay «Где остановиться», souqs-parks-farms «Рынки, парки и фермы».
- Left (already carry the place / en H1 has none): food, fruits, getting-around, emergency, unesco, visa-guide, online-stores, blog, attractions, plan-your-trip («Всё необходимое перед поездкой» — en H1 has no place either).

## Decisions by precedent
- «Арабский залив» (owner ruling O-GULF, C76) over prompt 04's outdated «Залив».
- «Эль-Хаса» variant: once, in `meta.map.desc` only (research cluster «эль хаса на карте»), as «Аль-Ахса (или Эль-Хаса)» — the termbase ruling of 2026-09-05 retired the bare-bracket form after a blind reader read it as two places. Not in any title/H1.
- «Пальмовая деревня» in «ёлочки» and declined in running text (as the approved ru attraction body/FAQ); unquoted only as a bare label.
- Date range in the Palm Village strings keeps «11 ноября 2026 года – 28 февраля 2027 года» character-identical to TEXT_RU `time` (spaced en dash); the lomi event writes its range unspaced — site-level inconsistency, logged, not changed here.
- Kind labels Ресторан/Кафе/Пекарня = DiningDetailView ru `kindLabel` (neighbour wording).
- Dining strings carry no counts: counts are data-derived and a static Russian number would go stale (false fact). The en/ar titles carry 31 via code; a ru count would need a plural helper — not proposed.
- «Билеты — по ссылке» (not «на этой странице»): the page links out to the official booking page; ar says «من رابط الحجز».
- `meta.map.title` «…все достопримечательности в одном месте» (not «…оазиса»: the map includes the Al-Uqair coast and Al-Asfar, outside the oasis).

## Source defects / divergences (logged, not fixed)
- `meta.blog.desc`: en (generic) and ar (names the 24h/48h/what-to-buy/worth-visiting posts) differ; ru follows the posts that exist in ru.
- Palm Village `after.seoDesc`: ar lists a 4th activity «تسويق المنتجات الريفية» that en omits; ru follows en (160-char limit).
- qarah-and-jawatha: ar desc adds duration and mode; en/ru omit them (length).
- `stay.desc.variantB` places the 11 chalets «в Эль-Хуфуфе» per ar; en does not say where.
- Termbase entry «the Gulf» still shows bare «Залива» in its declension example, and TM `ui.list.lead` notes bare «Залив» — should be updated by the integrator (outside this batch).
- Out of scope, noticed: ru blog title «Что купить в Аль-Ахсе: гид по сувенирам…» uses «гид» for a guidebook.

## Gaps (no source → not written)
- None needed for these strings. Not written: dining counts in ru (see above), any price for Palm Village in the event strings (en/ar event desc carry none).

## Fact fence (summary; per-id trace in ru-04.json `fence`)
Every number/name traces to pack sources: 41 (attractions, {n}), 59 places incl. souqs/parks/farms ({n}), 5 trails ({n}) with 3 half-day + 2 full-day (trails.json), featured sights (`featured` in content), 2 ru stay places (dist-base ru/stay), Palm Village dates/hours = TEXT_RU (`time`, `hours`), place «район Мухайрис (Эль-Мубарраз)» = TEXT_RU `place`, trail taglines/stops/duration/mode = trails.ru.json + ui.ts labels. Removed by the fence: «все достопримечательности оазиса» (map.title), «Билеты — на этой странице» (palm seoDesc).

## Hubs unchanged (no audit defect)
food, fruits, getting-around, unesco: title/desc fine. emergency (core 58, full 74) and visa-guide (core 60, full 76): over-70 only with the brand suffix — audit nice-to-have; cores within 60, left. events desc 159, plan desc 158, terrain desc 130 kept.

## Termbase additions (2)
«Пальмовая деревня» (ж, both words decline; «ёлочки» in prose) · «исторический порт Эль-Укайр» (м, name fixed; capital only as a card label). Sources: approved site texts (palm-village.md, TEXT_RU, trails.ru.json); no ru.wikipedia article.
