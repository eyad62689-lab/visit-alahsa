# drift-a: notes for the integrator (seo-geo-de-2026-12, 2026-12-02)

Batch: four German attraction pages whose `body_de` is older than the current `body_en` (C73 drift; baseline lock 2026-10-22), plus the 18 missing German FAQ entries on them. Pages: jabal-al-qarah, jawatha-mosque, qasr-ibrahim, al-uqair (same split as ru `drift-a`). Only stages 1–5 were run. Stage 1 was run by the executor. Stages 2+3 and 4+5 were each run by a fresh sub-agent (model opus), working from the prompt files, in the skill grouping `1 → 2+3 → 4+5`. Stages 6 (blind reader on the BUILT page) and 7 (judge, 90) are still open. Nothing was self-approved. src/, termbase.json and tm.json were not edited. No build was run.

Files:
- `pack.json`: every string with id, file, key, how it renders, insertion position, en/ar source, old de, the final `de` and character counts. The `kept` list names every German field left unchanged and says why.
- `de-01…05.json`: stage outputs. de-03 holds the flags. de-04 holds the full fact trace, fence log and decisions. de-05 holds the 10-item checklist per page, all PASS.
- `de-final.json`: the values to write, keyed by the same ids.
- `termbase-additions.json`: 8 entries.
- `tm-additions.json`: 54 pairs. Jabal pairs are by body paragraph or heading; the rest are by field.

## Scope (measured against the current en/ar, sentence by sentence)
| page | what was stale | action |
|---|---|---|
| jabal-al-qarah | body_de 706 chars was the pre-deepening 4-sentence text (en is now 3,439 with 7 sections); summary_en now names the mountain; 5 en FAQ entries without de | new body_de (3,9k), new summary_de, 5 FAQ q/a. faq[3] is Arabic-only and stays untouched |
| jawatha-mosque | en added "The historic Jawatha Mosque …" and the Jawatha Park sentence; summary_en "in Al-Ahsa and in Islam"; 5 FAQ | 2 changed + 1 new sentence; first 3 sentences verbatim; summary_de; 5 FAQ q/a |
| qasr-ibrahim | en added "(Al-Qubba Mosque)"; 4 FAQ | one insertion „(die Al-Qubba-Moschee)“, everything else verbatim; 4 FAQ q/a |
| al-uqair | only en change was Gulf → Arabian Gulf, already in de | **body/summary unchanged**; 4 FAQ q/a |

Kept unchanged on all four pages: title_de, kicker_de, area_de, bestTime_de, and every practical label_de/value_de. They are already current; the Jabal card already reads „Täglich 8:00–23:00 Uhr …“. No `highlights`/`tips` fields exist on these pages.

## Hero / summary (layout constraint)
| id | old de | new de | chars old → new |
|---|---|---|---|
| jabal.summary_de | Höhlen im Herzen der Oase, von der Zeit gemeißelt: im Sommer kühl, im Winter warm. | Höhlen des Jabal al-Qarah in der Oase, von der Zeit geformt: sommers kühl, winters warm. | 82 → 88 (+7 %) |
| jawatha.summary_de | Eine der ältesten Moscheen des Islams und der Überlieferung nach der erste Ort nach der Moschee in Medina, an dem ein Freitagsgebet abgehalten wurde. | Eine der ältesten Moscheen Al-Ahsas und des Islams – der Überlieferung nach der erste Ort nach der Moschee in Medina, an dem ein Freitagsgebet abgehalten wurde. | 149 → 160 (+7 %) |

Bodies: jabal 706 → 3,9k; jawatha 987 → 1,120; qasr 1,005 → 1,028; uqair unchanged. No title or H1 changed.
Note: these pages have no `description_de`. DetailView therefore uses summary_de as the meta description and as the JSON-LD description, and both are below 120 characters. Descriptions and answer paragraphs belong to another batch.

## Insertion (mechanical)
- `summary_de` and `body_de`: replace the existing top-level value with a single-line, double-quoted, JSON-escaped string (`JSON.stringify`). Paragraphs are joined by `\n\n`, because lock.mjs refuses block scalars.
- FAQ: in the faq item at the 0-based index given in the id, insert `q_de`/`a_de` as two lines after `a_zh` and before `q_ru`, the same position as in asfar.md. Use 4-space indent and double-quoted JSON-escaped values, because C21 parses only that form. Jabal indexes 0,1,2,4,5 (3 is Arabic-only); jawatha 0–4; qasr 0–3; uqair 0–3.

## Decisions by precedent (details in de-04 `_decisions`)
- **Naqa, not Naqah.** Owner ruling 2026-10-22 fixed «النقا»; official English "An Naqa". The termbase entry „Naqah Cave (كهف الناقة)“ predates it, so an amendment is proposed. Out of scope: `src/content/blog/jabal-qarah-de.md:28` (and the zh blog) still say "Naqah". Collect them for a sweep.
- **Cave enumeration** follows the approved pattern „die Höhlen Nashab, Naqa, Eid, Mahyoub und Bu Saleh“ (de-blog-7: no hyphen compound for names readable as German words). The single mention is „die Nashab-Höhle“.
- **„Al-Tuwaither“** (published form in tuwaither.md and shaban.md), not body_en's "Al-Tuwaithir". Logged as a source defect.
- **„Al-Shaban“ in quotes** as the historical name of the Qarah-Berg, per the termbase entry Al-Shaban (two referents, no compound). body_en has "Jabal Al-Shab'an".
- **Removed by the fence:** the stage-3 gloss „Fastenmonat“ before Ramadan. It is not in en or ar, Ramadan is a Duden word, and published pages use it bare.
- **Restored by the fence:** „von rund 20 °C“ in jabal faq[2].a_de. The Arabic answer carries «يقارب 20°م» and the English dropped it. Arabic decides (J3). C21 passes because the body carries 20 °C.
- **Kept identifications** (not new facts):
  - „Gouvernorat Al-Ahsa“ for the Arabic «المحافظة».
  - „Jawatha-Park“ in the jawatha FAQ answers (detached field names its subject; the park is named in the body; „neben/benachbart“ per A1).
  - uqair faq[1] „an der Küste Saudi-Arabiens am Arabischen Golf“ (O-GULF R7; detached geography).
