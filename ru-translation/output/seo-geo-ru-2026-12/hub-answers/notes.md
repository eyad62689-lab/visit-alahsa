# hub-answers: notes for the integrator (stages 1–5, 2026-12-02)

## How the stages ran
- Stage 1 (translator): the executor wrote it directly from prompts/01.
- Stages 2+3: one fresh sub-agent (opus) ran them in order, re-reading prompts 02 and 03 before each stage.
- Stages 4+5: a second fresh sub-agent (opus) ran them the same way.
- The skill allows grouping the stages as `1 → 2+3 → 4+5`.
- Stages 6 (blind reader on the built page) and 7 (judge) are still open; this batch is not self-approved.
- Each stage file has a `changes` array. ru-04 also has `fence` and `rulings`; ru-05 has `checklist`.
- `_render.mjs <file> --grid` renders every template at today's values and at n = 1, 2, 3, 5, 11, 12, 21, 22, 25, 101.
- `_final.mjs` builds ru-final.json and tm-additions.json from ru-05.

## Decisions by precedent
1. **Gloss form is «(или …)», not the bare «(…)».**
   - The termbase rules this for every gloss that gives a second name: entry «Аль-Ахса (или Эль-Хаса)», calibration P2, B8-5. A blind reader took the bare bracket for a second place.
   - The common brief asks for the termbase style, so the forms are:
     - map.loc: «Аль-Ахса (или Эль-Хаса)»
     - transport.air.p1: «Эль-Хуфуф (или Хофуф; латиницей — Hofuf)»
   - Each gloss appears once on its page. Neither page carried one before (checked in dist-base).
2. **Хофуф gloss placement.** The new transport lead does not name Hofuf, and the en lead doesn't either. The gloss therefore sits at the first body mention, the air paragraph. Only the bracket changes; the rest of that paragraph is byte-identical.
3. **fruits «финиковых пальм».**
   - The ar word نخلة means date palm.
   - Every other ru rendering of this OASIS_FACTS figure already says «2,5 млн финиковых пальм» (ui.ts home hero, blog).
4. **Rutab gloss.** The page's one-time «рутаб» gloss stays in fruits.heroSum, because that is still its first body mention.
5. **food.listH** reuses verbatim the existing ru dining FAQ question «Какими традиционными блюдами славится Аль-Ахса?».
6. **Map count noun.** The map uses «место», not «достопримечательность», as en does ("places").
7. **Stay range compressed.** "From an inn inside the old city to a hotel on the Al-Uqair coast" became «от старого города до побережья Эль-Укайр», to fit the length limit at 13 places.
   - The inn and the hotel are still named in {kinds}.
   - Stage 4 ruled this faithful.

## Code the integrator must add
- **Plural helper.** `ruCount(n, [one, few, many])` and `joinRu` (or add `'ru'` to `joinList`: «a, b и c», no serial comma). Noun forms are under `nouns` in ru-final.json; placeholder wiring is under `_helpers.placeholders`.
- **AttractionsView.** Add a `leisure && lang === 'ru'` branch to `heroLead`. Category labels are lowercased with `toLocaleLowerCase('ru')`.
- **EventsView.** Build answerRu from **EVENTS_RU**, not EVENTS_AR:
  - Use `firstTwo(EVENTS_RU)` for the examples.
  - Render oneOffClause only if `EVENTS_RU.some(e => e.oneOff)`. It is always false today, because one-off events are ar/en only.
  - Optional guard: when n = 1 the example clause is redundant ("1 event, including «A»"). en has the same quirk.
- **DiningView.**
  - Change the type to `hofufFaq: Record<'ar'|'en'|'ru', DiningFaq>`.
  - Insert `hofufFaq.ru` in RU.faqs just before «Где поесть в Эль-Мубарразе?».
  - Do not touch the Mubarraz FAQ or the «Где находятся рестораны…» FAQ (worktree dining-faq-langs owns them).
  - Change RU.heroSum to the template.
- **StayView.** C.ru.heroSum becomes stayAnswerRu, built from the shown PLACES, and C.ru.listH changes. The chalet card text comes from another batch; the template already reads correctly at 2 places and at 13.
- **FruitsView.** nFruits for ru comes from FRUIT_GROUPS_RU (15 today, the same as en).
- **TrailsIndexView.** Add a ru branch to heroLead. The duration words match the ru cards («Полдня» / «Целый день»).
- **MapView.**
  - Add a ru `loc`. The count sits in the second sentence, so use the `{n}`-split approach with `<bdi>`; en's count-first `word` shape does not fit.
  - The link goes to TRANSPORT_ALL.ru.
- **transport.ru.ts / emergency.ru.ts.** Both are generated files: lead, groups[0].h, groups[1].h, air paras[0], coreH, and what-to-say h. If the TOC is built from the group headings, check that the question marks look fine there.

## Things to watch
- **Meta descriptions.** For ru, dining.heroSum (304) and stay.heroSum (236) are also the meta descriptions. That is above 120–160, but no worse than before (323 / 226). A separate ru description is a decision for another batch.
- **Duplicate gloss on the dining page.** The dining FAQ at about L307 already says red bread is date bread, so with the new hero the page says it twice. That FAQ is outside this batch.
- **Tight length headroom.** trails is at 156 of a 157 limit and transport at 310 of 312.

## Source defects
None found. en and ar agree on every fact used. One difference is that ar's dining towns end in «وما حولها» while en lists "beyond"; both are rendered as «и в округе».

## Gaps
None. No string needed a fact that is missing from the source.

## Fact fence (summary; the full 39-row trace is in ru-04.json `fence`)
| id | facts | traced to |
|---|---|---|
| souqs.lead | n, group labels and counts | collection + catLabel ru (computed) |
| events.lead | n = 10 recurring; 2 example names; season/location/organisers | EVENTS_RU (events.ts), en/ar lead |
| dining.heroSum | 31 = 11/17/3; red bread = date bread; Hofuf / Mubarraz / Qarah + beyond; photo + Google Maps; list grows | collection, en/ar heroSum |
| dining.hofufFaq | 9 districts, 19 places, district names | HOFUF_DISTRICTS + DISTRICT_NAMES.ru (computed) |
| stay.heroSum | n, kinds; old city → Al-Uqair coast; photo + maps; descriptive, grows | shown PLACES, en/ar |
| fruits.heroSum | >2,5 млн palms; 15 fruits; rutab / kanar / lime | OASIS_FACTS, FRUIT_GROUPS_RU, en/ar |
| trails.heroLead | 5 = 3 half-day + 2 full-day; ordered stops, a source each | TRAILS (computed), en/ar |
| map.loc | Eastern Province of Saudi Arabia; 59 places; link to transport | en/ar loc, points |
| transport.lead | modes in and around; official source links; times and fares change | en/ar lead |
| headings | question forms of the en/ar H2s | en/ar |
| removed | nothing | — |
