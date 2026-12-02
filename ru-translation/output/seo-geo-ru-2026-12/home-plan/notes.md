# home-plan — notes (seo-geo-ru-2026-12)

How the stages ran: stages 1 to 5 used fresh sub-agents (model opus), each reading its own prompt file: 1, then 2+3, then 4+5 (the skill's grouping). The outputs are `ru-01.json` to `ru-05.json`. `ru-final.json` is `ru-05.json` unchanged. Stages 6 and 7 are left to the independent reviewer; nothing here is self-approved.

## Strings and lengths

| id | old ru | new ru | chars (old → new) |
|---|---|---|---|
| A1 home H1 | Крупнейший оазис в мире раскрывается перед вами глава за главой | Аль-Ахса: крупнейший оазис в мире раскрывается глава за главой | 63 → 62 |
| A2 home lead | Восточная провинция Саудовской Аравии: вода под песком, гора, полная пещер, и рынки… Прокрутите страницу — и история начнётся. | Аль-Ахса (или Эль-Хаса) — округ Восточной провинции Саудовской Аравии с Эль-Хуфуфом и Эль-Мубарразом. Её оазис — крупнейший в мире и с 2018 года в списке ЮНЕСКО. | 164 → 161 (hard cap 164) |
| B1 plan lead | Краткая практическая информация, которая сделает вашу поездку комфортной от приезда до отъезда. | Один день — главное в Аль-Ахсе; два — исторический Эль-Хуфуф (или Хофуф), а затем оазис и его побережье. | 96 → 104 (+8%) |
| B2 H2 | Как добраться | Как добраться до Аль-Ахсы? | 13 → 26 |
| B3 H2 | Практическая информация | Что нужно знать перед поездкой в Аль-Ахсу? | 23 → 42 |
| B7 H2 (new) | — | Какой маршрут по Аль-Ахсе подойдёт под срок вашей поездки? | 58 |
| C1 unesco lead | …Оазис Аль-Ахса включён… | Оазис Аль-Ахса (или Эль-Хаса) включён… (the rest is byte-identical) | 421 → 436 (+3.6%) |

The full set of 21 strings is in `ru-final.json`, with the destinations in `pack.json`.

## Decisions by precedent
- **A2: which facts fit in 164 characters.** The brief names four facts. Together with the gloss, all of them need at least 172 characters, so they cannot all fit. Stage 4 kept the province, the country, the two cities and UNESCO 2018, and dropped only the Guinness attribution. The claim «крупнейший в мире» stays. Its source line («Книга рекордов Гиннесса, запись «Крупнейший оазис»») is visible one screen below on the same page, in the water chapter. The versions stage 4 measured are in `ru-04.json`:
  - with the Guinness attribution added: 178;
  - «с городами …»: 166.
- **A2: «округ», not «мухафаза (административный округ)».** The English "a governorate" is a common noun, and «округ» is the site's own gloss word for мухафаза. The home page has no other «мухафаза». A termbase addition is proposed with `pending-stage-7`, so the judge should confirm it.
- **A2: «в списке ЮНЕСКО», a short form.** It is already published in `HOME_COPY.ru.seo.description` («оазису из списка ЮНЕСКО»). The full «объект всемирного наследия ЮНЕСКО» would take the lead past the cap (176).
- **A1: the H1 now names Аль-Ахса, following the English.** «перед вами» was removed to stay within 63. `seo.title` already named Аль-Ахса and was left unchanged.
- **«Эль-Хаса» gloss.** The form is «(или Эль-Хаса)» (termbase entry, B8-5, P2). The brief's bare «(Эль-Хаса)» was read through "in the gloss style the termbase rulings already use".
  - **home:** it goes in the lead, the first body mention, in the nominative.
  - **unesco:** it goes after the first nominative «Аль-Ахса» in the lead. Nothing else changed.
  - **plan-your-trip:** it is carried by the English's own sentence «The name is also written Al-Hasa», translated as «Встречается также написание «Эль-Хаса»» in the FAQ «Где находится Аль-Ахса?». The relation is stated with a verb, so no bracket is needed (Восточная мечеть precedent).
  - **Why plan-your-trip has it in the FAQ, not the lead.** The lead's only slot for Аль-Ахса is non-nominative («в Аль-Ахсе»), so a gloss there would need a restructured lead and about 15 more characters (over +10%). The English source already places the alternative name in that FAQ, which is also in the FAQPage JSON-LD. Putting a second gloss in the lead would duplicate it. **The judge should confirm the placement.** The fallback is to move it into the lead and accept the length.
- **«Хофуф».** It goes in the plan lead as «Эль-Хуфуф (или Хофуф)», in an accusative slot that has the same form as the nominative. This is the first body mention. A termbase amendment is proposed because the «Эль-Хуфуф» note currently says «не «Хофуф»».
- **B1 follows the Arabic structure.** The Arabic (the authority) says two days are Hofuf and then the oasis and its coast. The English says two days "add" Hofuf and the oasis, and has no coast. The Russian follows the Arabic. The 48-hour post and ITIN item 2 in the English also have the coast.
- **B4 «мухафаза (административный округ)».** This is the first «мухафаза» on /ru/plan-your-trip/ (dist-base has none). The gloss follows its termbase note.
- **B6 «Visit Al-Ahsa — независимая инициатива».** This follows the Arabic «مبادرة مستقلة» and the English "initiative". The second clause reuses the footer wording that is already approved (tm): «не выступает от имени какой-либо официальной инстанции».
- **B9 to B11 reuse the ru post titles.** The source titles are `24-hours-ru.md` and `48-hours-ru.md`. B13 «Планировщик поездки» points to the chapter on the same page titled «План поездки за три вопроса», which B5 names explicitly.

## Integrator: code changes this batch needs
1. **`home-copy.ts`.** Replace `HOME_COPY.ru.gate.title` and `HOME_COPY.ru.gate.lead`. Do not touch `HYBRID_COPY` or the hybrid sections (out of scope).
2. **TouristDestination JSON-LD.** For ar and en, `description` equals the visible `gate.lead` (`HomeChaptersView.astro:84`, gated by `isHybrid`). For ru it still uses `t('home.hero.lead')`, which is «Аль-Ахса (или Эль-Хаса) — крупнейший оазис в мире…» and not a definition.
   - **Option:** make the condition `isHybrid(lang) || lang === 'ru'` so that ru describes the destination with the new definition.
   - Either way, the JSON-LD is not visible text, so it does not count as a second gloss.
3. **`PlanTripView.astro`.** In the ru block:
   - Replace `lead`, `getThereH` and `practicalH`.
   - Insert the FAQ entries:
     - «Где находится» at index 1, with `more: ['transport', 'srcRu']`;
     - «Сколько дней» at index 2, with `more: ['day1', 'day2']`;
     - «официальный сайт?» before the `dining` item, with `more: ['about']`.
   - This gives 16 entries, the same order as the English.
4. **`PlanTripView.astro` gating.** These are currently ar/en only and need ru added:
   - `posts` (line 34);
   - an `ITIN` ru branch (line 36);
   - `itinItems` (line 55);
   - `MORE` (line 430).
5. **`MORE` for ru:**
   - `transport`: as it is today; ru is in `TRANSPORT_LANGS`.
   - `day1` / `day2`: labels from `ITIN.items[0..1].h`.
   - `srcRu`: `{ href: 'https://saudipedia.com/ru/muhafaza-al%27-ahsa', label: 'Saudipedia: «Мухафаза Аль-Ахса» ↗', ext: true }`. I checked this page on 2026-12-02. Its title is «Мухафаза Аль-Ахса»; it says «одна из мухафаз провинции Эш-Шаркия в Саудовской Аравии» and lists the cities «Эль-Хуфуф, Эль-Мубарраз».
   - `about`: **no /ru/about/ exists** (`aboutHref(ru)` returns /en/about/). Use `{ href: '/ru/legal/#sec-1', label: t('foot.l.privacy') }`, which renders as «Правила и условия использования».
     - `sec-1` is «Раздел второй: Условия использования → 1. Характер и назначение сайта», which reads «…независимый информационный сайт… не является государственным органом…». That is the same target as the ru footer's independence line (/ru/legal/).
     - The `sec-N` ids are positional. If that is a concern, link /ru/legal/ without the anchor.
6. **`unesco-components-i18n.ts`.** Replace `ru.page.lead`. Only the gloss is inserted.
7. **`check-consistency` guards.** «Эль-Хаса» and «Хофуф» do not match the Russian name guard (`/Эль-Ахс/`, `/Аль-(?!Ахс)/`). The C15 claim «крупнейший … оазис в мире» stays, with no palm qualifier.
8. **Hero height.** I did not measure it (executors do not build). A2 is shorter than the current lead in characters and B1 is +8%, but please measure at 375 and 1280 px.

## Fact fence (every number and name traced)
- **A2:**
  - Аль-Ахса, Восточная провинция, Саудовская Аравия, Эль-Хуфуф, Эль-Мубарраз, «крупнейший в мире» and «2018 … ЮНЕСКО»: in the English and Arabic leads.
  - «Эль-Хаса»: from the manager's decision (ru.wikipedia).
  - Nothing added. The Guinness attribution is omitted from the lead, not contradicted.
- **A1:** «крупнейший оазис в мире» is in the English and Arabic titles.
- **B1:** one day / two days, Hofuf, the oasis and the coast are in the Arabic lead (the coast is also in English ITIN item 2 and the 48-hour post).
- **B4:**
  - In both English and Arabic: the governorate, Eastern Province, Hofuf, Mubarraz, the Riyadh–Dammam railway, highways to Riyadh and Dammam, and the airport.
  - «Эль-Хаса»: from the English.
  - **No distance or time is mentioned.**
- **B5:** 1, 2 and 3 days, Hofuf, the oasis and its coast, and the planner at the top of the page: all in the English and Arabic.
- **B6:** "independent", "not affiliated with / speaking for a government body", and "names and links official sources" are all in the English and Arabic.
- **B7 to B14:** 24 hours, two days, three questions and one to three days are all in the English and Arabic.
- **C1:** unchanged except for the gloss.
- **Stage 4 removed nothing**, because nothing had been added.

## Source defects and gaps
- **Riyadh–Al-Ahsa distance.** «about 326 km / about 3 h 20 min» (getThere road card and the Riyadh FAQ) has no source; the owner has been told. ru already states it and is unchanged. This batch adds no distance or time claim.
- **Unsourced Guinness year.** The existing ru FAQ 1 (and the English "Guinness 2020") gives a Guinness year that this batch did not source. It is untouched.
- **Alternative name in the English only.** The English "Where is" answer adds "The name is also written Al-Hasa", which has no Arabic equivalent (the Arabic has a separate FAQ about the English name). It is kept for ru by the manager's §4 decision.
- **Pending airport name.** «Международный аэропорт Аль-Ахсы» is still `pending` in the termbase (no authoritative Russian source). It was used as written, because it is already published on this page.
- **Out of scope, noted only.** The ru `seoTitle` of plan-your-trip («План поездки: как добраться, лучшее время и советы») still has no place name. The English is «Plan your trip to Al-Ahsa: …». A candidate if another batch takes it: «Поездка в Аль-Ахсу: как добраться, лучшее время и советы» (55).

## For stage 7
Points to confirm:
1. A2 uses «округ» instead of «мухафаза».
2. A2 omits the Guinness attribution.
3. On plan-your-trip, the «Эль-Хаса» mention is in the FAQ, not the lead.
4. B4 omits «(компания SAR)», since neither source names the operator in that sentence.
5. The phrasing of B7 «подойдёт под срок вашей поездки» was a judgement call by stage 2.
