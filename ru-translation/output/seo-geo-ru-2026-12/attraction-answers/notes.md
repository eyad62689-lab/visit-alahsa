# attraction-answers — notes (seo-geo-ru-2026-12)

Run: 2026-12-02. Stage 1 was drafted by the batch executor. Stages 2+3 and 4+5 each ran in one fresh sub-agent (model opus), following the skill's grouping `1 → 2+3 → 4+5`. Stage outputs are `ru-01`…`ru-05`, and every change list is inside its file. Stages 6 (blind reader on the built page) and 7 (judge, threshold 90) are not run here. Nothing under `src/` was edited, and no build was run.

## A. answer_ru (16 pages)

Rules applied:
- C24 parity: 35–45 whitespace tokens (a spaced em dash counts as one).
- Every number in the answer must appear in the RU body (excluding the answer itself) or in the RU visit card. This was checked against the dist-base build (`_page-facts.txt`).
- Facts come only from the page itself: its body, its card, and the en/ar answers.

Table columns:
- **ah-sum chars**: length of the current RU hero summary, for reference. The answer is a new paragraph at the top of the prose, not the hero.
- **ru words/chars**: the new answer_ru.
- **en words**: answer_en.

| slug | ah-sum chars | ru words | ru chars | en words |
|---|---|---|---|---|
| ahsa-museum | 78 | 44 | 323 | 45 |
| al-uqair | 119 | 43 | 315 | 45 |
| ardh-alhadarat | 96 | 41 | 290 | 45 |
| asfar | 105 | 45 | 340 | 45 |
| craftsmen-souq | 141 | 45 | 303 | 45 |
| hamidiyah-souq | 175 | 44 | 335 | 45 |
| jabal-al-qarah | 82 | 45 | 292 | 44 |
| jawatha-mosque | 94 | 44 | 310 | 45 |
| jawatha-park | 79 | 43 | 307 | 45 |
| palm-village | 191 | 44 | 306 | 45 |
| qaisariyah | 150 | 45 | 311 | 45 |
| qasr-ibrahim | 92 | 45 | 303 | 44 |
| sahood | 130 | 45 | 322 | 45 |
| uqair-beach | 112 | 45 | 318 | 44 |
| uqair-castle | 87 | 45 | 336 | 45 |
| women-souq | 190 | 43 | 312 | 45 |

### Fact fence results

The C24-style number check passes for 11 pages against their current RU page. The 5 drift pages pass against the EN body and card.

Removed by the fence:
- «с человека» on jawatha-park. It is not on the RU card; it is on the EN card.

Stage 3 additions kept, each traced to the page:
- jawatha-mosque: dress note, from the card.
- asfar: four-wheel-drive-only access, from the card.
- jawatha-park: family outings, from the body.
- women-souq: women sellers and men admitted, from the body.
- uqair-castle: partial closure during restoration, from the body and the ar answer.

Deliberate departures from answer_en, all from the page:
- craftsmen-souq: gives the card's exact opening times (Sunday/Monday 7:00, Friday 14:30). The en answer's "from 7:30 am except Sunday, Monday and Friday" reads as if those days are closed.
- hamidiyah-souq: «отреставрировали» follows en "restored" and ar رُمِّم. The RU body says «отстроили заново» (see source defects).
- women-souq: names the body's goods (clothes, ghee). The en/ar answers say "everyday household goods", which is not in the body.
- palm-village: uses «от 10 SAR», like the en answer; that price is Sunday–Wednesday only. The edition dates come from the body and card.

### Drift pages (jabal-al-qarah, jawatha-mosque, qasr-ibrahim, al-uqair, uqair-beach)

These answers are built on answer_en and the current body_en. Their number check depends on the refreshed body_ru from the drift batch:
- jabal-al-qarah needs 12 / 20 / 40 in body_ru. Today's body_ru has none of them.
- jawatha-mosque needs «с человека», or must drop it if the refreshed card has no per-person wording.
- qasr-ibrahim needs 2018. Today's body_ru has it.

Integrate these five only after the drift batch lands, and rerun the number check then.

### Integrator must know

