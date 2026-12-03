# drift-b (de): notes (2026-12-02)

Scope: the four drifted attractions that the Russian `drift-b` batch handled: **dar-alturath, uqair-beach, hubaish, salwa-beach**. The other four (jabal-al-qarah, al-uqair, jawatha-mosque, qasr-ibrahim) belong to `drift-a`; I did not touch them. All 18 missing German FAQ entries are on those four pages. My four pages have no missing German FAQ: uqair-beach has 4/4 `q_de/a_de`, and the other three have no FAQ in any language.

## 0. How the stages were run
I ran stages 1–5 myself, strictly in order, and re-read each prompt file (`de-translation/prompts/01…05`) before its stage. I did not spawn one sub-agent per stage. The reason is size: one new heading, one new paragraph (4 sentences), one changed sentence and 6 short practical strings. The Russian drift-b used the same method. Each `de-0N.json` holds the full value set after that stage, plus `_changes` (before → after) and the reason. `de-final.json` = stage 5. Stages 6 (blind reader on the built page) and 7 (judge ≥ 90) are **not run**: they belong to the independent reviewer. Nothing is self-approved.

`_gen.mjs` regenerates every file from the repo, with the current values read live. It writes only into this folder and ends with self-checks: no U+2014, no du, no markdown, no Arabic digits, no bare „Golf“, no segment longer than 22 chars, and paragraph 1 of dar byte-identical. Run it from the worktree root.

## 1. What drifted, and what I did
I checked the git history of each file since the de lock baseline (2026-10-22).

| slug | en change after lock | de state before | action |
|---|---|---|---|
| dar-alturath | fc2798d (2026-10-26): new section `## Other heritage museums in Al-Ahsa` + 4 sentences. summary/title unchanged. | paragraph 1 only | **paragraph 1 kept byte-identical** (91/100, batch-de-3); new H2 + paragraph appended |
| uqair-beach | e10c0a3 (2026-10-27): body „on the Gulf“ → „on this coast“; summary „Gulf's“ → „Arabian Gulf's“ | gulf-unify-1027 had already set „am Arabischen Golf“ in both | **sentence 1 changed**; summary_de already says „am Arabischen Golf“, so unchanged |
| hubaish | e10c0a3: „imported to the Gulf“ → „to the Arabian Gulf region“ | already „in die Region am Arabischen Golf“ (gulf-unify-1027 de-6) | **no text change**, lock record only |
| salwa-beach | e10c0a3: „on the Gulf“ → „on the Arabian Gulf“ | already „am Arabischen Golf“ twice (gulf-unify-1027 de-10/11) | **no text change**, lock record only |

I also checked parity of the other visible fields against the current en page (dist-base en vs de):
- **dar-alturath practical**: en shows „Hours: Daily 4:00–10:30 pm“ and „Fees: SAR 20 per person“. de showed neither, because the rows were added on 2026-09-17 (813bd50), after the de batch of 09-11. Both are **added**. Effect on /de/: the card now shows hours and fees, and `det.hoursNotice` appears, as on en (not openSite).
- **salwa-beach practical**: en shows a third row, „Hours: Open 24 hours“. That fact is not on de, so it is **added**.
- **Not added, by decision**: the „Fees: Free entry“ rows of hubaish and salwa-beach. Each repeats the fact of a de row already shown (hubaish „Eintritt: … kein Eintrittsgeld“; salwa „Öffnungszeiten und Eintritt: … kein Eintrittsgeld“). On hubaish, its German label would be a second „Eintritt“. Precedent: ru and zh skip these rows on both pages, and so does de on abubakr-mosque, dibs, jabri-mosque and umzurainiq. Ready strings are in `pack.json → notApplied` if the manager wants them.
- uqair-beach: `bestTime_de`, the caravan row and the 4 FAQ already match en, so they are kept.

