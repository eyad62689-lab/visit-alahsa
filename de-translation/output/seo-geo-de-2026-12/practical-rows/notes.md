# practical-rows (de): notes (2026-12-02)

Scope: every `practical` row in `src/content/attractions/*.md` that has no `label_de`/`value_de`. The eight pages of the Russian `drift-a` (jabal-al-qarah, jawatha-mosque, qasr-ibrahim, al-uqair) and `drift-b` (dar-alturath, uqair-beach, hubaish, salwa-beach) are excluded. Their slugs are read from the two ru `pack.json` files, attraction files only. Their own five missing rows belong to the German drift-b batch.

## 0. Counts and method
- `enumerate.mjs` (live repo) writes `rows-missing-de.json` (the list plus sibling-row flags) and `rows-existing-de.json` (the 52 existing de rows, used as the style reference).
- **Rows found: 64** on 40 pages. Of these, 63 are `verified: true`. One is `verified: false` (zaki-alsalem-farm row 1, „Visiting: Pending confirmation“). It never renders in any language, so it is listed under `pack.json → notRendered` and not translated.
- **Rows translated: 54** (108 strings).
- **Rows skipped by precedent: 9** (`pack.json → notApplied`).
- **Pages affected: 36.** These pages get at least one new de row. 24 of them showed no German visit row at all before. The other 4 of the 40 pages (abubakr-mosque, dibs, jabri-mosque, umzurainiq) have only a skipped row.
- All 54 rows existed when the de attraction batches ran. They were added on 2026-09-17 in 813bd50 („79 بنداً موثّقاً في 44 معلماً“). That commit landed after the de batches of 09-10/11, so de, ru and zh never received them. ur and tr did.
- Stages: I ran stages 1–5 myself, strictly in order, and re-read each prompt file (`de-translation/prompts/01…05`). I did not spawn one sub-agent per stage. drift-b (this round) did the same for its 6 practical strings. The material is 54 short card strings built from 13 repeating patterns, and no new proper name appears in it. `de-0N.json` = the full value set after stage N, plus `_changes` (before → after, reason). `de-final.json` = stage 5. Stages 6 and 7 (blind reader on the built page, judge ≥ 90) are **not run** and belong to the independent reviewer. Nothing is self-approved.
- `_gen.mjs` regenerates every deliverable from the live repo and writes only into this folder. Its self-checks: no U+2014, no du, no Arabic digits, no markdown, no spaced range, „Uhr“ at most once, no word > 22 characters, no Denglisch, and labels only from the existing family. It also runs **C83 in memory**: `tools/check-hours-prose.mjs` on the repo with the 54 rows merged gives 0 problems before, 0 problems after, and row-language readings 255 → 286. A **break test** passes: a wrong German time (national-park 6:00–19:00) is caught.
- `apply.mjs` is the integrator's applier. `--dry-run` writes nothing. On the current tree it reports 36 files, 54/54 rows, 0 problems. Each changed file is re-parsed and every row verified, and CRLF/LF is kept.

## 1. The precedent rule for skipping (notApplied)
**Rule:** a „Fees: Free entry“ row is not translated if the German card already shows the same fact in another rendered row. A second „Eintritt“ row would only repeat „kein Eintrittsgeld“.
- **Source of the rule:** German `drift-b` of this round (`../drift-b/notes.md` §1 and `pack.json → notApplied`), for hubaish (Entry row) and salwa-beach (Hours & entry row). ru and zh carry neither row on those pages. The existing de cards of abubakr-mosque, dibs, jabri-mosque and umzurainiq already omitted it.
- **Applied to 9 rows:**
  - abubakr-mosque, dibs, jabri-mosque, umzurainiq. Each already shows `Eintritt: Für das Gebet genutzte Moschee – kein Eintrittsgeld`.
  - arbaa, kanzan, shaban, thulaim, tuwaither. Each already shows `Öffnungszeiten und Eintritt: Frei zugängliches Gelände – kein Eintrittsgeld`.
