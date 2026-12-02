# drift-b — notes (2026-12-02)

## 0. How the stages were run
I ran stages 1–5 myself, strictly in order, re-reading each prompt file (`ru-translation/prompts/01…05`). I did not spawn a sub-agent per stage because the batch is small: about 40 short strings plus one new paragraph. Each `ru-0N.json` holds the full value set after that stage, plus `_changes` (before→after) and the reason. `ru-final.json` = stage 5. Stages 6 and 7 (blind reader on the built page, judge ≥ 90) are not run: they belong to the independent reviewer. Nothing is self-approved. `_gen.mjs` regenerates every file from the repo and the data in it. It writes only into this folder.

## 1. Part 1: drifted attraction bodies (C73)
Method: for each slug I walked `git log` and computed `enSha(body_en)` per commit against `lock.json` → ru. I then diffed body_en (and summary_en / FAQ answer_en) between the locked commit and HEAD. **No `docs/attractions/<slug>/translation-pack.md` exists for these four slugs**: the en changes are small edits, not deepenings.

| slug | locked at → drifting commit | what changed in en | ru action |
|---|---|---|---|
| dar-alturath | e39c597 → **fc2798d** (2026-10-26) | new section `## Other heritage museums in Al-Ahsa` + 4 sentences. summary_en, FAQ, title unchanged. | **First paragraph kept byte-identical** (published 90/100). New H2 and paragraph appended. |
| uqair-beach | bbb9cbc → **e10c0a3** (2026-10-27) | body: «on the Gulf» → «on this coast». summary_en: «Gulf's» → «Arabian Gulf's». answer_en (ar/en only field): same as body. | **One sentence changed** (sentence 2). summary_ru already says «в регионе Арабского залива», so it is unchanged. FAQ q/a_en did not change. |
| hubaish | bbb9cbc → e10c0a3 | «(timber once imported to the Gulf)» → «…to the Arabian Gulf region)» | **No text change.** ru already has «(его когда-то привозили в регион Арабского залива)» from bbb9cbc. Lock record only. |
| salwa-beach | bbb9cbc → e10c0a3 | «among the finest on the Gulf» → «…on the Arabian Gulf» | **No text change.** ru already has «на побережье Арабского залива». Lock record only. |

New and changed sentences:
- **dar-alturath** (new): H2 «Другие музеи наследия в Аль-Ахсе» and paragraph «Дар ат-Турас — не единственный такой музей в оазисе. Музей традиционного дома Аль-Ахсы в Эль-Хуфуфе — старый дом оазиса с меджлисами (приёмными залами), кухней и комнатой невесты. Музей наследия Эль-Халифа к северу от Эль-Мубарраза выстроен как народный рынок по образцу рынка Эль-Кайсария. Музей Аль-Ахсы в Эль-Хуфуфе — официальный государственный музей оазиса: он рассказывает об истории и древностях края.» Everything above it is unchanged.
- **uqair-beach** (changed): «Это одно из старейших мест летнего отдыха ~~в регионе Арабского залива~~ → на этом побережье.» This follows en. It is consistent with ar «من أقدم وجهات الاصطياف على الخليج»: the coast named in sentence 1 is the Arabian Gulf coast. It also removes a doubled «Арабского залива» in consecutive sentences. Turkish precedent: tr-attr-6 «bu kıyının». C76 is unaffected (one Gulf mention removed; the remaining one keeps the qualifier).
- hubaish, salwa-beach: none.

Decisions (by precedent):
- **H2 inside body_ru**: no ru attraction body has a `## ` paragraph yet. The renderer supports it for every non-Arabic body (`DetailView.astro` L88–99), and tr already ships the same section (`body_tr` of dar-alturath, tr-attr-9). drift-a uses the same convention.
- **Links**: the Arabic section links the three museums; en has no links; the ru body is raw text. No links.
- **Arabic imperative** («إن أحببت التوسّع … فزر»): en dropped it, so ru follows en. No fact is lost.
- **Names**: all from termbase, as used on their own published pages: «Музей традиционного дома Аль-Ахсы», «Музей наследия Эль-Халифа», «Музей Аль-Ахсы», «Эль-Мубарраз» (gen. -а), «рынок Эль-Кайсария» (the name stays undeclined after the generic word). «Hasawi» → «оазиса» (naming_policy.adjektiv: no «ахсайский»; the genitive «Аль-Ахсы» would repeat the museum name directly before it).
- **Gloss**: «меджлис» is glossed once on dar-alturath («меджлисами (приёмными залами)»). The word did not occur on that page before (checked: 0 occurrences). Termbase #86 note; same form as najim-museum.
- The tm phrase «выстроен как народный рынок по образцу рынка Эль-Кайсария» is reused from khalifa-museum summary_ru.
- Brief rule 4 glosses (Хофуф, Кайсария, …) do not apply to these four pages.