1. **Meta description length.** DetailView uses description = customDescription ?? answer ?? summary. With answer_ru and no description_ru, the RU meta description becomes the answer: 290–340 characters, far over 160.
   - Options: add `description_ru` (literal sentences of answer_ru, 120–158, mirroring en), or cap it in code.
   - Candidate single or paired sentences already within 120–158 exist for: ahsa-museum, al-uqair, craftsmen-souq, jabal-al-qarah, qaisariyah, sahood, uqair-castle, women-souq.
   - The others would need restructuring. That was not in this batch's scope.
2. **Code changes needed.**
   - DetailView: `answer = … ru ? a.answer_ru`.
   - Schema: `answer_ru` field, plus a refine that answer_ru requires answer_en.
   - C24: extend to ru (words 35–45, numbers from the ru prose plus `att-aside`). Do not weaken it for ar/en.
   - Edition gating: palm-village's answer must disappear after endISO, exactly as en.
   - advisor-kb, if it carries ru summaries.
3. **Gloss position.** answer_ru renders above body_ru. On qaisariyah, asfar, qasr-ibrahim and jabal-al-qarah the first visible name is therefore the answer, which carries no gloss. The gloss stays in body_ru, the first body-text mention, by design: the answer doubles as the meta description.

## B. Russian SEO titles

### Benefit strings (`SEO_BENEFITS[key].ru`)

| key | en | ru | why |
|---|---|---|---|
| hours-fees | Hours & Fees | часы работы и вход | The stage-1 «часы работы и цены» was replaced. On market pages «цены» reads as prices of goods. «Часы работы и вход» is an existing verified card label. |
| hours | Visiting Hours | часы работы | Card label «Часы работы»; what people type. |
| free | Free Entry | вход свободный | Card value «Вход свободный». This is the fee statement, consistent with B10-2(d). |
| unesco | Part of UNESCO’s Al-Ahsa Oasis | часть объекта ЮНЕСКО «Оазис Аль-Ахса» | Ruling R-a (see the details after this table). |
| guide | Visitor Guide | путеводитель | Prompt 02: «гайд» → «путеводитель». It promises nothing the card must show. |

Ruling R-a in detail:
- The 20-character «часть объекта ЮНЕСКО» was rejected. The code drops «в Аль-Ахсе» before a unesco benefit, so the asfar and khuzam titles would not name Al-Ahsa at all.
- The full termbase form «объект Всемирного наследия ЮНЕСКО …» (57 characters) fits no title.
- The short form keeps the head word «объект», which the termbase allows (it rejects «наследие ЮНЕСКО» and «памятник ЮНЕСКО»). There is precedent in the ru seoTitle in `src/data/unesco-components-i18n.ts`.

### Place phrases (termbase sklonenie)

| place_en | ru | termbase |
|---|---|---|
| Al-Ahsa | в Аль-Ахсе | «Аль-Ахса»: склоняется (Аль-Ахсе) |
| Hofuf | в Эль-Хуфуфе | «Эль-Хуфуф»: склоняется (в Эль-Хуфуфе) |
| Al-Mubarraz | в Эль-Мубарразе | «Эль-Мубарраз»: склоняется (в Эль-Мубарразе) |

These three are the only `place_en` values across the 54 files. national-park has no place.

### Required code behaviour (proposal)

- `SeoLang`/`BenefitLang` gain `'ru'`.
- Template: `${title_ru} ${placeRu}: ${benefit}`, then `${title_ru}: ${benefit}`, then `title_ru`, with the same 60-code-point limit and the same unesco/Al-Ahsa redundancy rule.
- `requires()` for ru must read `label_ru && value_ru`. That is what the RU card shows: DetailView shows no RU practical item without value_ru.
- **27 of 54 pages fail their benefit in RU**, because their card items have no value_ru. The ar/en titles would promise hours or fees the RU page does not show.
- Proposed RU fallback: `hours-fees` becomes `hours` when hours are shown (baiah only); otherwise `guide` («путеводитель»).
- The table below applies this. The real fix is translating the missing practical `label_ru`/`value_ru` items, which is a separate batch.
- Hand-written seoTitle: palm-village has `seoTitle_en` for the current edition; ru has none. The audit already lists the duplicate palm-village ru title for the events batch. The composed title below applies after the edition ends, or if no seoTitle_ru is written.

### All 54 Russian titles

These are title cores; code appends « — Visit Al-Ahsa». Form A = with place, B = without place (over 60 or the unesco rule), C = bare title. Every core is 60 characters or fewer; the maximum is 60.

