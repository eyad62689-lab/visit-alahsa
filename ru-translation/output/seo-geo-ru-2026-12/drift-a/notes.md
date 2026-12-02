# drift-a: notes for the integrator (seo-geo-ru-2026-12, 2026-12-02)

Batch: four Russian attraction pages whose `body_ru` is older than the current `body_en` (C73). Stages 1–5 only. Stage 1 was run by the executor; stages 2+3 and 4+5 were each run by a fresh sub-agent (model opus) from the prompt files (the skill's grouping `1 → 2+3 → 4+5`). Stages 6 (blind reader on the BUILT page) and 7 (judge, 90) are still open, run by the independent reviewer. Nothing was self-approved. src/, termbase.json and tm.json were not edited, and no build was run.

Files: `pack.json` (sources and targets), `ru-01…05.json` (stage outputs; ru-04 holds the full fact trace, the fence log and decisions D1–D9; ru-05 holds the 11-item checklist per page), `ru-final.json` (field values to write), `termbase-additions.json`, `tm-additions.json`.

## How the drift was measured
`tools/translation/lock.json` holds the ru `enSha` (baseline 2026-10-22). I walked `git log` on each file to find the last commit whose `body_en` matches that hash, then diffed en at that commit against en today, sentence by sentence. I did the same for `summary_en` and the en FAQ.

| page | lock matches en at | en changed since | ru action |
|---|---|---|---|
| jabal-al-qarah | ff9a2e6 (2026-10-03) | body deepened 8f1524d/ad68d1e (2026-10-22), search phrases fc2798d (2026-10-26): whole body, summary, FAQ 1 (10 pm→11 pm, ru already fixed), new FAQ 6 (UNESCO) | new body, new summary, new FAQ 6 q/a |
| jawatha-mosque | 6240ea4 (2026-10-14) | fc2798d: "The historic Jawatha Mosque was restored…", new sentence "Beside the mosque stands Jawatha Park…", summary "in Al-Ahsa and in Islam" | 3 body sentences, summary |
| qasr-ibrahim | 39354e7 (2026-10-03) | fc2798d "(Al-Qubba Mosque)", e10c0a3 Gulf→Arabian Gulf (ru already done), d4b8ebe FAQ hours (ru already done) | 2 body sentences (also the manager gloss) |
| al-uqair | f4ed199 (2026-10-15) | e10c0a3 only: "the Gulf" → "the Arabian Gulf" in body/summary/FAQ. The same commit already gave ru «Арабского залива» everywhere | **no text change**, lock record only |

## Per page: what changed
- **jabal-al-qarah `body_ru`**: 610 → 3,679 chars. It is a new text with 34 sentences/headings, all new, on the deepened template with six `## ` headings in sentence case: История · Что вы увидите · Когда лучше приезжать · Как добраться · Часы работы и стоимость входа на Джабаль-эль-Кара · Советы посетителям. Approved phrasings are reused from the old ru and TM («тайна горы не в высоте», «в самый зной в них держится мягкая прохлада, а зимой — спокойное тепло», «камень почти касается плеч», «высокий зал, куда пробивается луч света», «крупнейший оазис в мире»). The five internal links in the Arabic appear by name only, as in body_en (raw text).
- **jabal `summary_ru`**: 82 → 86. «Пещеры Джабаль-эль-Кара высекло время в сердце оазиса: летом прохладно, зимой — тепло.» This is the hero and also the meta-description fallback; +5 %.
- **jabal FAQ 6** (new): `q_ru` 81 / `a_ru` 185. Insert into the 6th `faq` entry after `a_en` and before `q_tr`. The 4th entry is Arabic-only and stays untouched, per translation-pack.md.
- **jawatha-mosque `body_ru`**: 831 → 949. The first three sentences are verbatim. Changed: «Историческую мечеть Джавата отреставрировали…» (was «Мечеть отреставрировали…»); new «Рядом с мечетью находится парк Джавата — зеленый уголок, куда приезжают на семейные прогулки.»; last sentence «Побывать здесь» → «Побывать в мечети», because «здесь» would now point to the park.
- **jawatha `summary_ru`**: 94 → 104 (+10.6 %, at the hero limit). «Одна из старейших мечетей Аль-Ахсы и ислама; первое после Медины место, где совершили пятничную молитву.»
- **qasr-ibrahim `body_ru`**: 871 → 919. Sentences 3–6 are verbatim. Sentence 1 gets the manager gloss «(в переводе — дворец Ибрахима, в другом написании — дворец Ибрагима)». Sentence 2: «мечеть с изящным куполом» → «мечеть Эль-Кубба с изящным куполом». FAQ: `q_en` changed only "opening"→"visiting" hours; the ru question still fits, and `a_ru` already carries the 2026-11-17 hours. No change.
- **al-uqair**: nothing to write.
- No `summary_ru`/FAQ change on qasr or uqair. `kicker/area/bestTime/practical` are not touched anywhere; their en did not change.

## BLOCKER: C20 and «гора Аль-Кара»
Common brief §4 asks for «гора Аль-Кара» once on the Jabal page. `tools/check-consistency.mjs` C20 fails any /ru/ page whose text matches `/Аль-(?!Ахс)/`, so **the build will fail** with this text. Not weakening checks is non-negotiable, so the executor did not touch the guard. The manager must choose one of these:
1. A narrowly scoped, documented C20 exception for exactly this gloss string. This is the manager's call, not the executor's.
2. Swap in the fallback first sentence (no alternative name):
   «Джабаль-эль-Кара (в переводе — гора Эль-Кара) поднимается к востоку от Эль-Хуфуфа посреди зеленого оазиса, полного пальм, и тайна горы не в высоте, а в пещерах.»
   This means a plain string replace of `, в другом написании — гора Аль-Кара` with an empty string in `jabal.body_ru`.
Writing it lowercase («гора аль-Кара») would get past the guard but is an orthography error (the article opens the name), so it was rejected. A non-breaking hyphen would be a way around the guard, so it was rejected too.
«дворец Ибрагима» (Qasr) does not trip C20. However, it **overrides** the termbase entry «Каср-Ибрахим», which rejects «Ибрагим» with a source. It is logged as a one-time round-manager override (D4), and a note for that entry is proposed in termbase-additions.

## Decisions by precedent (details in ru-04 `_decisions`)
- D1: the stage-3 Ramadan gloss «— месяца поста» was removed by the fence. It was an explanatory addition, Рамадан is a dictionary word, and 6 published ru pages leave it unglossed.
- D2: no P2 gloss «(в переводе — Купольная мечеть)» on Qasr, because the source itself explains the name ("domed mosque"; gloss_regel "بدل المصدر").
- D3: the cave النشاب is «Эн-Нашшаб» (shadda ⇒ doubled consonant), pending.
- D6: settlement generics follow the Arabic per B9-4 («قرية» ⇒ деревня, «بلدة» ⇒ посёлок).
- D9: ё is selective («посёлок» as everywhere on the site, «включённого»; е elsewhere).
- "Details are in the visit card above" became «в карточке «Практическая информация» на этой странице». The card is an `<aside>` (DetailView.astro) that sits beside the article on desktop and after it on mobile, so "above" is not true. «Практическая информация» = `det.visitInfo`.
- «Как писала газета «аль-Яум» в 2023 году» varies the third «по данным» in a row. The attribution is kept, with no hedge turned into a firm claim.
- The first currency mention is «50 саудовских риялов (SAR)» (style_rules.waluta). Percent is written «10 %», as in published ru data.

## Fact fence (summary; the full table is in ru-04 `_fact_trace`)
Every number and name traces to body_en and the Arabic body: 01 (component), 2018 (UNESCO, and the official opening in January 2018), 2016, 2020 / about 10 %, 12 caves (Saudipedia), the five cave names, 28 passages / 1,5 км (Saudi Tourism Authority), 20 °C / 40 °C (Saudipedia), 2023 (Al-Yaum), 8:00–23:00 (and the same in the practical card), 50 SAR for adults, a single ticket sold through «Земля цивилизаций», «48 часов в Аль-Ахсе». Jawatha: Abd al-Qais, the Mohammed bin Salman project, the three named mosques, Jawatha Park. Qasr: Al-Qubba, chandal wood, 2018. Removed by the fence: the Ramadan gloss only. C21: the FAQ 6 numbers «01» and «2018» appear in the ru body.
Owner rulings checked: cave warmth in WINTER (no night); «крупнейший оазис в мире» with no palm/natural; «в пределах компонента 01» (no `unesco` id on the page, none added); «Эн-Нака»; «ежедневно 8:00–23:00»; nothing restricting non-Muslims at Jawatha; «Арабский залив».

## Source defects (logged, not fixed)
1. Jabal: the Arabic body calls Al-Qarah «قرية» (History) and «بلدة» (Getting there), so ru has «деревня» and «посёлок» in one page (B9-4).
2. Jabal: "visit card above" does not match the layout (see above).
3. Jabal: the old name «جبل الشبعان» is also the name of the separate attraction `shaban` («Джабаль-эш-Шабаан»). The same form is used, and the published shaban page already says that the name once belonged to Al-Qarah. Readers may still link the two.
4. Jabal: the vocalisation of «النشاب» is unconfirmed (Эн-Нашшаб pending; the owner can correct it by local pronunciation).

## Gaps
None. No fact was needed that the sources lack.

## Integrator steps
1. Write the `ru-final.json` values into `src/content/attractions/{jabal-al-qarah,jawatha-mosque,qasr-ibrahim}.md`: `body_ru` and `summary_ru` as **single-line double-quoted JSON-escaped scalars** (paragraphs as `\n\n`; `lock.mjs` refuses block scalars). FAQ 6 `q_ru`/`a_ru` go into the 6th faq item after `a_en`. Decide the C20 blocker first.
2. Merge `termbase-additions.json` (3 new pending entries: Эд-Дальва, пещера Эн-Нашшаб, пещера Бу-Салих; note amendments to the Al-Shaban, Эн-Нака (source «النقا») and Каср-Ибрахим/Qubba entries; bird common nouns recorded) and `tm-additions.json` (21 pairs: Jabal by paragraph/heading, the rest by field).
3. After stages 6–7 pass, record the drift lock for all four pages (al-uqair needs no text change; its ru already matches the current en):
   ```
   node tools/translation/lock.mjs record jabal-al-qarah ru
   node tools/translation/lock.mjs record jawatha-mosque ru
   node tools/translation/lock.mjs record qasr-ibrahim ru
   node tools/translation/lock.mjs record al-uqair ru
   ```
   C73 then stops warning for ru on these four pages.
4. Build (integrator only): expect C20 per the blocker; C21 should pass; C15/C16 are unaffected.
5. Stage 6 must cut the blind reader's input from the BUILT /ru/attractions/jabal-al-qarah/ page, with the whole body and its headings (translation-pack.md).