## 2. Part 2: /ru/stay/ chalets
**The gate** (`StayView.astro` L50–52): a place is shown on /ru/ only if `blurb_ru` is set. `area_ru` and `alt_ru` fall back to en, and English fallbacks would count against C22, so all three fields are supplied for each of the 11 chalets (33 strings).

**Code changes the integrator must make (no Russian content works without them):**
1. `C.ru.kindLabels` has no `chalet` key. Every chalet card would render an empty eyebrow. Add `chalet: 'Шале'`.
2. `ACT` (L314–316) is `ar ? … : English`, so ru gets «Call», «Booking page», «Official account» and the aria-label «Call <name>». «Booking page» and «Official account» are two-word Latin chunks that match the en twin, and so is the aria-label «Call Amaya Resorts», so 11 cards would push /ru/stay/ toward the C22 limit. Add a ru branch: `{ call: 'Позвонить', booking: 'Страница бронирования', instagram: 'Instagram', site: 'Официальный аккаунт', callFor: (n) => \`Позвонить в ${n}\` }`. Update the L313 comment («ar/en وحدهما») too.
3. Optional, only if `hub-answers` does not ship them: `C.ru.methodP1` (the current ru predates the chalets: no phone numbers, no photo source), and the chalets FAQ item (en/ar 3rd of 4). Strings are in ru-final (`stay.methodP1`, `stay.faq.chalets.q/a`). `hub-answers` owns `stay.heroSum` and `stay.listH` (the counts «13 = 11 + 1 + 1» come from there); I did not touch them. The FAQ answer hard-codes «одиннадцать», as ar/en hard-code the count.

Conventions applied:
- **Names**: the card heading is `name_en` (Latin, done by code). `alt_ru` keeps the Latin name exactly as `name_en`, following the published dining-card precedent («Фасад кафе Bait Al-Koot…», «Стеклянный фасад Ammo…»). No generic word where the name already contains Chalet(s)/Resort(s), as with «Al-Koot Heritage Hotel». The Arabic names are not used. Blurbs carry no name (en blurbs carry none either).
- **No prices, no quality judgement, no photo-source disclosure on cards.** Each blurb lists only what ar/en list.
- **جلسة / seating** → «зона отдыха» throughout. Outdoor → «уличная», indoor → «в помещении». This keeps one term for one source word across 11 cards.
- **Gloss**: «меджлис (приёмный зал)» once on /ru/stay/ (La Vallée). The page has no other occurrence.
- **Areas**: Arabic is the arbiter for the generic word. «район» appears only where the ar has «حي» (Al-Quds), as in the published «Район Эль-Худуд». Roads follow B11-3: named after a place → «дорога на X» (Бани-Маан, Катар, Эль-Джафр); named after a person → genitive («дорога принца Султана»). The first word of an area line is capitalised, as in the published dining area lines.
- **Ranges**: «8–10» uses U+2013 with no spaces. No U+00A0 anywhere (checked).

## 3. Fact fence (stage 4)
Every number and name is traced. Nothing was added in stage 3, so nothing was removed.