## 2. Decisions by precedent
- **H2 inside body_de**: no de attraction body has a `## ` paragraph yet. The renderer supports it for every non-Arabic body (`DetailView.astro` bodyBlocks), and ru (`body_ru` dar-alturath, drift-b) and tr (tr-attr-9) ship this same section.
- **No links** (de bodies are raw text). The Arabic section links the three museums and uses an imperative („إن أحببت التوسّع … فزر“). en dropped the imperative, so de follows en. No fact is lost.
- **Opener**: „Al-Ahsa has more heritage museums“ directly under the H2 „Weitere Kulturerbe-Museen in Al-Ahsa“ would repeat the heading. Stage 2 changed it to „Dar Al-Turath ist nicht das einzige Museum zum Kulturerbe in Al-Ahsa.“ This restates the source and adds no fact. ru precedent: «Дар ат-Турас — не единственный такой музей в оазисе».
- **„majlis rooms“** → „Empfangsräume“. The house museum's own published `summary_de` uses „mit Empfangsräumen, Küche und Brautzimmer“, so it is reused from TM. No „Madschlis“, so no new gloss is needed. The page had 0 occurrences of „Madschlis“.
- **„old Hasawi house“** → „ein altes Wohnhaus der Oase“. Termbase gives „the Hasawi house → das Wohnhaus in Al-Ahsa“, but „Al-Ahsa“ right after the name „Al-Ahsa-Hausmuseum“ repeats the name. „der Oase“ is the same referent (ru precedent «старый дом оазиса»).
- **„is a folk souq echoing the Qaisariyah“** → „ist wie ein traditioneller Souk nach dem Vorbild des Qaisariyah-Souks gebaut“. This is the TM form from khalifa-museum `summary_de` („gebaut wie ein traditioneller Souk nach dem Vorbild des Qaisariyah-Souks“). A museum is not literally a souk.
- **„official government museum“** → „das offizielle staatliche Museum der Oase“ (TM, ahsa-museum `body_de`).
- **uqair-beach sentence 1**: replacing only the end („am Arabischen Golf“ → „an dieser Küste“) would leave „An der Küste … an dieser Küste“ in one sentence. Stage 2 therefore set the opening to „Am Arabischen Golf erstreckt sich …“. Facts are unchanged (en „Along the Arabian Gulf coast“), and C76 still holds: „Arabischen “ stands immediately before „Golf“. The page keeps a qualified Gulf mention, so the C76 per-language page count is unchanged. Sentences 2–4 are byte-identical.
- **Practical formats** (termbase „practical labels“ + `_meta.style_rules`): „Öffnungszeiten“ / „Eintritt“; „Täglich 16:00–22:30 Uhr“ (range without spaces, „Uhr“ once, as „Täglich 16:00–24:00 Uhr“ elsewhere); „20 Saudi-Riyal (SAR) pro Person“ (first SAR mention on the page; checked 0 „SAR/Riyal“ on dist-base de dar page); „24 Stunden geöffnet“ (ar „(24 ساعة)“, en „Open 24 hours“).
- **No `source_de`** on the three new rows: the source fields are internal data and are never rendered (CLAUDE.md). The ur/tr rows of the same lines carry no own source either. I also avoid coining an unsourced German name for „بلدية سلوى“.
- **Prompt 04 is outdated on the Gulf**: it still says „die Golfregion / der Golf — never Arabischer Golf“. The binding rule is owner ruling O-GULF 2026-10-27 (SKILL.md, C76), and I applied that. The prompt file should be updated by whoever owns the pipeline (logged, not edited: outside my folder).

## 3. Fact fence (stage 4): every number and name traced
Nothing was introduced in stage 3, so nothing was removed.

| id | numbers / names in de | source (en / ar) | result |
|---|---|---|---|
| dar.body_de (new ¶) | Dar Al-Turath · Al-Ahsa · Al-Ahsa-Hausmuseum · Hofuf · Empfangsräume, Küche, Brautzimmer · Al-Khalifa-Kulturerbe-Museum · nördlich von Al-Mubarraz · traditioneller Souk nach dem Vorbild des Qaisariyah-Souks · Al-Ahsa-Museum · Hofuf · offizielles staatliches Museum der Oase · Geschichte und Altertümer der Region | en ¶2 sentence by sentence; ar «بمجالسه ومطبخه وغرفة عروسه»، «شمال المبرز»، «سوق شعبي يحاكي القيصرية»، «المتحف الحكومي الرسمي للواحة الذي يعرض تاريخ الأحساء وآثارها» | PASS |
| dar.body_de (¶1) | unchanged: 25 Jahre · Mai 2017 · 300 Jahre | published 91/100 | kept |
| uqb.body_de | Arabischer Golf · Al-Uqair-Strand · „an dieser Küste“ | en „along the Arabian Gulf coast … on this coast“; ar «على ساحل الخليج العربي … من أقدم وجهات الاصطياف على الخليج» | PASS |
| dar.practical.hours | Täglich 16:00–22:30 Uhr | en „Daily 4:00–10:30 pm“; ar «يومياً: 4:00 م - 10:30 م» | PASS |
| dar.practical.fees | 20 Saudi-Riyal (SAR) pro Person | en „SAR 20 per person“; ar «20 ريال للفرد» | PASS |
| sal.practical.hours | 24 Stunden geöffnet | en „Open 24 hours“; ar «مفتوح على مدار الساعة (24 ساعة)» | PASS |