| # | slug | seo.benefit | ru card shows it? | benefit used (ru) | form | ru <title> core | chars |
|---|---|---|---|---|---|---|---|
| 1 | abdulrazaq-museum | hours | NO | guide | A | Музей Абдурраззака аль-Араба в Эль-Хуфуфе: путеводитель | 55 |
| 2 | abubakr-mosque | free | NO | guide | B | Мечеть шейха Мухаммеда ибн Абу Бакра аль-Муллы: путеводитель | 60 |
| 3 | ahsa-house-museum | hours | NO | guide | A | Музей традиционного дома Аль-Ахсы в Эль-Хуфуфе: путеводитель | 60 |
| 4 | ahsa-museum | hours-fees | NO | guide | A | Музей Аль-Ахсы в Эль-Хуфуфе: путеводитель | 41 |
| 5 | al-uqair | free | yes | free | A | Эль-Укайр в Аль-Ахсе: вход свободный | 36 |
| 6 | ameeriah | hours-fees | NO | guide | A | Школа «Эль-Амирия» в Аль-Ахсе: путеводитель | 43 |
| 7 | arbaa | free | yes | free | A | Гора Эль-Арба в Аль-Ахсе: вход свободный | 40 |
| 8 | ardh-alhadarat | hours-fees | yes | hours-fees | A | «Земля цивилизаций» в Аль-Ахсе: часы работы и вход | 50 |
| 9 | asfar | unesco | yes | unesco | B | Озеро Эль-Асфар: часть объекта ЮНЕСКО «Оазис Аль-Ахса» | 54 |
| 10 | baiah | hours-fees | NO | hours | A | Байт-эль-Бая в Эль-Хуфуфе: часы работы | 38 |
| 11 | bubakr-ribat | guide | yes | guide | A | Рибат Аль Абу Бакр аль-Мулла в Эль-Хуфуфе: путеводитель | 55 |
| 12 | craftsmen-souq | hours | yes | hours | A | Рынок ремесленников в Эль-Хуфуфе: часы работы | 45 |
| 13 | dar-alturath | hours-fees | NO | guide | A | Дар ат-Турас в Аль-Ахсе: путеводитель | 37 |
| 14 | delfoon-lake | guide | yes | guide | A | Озеро Эд-Дильфун в Аль-Ахсе: путеводитель | 41 |
| 15 | dhafar-museum | hours-fees | NO | guide | A | Музей Салиха аз-Зафара в Аль-Ахсе: путеводитель | 47 |
| 16 | dibs | free | NO | guide | A | Мечеть Эд-Дибс в Эль-Хуфуфе: путеводитель | 41 |
| 17 | duqat-algharash | hours-fees | NO | guide | A | Гончарная мастерская Дуга-эль-Гараш в Аль-Ахсе: путеводитель | 60 |
| 18 | hamidiyah-souq | guide | yes | guide | A | Рынок Эль-Хамидия в Эль-Хуфуфе: путеводитель | 44 |
| 19 | hubail-lake | guide | yes | guide | A | Озеро Эль-Хубайль в Аль-Ахсе: путеводитель | 42 |
| 20 | hubaish | free | NO | guide | A | Мечеть Эль-Хубайш в Эль-Хуфуфе: путеводитель | 44 |
| 21 | jabal-al-qarah | hours-fees | yes | hours-fees | A | Джабаль-эль-Кара в Аль-Ахсе: часы работы и вход | 47 |
| 22 | jabri-mosque | free | NO | guide | A | Мечеть Эль-Джабри в Эль-Хуфуфе: путеводитель | 44 |
| 23 | jalaniyah | guide | yes | guide | A | Мечеть Эль-Джаалания в Аль-Ахсе: путеводитель | 45 |
| 24 | jawatha-mosque | free | yes | free | A | Мечеть Джавата в Аль-Ахсе: вход свободный | 41 |
| 25 | jawatha-park | hours-fees | yes | hours-fees | A | Парк Джавата в Аль-Ахсе: часы работы и вход | 43 |
| 26 | kanzan-park | hours-fees | NO | guide | A | Парк горы Канзан (Эш-Шууба) в Аль-Ахсе: путеводитель | 52 |
| 27 | kanzan | free | yes | free | A | Гора Канзан в Аль-Ахсе: вход свободный | 38 |
| 28 | khalifa-museum | hours | NO | guide | A | Музей наследия Эль-Халифа в Аль-Ахсе: путеводитель | 50 |
| 29 | khuzam | unesco | yes | unesco | B | Дворец Хузам: часть объекта ЮНЕСКО «Оазис Аль-Ахса» | 51 |
| 30 | koot-park | hours | NO | guide | A | Парк Эль-Кут в Эль-Хуфуфе: путеводитель | 39 |
| 31 | muhairis | hours-fees | NO | guide | A | Дворец Мухайрис в Аль-Ахсе: путеводитель | 40 |
| 32 | musa-park | hours | NO | guide | A | Парк Эль-Муса в Эль-Мубарразе: путеводитель | 43 |
| 33 | mushaqar | hours-fees | NO | guide | A | Парк Эш-Шайбани / Эль-Мушаккар в Аль-Ахсе: путеводитель | 55 |
| 34 | najim-museum | hours-fees | NO | guide | A | Музей Валида ан-Наджима в Аль-Ахсе: путеводитель | 48 |
| 35 | najm-park | hours-fees | NO | guide | A | Парк Айн-Наджм в Аль-Ахсе: путеводитель | 39 |
| 36 | national-park | hours-fees | NO | guide | B | Национальный парк Аль-Ахсы: путеводитель | 40 |
| 37 | palm-village | guide | yes | guide | A | Пальмовая деревня в Эль-Мубарразе: путеводитель | 47 |
| 38 | qaisariyah | hours-fees | yes | hours-fees | A | Рынок Эль-Кайсария в Аль-Ахсе: часы работы и вход | 49 |
| 39 | qasr-ibrahim | unesco | yes | unesco | B | Каср-Ибрахим: часть объекта ЮНЕСКО «Оазис Аль-Ахса» | 51 |
| 40 | qubba-mosque | hours-fees | NO | guide | A | Мечеть Эль-Кубба в Эль-Хуфуфе: путеводитель | 43 |
| 41 | sahood | unesco | yes | unesco | B | Дворец Сахуд: часть объекта ЮНЕСКО «Оазис Аль-Ахса» | 51 |
| 42 | salwa-beach | free | yes | free | A | Пляж Сальва в Аль-Ахсе: вход свободный | 38 |
| 43 | shaban | free | yes | free | A | Гора Эш-Шабаан в Аль-Ахсе: вход свободный | 41 |
| 44 | tahimiyah-e | hours-fees | NO | guide | A | Восточная мечеть Эт-Тахимии в Аль-Ахсе: путеводитель | 52 |
| 45 | tahimiyah-w | hours-fees | NO | guide | A | Западная мечеть Эт-Тахимии в Аль-Ахсе: путеводитель | 51 |
| 46 | taraf-zoo | hours | NO | guide | A | Зоопарк Эт-Тараф в Аль-Ахсе: путеводитель | 41 |
| 47 | thulaim | free | yes | free | A | Гора Эс-Сулайм в Аль-Ахсе: вход свободный | 41 |
| 48 | tuwaither | free | yes | free | A | Гора Абу-Хусайс в Аль-Ахсе: вход свободный | 42 |
| 49 | umzurainiq | free | NO | guide | A | Мечеть Умм-Зурайник в Эль-Хуфуфе: путеводитель | 46 |
| 50 | uqair-beach | guide | yes | guide | A | Пляж Эль-Укайр в Аль-Ахсе: путеводитель | 39 |
| 51 | uqair-castle | guide | yes | guide | A | Крепость Эль-Укайр в Аль-Ахсе: путеводитель | 43 |
| 52 | uqair-mosque | guide | yes | guide | A | Мечеть порта Эль-Укайр в Аль-Ахсе: путеводитель | 47 |
| 53 | women-souq | hours | yes | hours | A | Женский народный рынок в Эль-Хуфуфе: часы работы | 48 |
| 54 | zaki-alsalem-farm | hours | NO | guide | A | Ферма Заки ас-Салема в Аль-Ахсе: путеводитель | 45 |