| id | numbers / names in ru | source (en / ar) | result |
|---|---|---|---|
| dar.body_ru (new ¶) | Музей традиционного дома Аль-Ахсы · Эль-Хуфуф · меджлисы, кухня, комната невесты · Музей наследия Эль-Халифа · к северу от Эль-Мубарраза · рынок Эль-Кайсария · Музей Аль-Ахсы · официальный государственный · история и древности | en ¶2 sentence by sentence; ar «بمجالسه ومطبخه وغرفة عروسه»، «شمال المبرز»، «سوق شعبي يحاكي القيصرية»، «المتحف الحكومي الرسمي للواحة الذي يعرض تاريخ الأحساء وآثارها» | PASS |
| dar.body_ru (opener) | «не единственный такой музей в оазисе» | en «Al-Ahsa has more heritage museums» | PASS (restatement, no new fact) |
| uqair.body_ru | «на этом побережье» | en «on this coast»; ar «على الخليج» | PASS |
| amaya | «бохо», separate men/women sections, bedroom with jacuzzi, outdoor pool, seating | ar «بطراز «بوهو»… قسمان للرجال والنساء، غرفة نوم بجاكوزي، مسبح خارجي تحيط به جلسات»; alt «أضواء معلّقة» | PASS |
| bloom | modern, private outdoor pool, small garden, outdoor seating; alt: night, glass façade | ar/en | PASS |
| cove | private pool, flowers, garden, outdoor seating, private parking | ar/en | PASS |
| diamante | divided pool with children's section, play equipment in yard, indoor lounge | ar/en | PASS |
| la-vallee | near central Hofuf, pool, majlis, **2** bedrooms, parking inside («مواقف داخلية» → «на территории»; «крытая» rejected as an added fact) | ar/en | PASS |
| lilas | **8–10** people, shaded AC outdoor seating, barbecue, kitchen | ar «لـ8–10 أشخاص» | PASS |
| mulan | pool, garden with palms and climbers, outdoor seating overlooking it; alt by day | ar/en | PASS |
| palma | jacuzzi, terrace over inner courtyard, small garden, pool with loungers | ar/en | PASS |
| poinciana | pool, garden, indoor and outdoor seating; near Qatar Road | ar/en | PASS |
| sunrise | yard, lawns, pool, shaded seating, fire pit, room for family gatherings; swing «أمام» → «перед» | ar/en | PASS |
| wahat | Ain Al-Khudud area, glass-fronted building, palms, pool with water play («ألعاب مائية» → «водные аттракционы») | ar/en | PASS |
| area lines | Бани-Маан, Сувайдра, старая дорога на Эль-Джафр, район Эль-Кудс, дорога принца Султана, Эш-Шира аль-Джануби, дорога на Катар, Айн-эль-Худуд, Эль-Хуфуф | ar `area` | PASS (no patronymic added to «принца Султана») |
| stay.faq.chalets.a | **одиннадцать** шале; most with private pool + outdoor seating; call + booking/official buttons; bookings and prices with the chalet | en/ar FAQ | PASS |
| stay.methodP1 | names, locations, phone numbers from Google Maps; photos from official accounts; no prices/stars/recommendations; order is not a ranking | en/ar methodP1 | PASS |

## 4. Gaps and source defects
- **Gaps**: none needed. No hours, fees or distances were asked for or written.
- **Source note (not a defect)**: uqair ar body still says «على الخليج» where en says «this coast». Both are true. The ru follows en, which is compatible with ar.
- **Possible source defect for the owner**: ar `blurb` of amaya calls it «شاليه» (singular), while `name` is «شاليهات» and `name_en` is «Resorts». The ru follows the blurb. Not fixed.
- **Wording to watch for the reviewer**: «водные аттракционы» (ar «ألعاب مائية», en «water play features»). The alternative «водные игры» was weaker; neither adds a fact.

## 5. Integrator steps
1. Write the `ru-final.json` values: `dar.body_ru` and `uqair.body_ru` into the attraction frontmatter (`body_ru`, single-line JSON-escaped). Write `<slug>.blurb_ru/alt_ru/area_ru` into each `src/content/stay/<slug>.md` frontmatter, after `alt_en`, as in `continent-uqayr.md`. Write the `stay.*` strings into `StayView.astro` (§2, code changes 1–3).
2. Update the ru approval comment lines in the attraction files only after stage 7 passes.
3. **Lock record** (after stage 7 passes; all four, including the two with no text change, because their body_ru already matches the current en):
   ```
   node tools/translation/lock.mjs record dar-alturath ru
   node tools/translation/lock.mjs record uqair-beach ru
   node tools/translation/lock.mjs record hubaish ru
   node tools/translation/lock.mjs record salwa-beach ru
   ```
   Then C73 should no longer list these four for ru.
4. Merge `termbase-additions.json` (9 entries) and `tm-additions.json` (44 pairs).
5. Blind-reader input must be cut from the built `/ru/attractions/dar-alturath/`, `/ru/attractions/uqair-beach/` and `/ru/stay/`, not from these fields. The stay cards include the Latin heading and the buttons.