- **Not skipped, by the same rule:**
  - „Hours: Open 24 hours“ on those five open sites is a new fact. „Frei zugängliches Gelände“ does not say „24 hours“, so the row is added, as drift-b did for salwa-beach.
  - „Free entry“ on bubakr-ribat, jalaniyah, qubba-mosque, tahimiyah-e/-s and uqair-mosque is added. Their existing de row is „Besuch: Für Besucher offen – …“ or „Situation vor Ort“, which carries no fee fact.
- **SEO evidence is unaffected by the skips.** `seo-benefits.ts` `hasFees` matches the Arabic label `/الرسوم|الدخول/`, and both kept rows carry it („الدخول“ and „المواعيد والدخول“). The `free` benefit stays provable on all nine pages.
- Every skipped row has a ready string (`Eintritt` / `Kostenlos`) in `notApplied`, in case the manager decides otherwise.

## 2. Decisions by precedent (formats and wording)
- **Labels:** taken from the termbase entry „practical labels“: `Öffnungszeiten`, `Eintritt`. Also from existing de labels: `Aktueller Status` (hamidiyah-souq). The only new label is `Kulturelle Besuche` (bubakr-ribat, ar «الزيارات الثقافية», en „Cultural visits“). No existing label fits it.
- **Times:** `_meta.style_rules` and the termbase note give „Täglich 8:00–22:00 Uhr“: 24-hour clock, HH:MM, range without spaces, „Uhr“ once. The 11 published hours rows and drift-b („Täglich 16:00–22:30 Uhr“) follow this. Midnight is `24:00` (palm-village, jawatha-park „Täglich 8:00–24:00 Uhr“). Two ranges are written „8:00–12:00 und 15:00–19:30 Uhr“, as on qaisariyah „8:00–11:30 und 16:00–23:00 Uhr“.
- **Days:** ahsa-museum spells the days out because en does. Its Friday/Saturday closure keeps the exact meaning: „(freitags und samstags geschlossen)“ for ar «(مغلق الجمعة والسبت)». C83 reads the same days (Su–Th, Fr, Sa) as in ar. zaki-alsalem-farm: „Donnerstag, Freitag und Samstag“. No prayer-time note occurs in these rows.
- **„Free entry“ → „Kostenlos“:** published pair on craftsmen-souq, qaisariyah and qasr-ibrahim.
- **„Open 24 hours“ → „24 Stunden geöffnet“:** drift-b salwa-beach. ar «مفتوح على مدار الساعة (24 ساعة)».
- **„SAR 15“ → „15 Saudi-Riyal (SAR)“:** termbase `waehrung` (first mention on the page takes the full form). Measured on dist-base: 0 „SAR“/„Riyal“ on /de/attractions/dhafar-museum/ and najim-museum/.
- **„Temporarily closed“ → „Vorübergehend geschlossen“:** TM `ix.closedTemp`, and the trail intro wording about the Amiriah-Schule.
- **muhairis „garden and walkway“ → „Park und Spazierweg“:** the page body says „ein grüner Park“. The termbase binds «ممرات للمشي» / walking space to „Spazierweg“ (koot-park) and «ممرات مشاة» to „Fußweg“. «الممشى» is a walk for strolling, so I used „Spazierweg“. „Gehweg“ (pavement) was rejected.
- **king-abdullah-park „fountain shows“ → „Wasserspiele“:** a new generic term, proposed in `termbase-additions.json` (Duden lemma). „-show“ is Denglisch.
- **qubba-mosque:** „Zu denselben Zeiten geöffnet wie Qasr Ibrahim“. The value does not repeat the label word. „Qasr Ibrahim“ is the termbase form, and the page already glosses it („Qasr Ibrahim (dem Ibrahim-Palast)“). The Friday closure of Qasr Ibrahim is not added, because the row does not state it.
- **tahimiyah-e/-s:** „Tagsüber für Besucher zugänglich“. „zugänglich“ is the published wording for open sites.
- **Evening-only private museums** (abdulrazaq, dhafar, najim): „Abends …, nach vorheriger Absprache“ is used as one wording for the one fact. ar «بالاتصال المسبق» / «بالاتصال والتنسيق المسبق» means by contacting in advance. dhafar adds „Buchung“ (ar «بالحجز»).
- **No `source_de`:** `source*` and `verifiedAt` are internal fields and are never rendered (CLAUDE.md). The rows get `label_de`/`value_de` only.
- **Prompt 04 still says „never Arabischer Golf“.** That is outdated (O-GULF), as drift-b also notes. None of these rows mention the Gulf.