Termbase check: das Al-Ahsa-Hausmuseum (n.), das Al-Khalifa-Kulturerbe-Museum (n.), das Al-Ahsa-Museum (n.), der Qaisariyah-Souk (m., gen. „des Qaisariyah-Souks“), Al-Mubarraz, Hofuf (no article), Dar Al-Turath, der Arabische Golf (dat. „am Arabischen Golf“), der Saudi-Riyal (SAR). All are present, so `termbase-additions.json` is empty.

## 4. Stage 5 checklist
1. Rechtschreibung: PASS (Brautzimmer, Empfangsräumen, Altertümer, Küste). 2. Durchkopplung: PASS (Al-Ahsa-Hausmuseum, Al-Khalifa-Kulturerbe-Museum, Qaisariyah-Souks, Al-Uqair-Strand, Kulturerbe-Museen). 3. Grammatik: PASS (genders per termbase; „des Qaisariyah-Souks“; „am Arabischen Golf“). 4. Anrede: PASS (no address in the new text; 0 du). 5. Termbase: PASS, 100 %. 6. Interpunktion: PASS (no quotes needed; ranges without spaces). 7. Zahlen/Zeit/Währung: PASS (16:00–22:30 Uhr; 20 Saudi-Riyal (SAR)). 8. Denglisch: PASS (0). 9. Glossierung: PASS (no new foreign term; Souk is a Duden word already used on the page). 10. Struktur: PASS (keys unchanged; only the `## ` marker the renderer supports).

## 5. Lengths (no title/meta/H1/hero touched)
- dar-alturath `body_de`: 777 → 1,254 chars (en 1,121).
- uqair-beach `body_de`: 425 → 407 chars (en 365).
- Hero text, `<title>`, meta description and H1 are unchanged on all four pages.

## 6. Gaps (not written, outside this batch, or owned elsewhere)
- **uqair-beach `answer_de` / `description_de`**: en and ru have them; de does not. They are owned by the answer/description work of this round, not by drift. I did not write them.
- **Site-wide**: the 2026-09-17 practical rows (`verifiedAt: "2026-09-08"`, 78 rows) carry `label_de/value_de` on only 11. About 32 attractions show en hours/fees rows that de lacks (e.g. ahsa-house-museum, ahsa-museum, khalifa-museum, koot-park, national-park, najm-park …). This also limits the de composed-title benefit evidence (`requires(…,'de')`). I filled only the rows on my pages. The rest needs its own batch; the integrator's current `seo-benefits.ts` work may already plan it, so check before applying, to avoid double-writing these rows.
- **Collision note**: the worktree has uncommitted changes in `seo-benefits.ts`, `seo-title.ts`, `DetailView.astro` and `content.config.ts`. My practical rows add de evidence for dar-alturath (hours-fees) and salwa-beach (hours). If a titles batch also writes `label_de/value_de` on these rows, keep one.

## 7. Source defects / notes for the owner
- None that block. The Arabic dar section has links and an imperative that en dropped; de follows en, and no fact is lost.
- uqair-beach ar body still says «على الخليج» where en says „this coast“. Both are true (the coast is the Arabian Gulf coast), and de follows en.

## 8. Integrator steps
1. Apply `de-final.json` per `pack.json`:
   - `dar.body_de`: replace the whole `body_de:` value (JSON-escaped, single line).
   - `uqb.body_de`: replace the whole value, or replace `replace_old` with sentence 1 of the new value.
   - Practical rows: insert `label_de: "…", value_de: "…", ` after the stated `value_en` in the row identified by its Arabic `label`. dar-alturath rows 1–2; salwa-beach row 2.
2. Merge `tm-additions.json` into `de-translation/memory/tm.json`. Termbase: nothing to merge.
3. After stage 7 passes, update the de approval comment line in dar-alturath and uqair-beach. Then record the lock for all four (hubaish and salwa-beach too, since their `body_de` already matches the current en):
   ```
   node tools/translation/lock.mjs record dar-alturath de
   node tools/translation/lock.mjs record uqair-beach de
   node tools/translation/lock.mjs record hubaish de
   node tools/translation/lock.mjs record salwa-beach de
   ```
4. For the blind reader: cut the input from the built `/de/attractions/<slug>/` pages (dist), not from this folder.