## C. Alternative-name glosses (common brief §4)

| page | status | old | new |
|---|---|---|---|
| qaisariyah | ready (not drift) | body_ru sentence 1: «Один из старейших и самых прославленных рынков в регионе Арабского залива: ему более двух веков.» | «Рынок Эль-Кайсария (или Кайсария) в Эль-Хуфуфе — один из старейших и самых прославленных рынков в регионе Арабского залива: ему более двух веков.» (also restores the name and "in Hofuf" that body_en carries and body_ru lacked) |
| asfar | ready (not drift) | body_ru sentence 1: «Озеро Эль-Асфар — один из двенадцати компонентов объекта «Оазис Аль-Ахса», включённых в Список всемирного наследия ЮНЕСКО.» | «Озеро Эль-Асфар (в переводе — Жёлтое озеро) — один из двенадцати компонентов объекта «Оазис Аль-Ахса», включённых в Список всемирного наследия ЮНЕСКО.» |
| qasr-ibrahim | DRIFT: wording only | current body_ru: «Каср-Ибрахим (в переводе — дворец Ибрахима)» | «Каср-Ибрахим (в переводе — дворец Ибрахима, или дворец Ибрагима)» |
| jabal-al-qarah | DRIFT: wording only | current body_ru: «Джабаль-эль-Кара (в переводе — гора Эль-Кара)» | keep «Джабаль-эль-Кара (в переводе — гора Эль-Кара)» |