## 3. Fact fence (stage 4): every number and name traced to ar/en
Stage 3 introduced no fact. Stage 4 removed one word: uqair-castle row 0 „**Nur** von außen zu besichtigen“ became „Von außen zu besichtigen“. „only“ is not in ar «متاح للزيارة الخارجية» or en „Open for exterior visits“. The restriction belongs to row 1.

| row | numbers / names in de | ar | result |
|---|---|---|---|
| abdulrazaq #0 | 16:30, 21:30 | 4:30 م - 9:30 م، الفترة المسائية، بالاتصال المسبق | PASS |
| ahsa-house #0 | 16:00, 22:00, täglich | يومياً 4:00 م - 10:00 م | PASS |
| ahsa-museum #0 | So–Do, 8:00, 14:30, Fr+Sa closed | الأحد - الخميس 8:00 ص - 2:30 م (مغلق الجمعة والسبت) | PASS |
| dhafar #1, najim #1 | 15 SAR | 15 ريال | PASS |
| duqat #0 | 8:00, 12:00, 15:00, 19:30, täglich | يومياً 8:00 ص - 12:00 ظهراً \| 3:00 م - 7:30 م | PASS |
| kanzan-park #0, king-abdullah #0 | 16:00, 24:00 (+ Wasserspiele nach Sonnenuntergang) | 4:00 م - 12:00 منتصف الليل (عروض النافورة من بعد المغرب) | PASS |
| khalifa #0 | 16:00, 21:30 | يومياً 4:00 م - 9:30 م | PASS |
| lemon-farm #0 | Anbauzeiten, täglich, 16:00, 21:30 | يومياً في المواسم الزراعية 4:00 م - 9:30 م | PASS |
| muhairis/mushaqar/najm-park #0 | 16:00, 23:30 | 4:00 م - 11:30 م | PASS |
| national-park #0 | 6:00, 18:00 | 6:00 ص - 6:00 م | PASS |
| sawsan/taraf-zoo #0 | 15:30, 22:30 | 3:30 م - 10:30 م | PASS |
| strawberry #0 | Winter- und Frühlingssaison, 15:30, 21:30 | الموسم الشتوي والربيعي 3:30 م - 9:30 م | PASS |
| zaki #0 | Do, Fr, Sa, 15:30, 22:00 | الخميس والجمعة والسبت 3:30 م - 10:00 م | PASS |
| 7 × „Open 24 hours“ | 24 Stunden | (24 ساعة) | PASS |
| qubba #1 | Qasr Ibrahim | قصر إبراهيم التاريخي | PASS |
| khuzam, ameeriah, uqair-castle, tahimiyah, bubakr-ribat, all „Kostenlos“ | no number | as row | PASS |

C83 (times and days per row, all languages) passes in memory: 0 new problems.

## 4. Stage 5 checklist
1. Rechtschreibung: PASS (außen, Frühlingssaison, Kulturerbestätte, Spazierweg).
2. Durchkopplung: PASS. There is no proper-name compound in the new strings. „Qasr Ibrahim“ stands alone, as in the termbase.
3. Grammatik: PASS („wie Qasr Ibrahim“ needs no case marking; „ins Innere“).
4. Anrede: PASS. No address, and 0 du.
5. Termbase: PASS (labels, Qasr Ibrahim, Spazierweg, Saudi-Riyal (SAR)).
6. Interpunktion: PASS. Ranges have no spaces, and no quotation marks are needed.
7. Zahlen/Zeit/Währung: PASS (24-hour clock, „Uhr“ once, 24:00 for midnight, „15 Saudi-Riyal (SAR)“). Stage 3 had already applied the currency rule.
8. Denglisch: PASS. „-shows“ was removed in stage 2.
9. Glossierung: PASS. No new foreign term.
10. Struktur: PASS. Only two keys are inserted per row, and every other byte is unchanged (apply.mjs re-parses and verifies).