- **Visit-card pointer:** en "Details are in the visit card above" became „Die Einzelheiten stehen bei „Besuchsinformationen“ auf dieser Seite“. The card is an aside, beside the text on desktop and after it on mobile, so "above" is false. „Besuchsinformationen“ is `det.visitInfo`. This is the same handling as the ru batch.
- **„im Dorf Al-Qarah“** follows the termbase, although the Arabic says «بلدة» in "Getting there" and «قرية» in "History".
- **Hours format:** Jabal uses „täglich 8:00–23:00 Uhr“ (brief form = card). Qasr and jawatha FAQ prose use „von 8 bis 16 Uhr“ / „von 8 bis 24 Uhr“ (de-blog-6: ranges in prose with „bis“). C83 reads `bis` as a range word (RANGE_WORDS.de), so the times equal the cards. This cross-page format difference is logged.
- **Qasr:** no „Palastfestung“ and no „(die Kuppelmoschee)“ gloss. The guard strings stay verbatim, and the source itself explains "domed" (gloss_regel).
- **jawatha faq[3]** is verbatim the published jawatha-park answer (the neighbour binds).
- **Hubaish without Al-** in the jawatha enumeration follows body_en and the approved sentence (existing termbase note).

## Fact fence (summary; full trace in de-04 `_fact_trace`)
Every number and name traces to body_en and the Arabic body or the card:
- **Jabal:** 01, 2018 (UNESCO; official opening January 2018), 2016, 2020 / etwa 10 Prozent, 12 Höhlen (Saudipedia), the five caves, 28 Längsgänge / 1,5 Kilometer (STA), 20 °C / 40 °C (Saudipedia), 2023 (Al-Yaum), 8:00–23:00 Uhr, 50 SAR for adults, the single ticket via „Land of Civilisations“, the four villages, Dougha Al-Gharash, „48 Stunden in Al-Ahsa“.
- **Jawatha:** Banu Abd al-Qais, the Mohammed bin Salman project, the three named mosques, Jawatha-Park, 10 bis 15 SAR, 8 bis 24 Uhr, Dorf Al-Kilabiyah.
- **Qasr:** Al-Qubba, Chandal-Holz, 2018, Sa–Do 8–16, ein bis zwei Stunden.
- **Uqair:** no numbers.

C21: every FAQ number occurs in body_de or the card (checked by script in stage 4).

Owner rulings checked:
- cave warmth in WINTER, no "Nacht" (C16)
- „die größte Oase der Welt“ with no Palmen- (C15)
- „täglich 8:00–23:00 Uhr“
- Naqa
- no `unesco` id added to Jabal
- nothing restricting non-Muslims at Jawatha
- „Prophetenmoschee“ kept and no „zweite“ (C30)
- Gulf = „Arabischer Golf“ forms (C76)
- qasr guards C36/C39/C40 and the „(der Ibrahim-Palast)“ gloss intact
- uqair C34 summary untouched

## Source defects (logged, not fixed)
1. jabal faq[2]: en omits the "~20 °C" that ar carries (de follows ar).
2. jabal body_en "Al-Tuwaithir" against "Al-Tuwaither" on the other en pages and in the termbase.
3. jabal ar calls Al-Qarah both «قرية» (History) and «بلدة» (Getting there).
4. jabal en "visit card above" does not match the layout.
5. jabal: the old name «جبل الشبعان» is also the separate attraction `shaban`. The published shaban page explains this.
6. al-uqair: area_en says "east of Al-Ahsa", faq[1] says "in eastern Al-Ahsa".
7. qasr faq[3]: ar «بقبّة أنيقة» (elegant dome) against en "domed".
8. jawatha: summary states the Medina claim with no hedge, while the body says "is said to be" / «ويُذكر». The de keeps the approved hedge „der Überlieferung nach“.
9. Out of scope: "Naqah" in blog/jabal-qarah-de.md (de) and the zh blog.

## Gaps
None. No fact was needed that the sources lack.

## Integrator steps
1. Write the `de-final.json` values per "Insertion" above. Do not touch any other language field.
2. Merge `termbase-additions.json`:
   - Naqa amendment
   - pending entries: Nashab-Höhle, Bu-Saleh-Höhle, Al-Dalwah
   - verified entries: Wiedehopf, Bienenfresser, Bülbül
   - a note on Al-Tuwaither
3. Merge `tm-additions.json` (54 pairs).
4. Stage 6 must cut the blind reader's input from the BUILT /de/attractions/jabal-al-qarah/ page (whole body with headings and the FAQ section), and likewise for the other three pages.
5. After stages 6–7 pass, record the drift lock:
   ```
   node tools/translation/lock.mjs record jabal-al-qarah de
   node tools/translation/lock.mjs record jawatha-mosque de
   node tools/translation/lock.mjs record qasr-ibrahim de
   node tools/translation/lock.mjs record al-uqair de
   ```
   al-uqair needs no body text change.
6. Build (integrator only) and watch these checks: C21 (FAQPage now appears on all 4 de pages), C83, C16, C15, C30, C36/C39/C40, C34, C76, C22.