Notes on the glosses:
- **asfar.** The page's English source never says "yellow". The gloss rests on the Arabic name itself (الأصفر = «жёлтый»), as a translation gloss like the existing ones on the Jabal al-Qarah and Qasr Ibrahim pages. It is not a factual claim. If the manager reads §4 "source supports yellow" as requiring the English text, drop it.
- **qasr-ibrahim.** The termbase entry «Каср-Ибрахим» rejects «Ибрагим» as a site form. The manager's §4 decision keeps it once as a variant. This conflict is recorded as termbase proposal TP-4 and needs the owner or integrator to confirm a gloss-only exception.
- **jabal-al-qarah.** The manager's «гора Аль-Кара» **cannot be published**: C20 fails any /ru/ page with «Аль-» before anything but «Ахс». The existing gloss «гора Эль-Кара» (allowed by naming_policy.no_pleonasm) already answers «гора … кара» searches except for the article. An «Аль-Кара» form would need an owner-approved C20 exception, which is not done here.
- **Placement for the drift integrator.** Put the gloss in body_ru at the first mention of Каср-Ибрахим / Джабаль-эль-Кара, exactly once, not in headings.

## Source defects (logged, not fixed)

1. **ahsa-museum:** the EN card shows hours (Sunday–Thursday 8:00 am – 2:30 pm) and free entry; the RU card shows neither (no value_ru).
2. **ardh-alhadarat:** the EN card shows SAR 10 for children; the RU card shows only the adult fare.
3. **uqair-castle:** the EN card shows "Open for exterior visits / No entry inside"; the RU card has neither. answer_en also omits the restoration closure that answer_ar and both bodies carry.
4. **hamidiyah-souq:** RU body_ru and summary_ru say «отстроили заново» (rebuilt), but ar says رُمِّم and en says "restored". The RU page needs correcting. Hand this to a drift or fix batch.
5. **uqair-beach:** RU summary and body say «одно из старейших мест летнего отдыха в регионе Арабского залива». en says "on this coast" and ar says "على الخليج", so the RU widens the claim.
6. **women-souq:** the en and ar answers name "everyday household goods", which the bodies do not mention.
7. **27 attraction cards** lack RU practical values, so the RU title benefit falls back (see B).

## Gaps (no source; not written)

- None for the answers: every fact is on its page.
- The RU child fare (ardh-alhadarat) and the RU museum hours (ahsa-museum) exist only in EN/AR card data. They are not translated here because they are outside this batch.

## Revision 1 (after the judge, 86 → return; items 4–6)

- asfar: the verbless sentence became «Здесь, посреди пустыни, останавливаются перелетные птицы.» The UNESCO clause is now its own sentence, so description_ru sentence 1 is a whole answer sentence. 43 tokens.
- jabal-al-qarah: «В 12 пещерах температура держится около 20 °C…». «горы» was dropped to stay at 45 tokens. This matches the refreshed body_ru wording. 45 tokens.
- uqair-beach: the amenities now sit beside the beach («Рядом — навесы и удобства»), per the body «По соседству устроены навесы» and the ar يجاور. Caravan places are «бронируют онлайн», per the card. «на этом побережье» became «на побережье» to stay at 45 tokens.
- е-policy of the round was applied (водоемов, перелетные, колесах, неподалеку).
- palm-village «2026 года» was not added: it would take the answer to 46 tokens without cutting a fact.