## 5. Effects the integrator should know
- **det.hoursNotice:** it now appears on /de/ for the 27 non-openSite pages that gain an hours or fees row, as it does on /en/ already. On openSite pages (arbaa, kanzan, koot-park, musa-park, shaban, stadium-park, thulaim, tuwaither) it stays absent. C12/C13 are unaffected in principle, but this must be confirmed on the build.
- **SEO title evidence:** these rows make `requires(…,'de')` true for `hours`, `hours-fees` and `free` on most affected pages. Today this is dormant: `seo-title.ts` composes de titles only when all five `de` benefit strings exist. Once they do, these pages may compose. Check the de title lengths at that point.
- **Collision:** the worktree has uncommitted changes in `seo-benefits.ts`, `seo-title.ts`, `DetailView.astro` and `content.config.ts`. This batch touches none of them. If any other batch of this round writes `label_de`/`value_de` on these rows, keep one. `apply.mjs` refuses a row that already has de.
- No title, meta description, H1 or hero is touched, so there is no length table for them. The card values range from 9 to 75 characters. The longest is khuzam at 75, against en 57.

## 6. Source defects and notes for the owner (logged, not "fixed")
- **uqair-castle row 1:** the label is «الرسوم» / „Fees“, but the value «لا دخول إلى الداخل» / „No entry inside“ states access, not a fee. The page has no fee fact. de renders it faithfully („Eintritt: Kein Zutritt ins Innere“), and the German label happens to read naturally. Through `hasFees`, the row also counts as fee evidence in en/ar.
- **ameeriah:** the hours row says «مغلق مؤقتاً» (temporarily closed), yet the page carries `seo.benefit: hours-fees` and a „Free entry“ row. The en title promises „Hours & Fees“ for a closed site. de follows the rows.
- **Hours rows without clock times** on pages whose `seo.benefit` is `hours`/`hours-fees`: qubba-mosque (hours of Qasr Ibrahim), tahimiyah-e/-s (daylight), dhafar/najim (evenings, by arrangement), koot-park/musa-park (24 hours). This is an en/ar editorial matter, noted for the title work.
- **khuzam:** the body says it was restored and opened for visits in 2017, and the card says «مغلق حالياً لأعمال الترميم». This is not a contradiction (it is a later closure), but the body does not mention the current closure.
- No disagreement between ar and en was found in any of the 54 rows. en drops «التاريخي» after Qasr Ibrahim (qubba), and no fact is lost.

## 7. Gaps
- zaki-alsalem-farm row 1 („Pending confirmation“, `verified: false`) is not rendered in any language. Nothing to translate.
- ru/zh still lack most of these rows. That is outside this batch.

## 8. Integrator steps
1. `node de-translation/output/seo-geo-de-2026-12/practical-rows/apply.mjs --dry-run`, then run it without `--dry-run`. It inserts `label_de: "…", value_de: "…", ` right after `value_en: "…", ` in each row listed in `pack.json` (one line per row, found by Arabic label + value + value_en).
2. Merge `tm-additions.json` → `de-translation/memory/tm.json` (28 label/value pairs not yet in TM) and `termbase-additions.json` → `termbase.json` (1 term: die Wasserspiele).
3. Build. Expect C83 green (shown in memory here). Look at the /de/ cards of a hours page (ahsa-museum), an openSite page (arbaa) and uqair-castle.
4. Blind reader: cut the input from the built /de/attractions/<slug>/ cards (dist), not from this folder.
