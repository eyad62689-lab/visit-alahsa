# proofread-post — `concierge-ui` (tr), after judge cycle 2

Role: `05-proofreader`, independent read of `judge.json` → `final_strings` (42 strings; 17 edited by the judge, E1–E17).
Date: 2026-12-07. Nothing edited; report only.

## Result

- **Clean: 42 of 42. Real defects (must fix): 0.**
- Optional remarks: 4 (none blocks application).
- The 17 judge edits introduced no grammar, suffix, apostrophe, case-government or placeholder slip.

## Method

1. Script on `final_strings` against `pack.json`: 42 keys, same order; every `{n}` `{km}` `{min}` present exactly as often as in `en`; no letter or apostrophe glued to a placeholder; `…` (U+2026) present once and final on exactly the five keys whose `en` ends with it (advisor.stSearch, stPlace, stRoute, stPlan, trip.updating), absent elsewhere; no `...`; no U+2019/U+2018, no U+00A0, no combining dot U+0307, no `«»`, no straight `"`; all strings NFC; no double/leading/trailing space, no space before `. , : ; ?`; no character outside ASCII + `ç ğ ı İ ö ş ü â …`.
2. Manual read of each string against `en`/`ar`/`role`: letters, i/İ and ı/I, vowel harmony, consonant assimilation, apostrophes, case government, agreement, register (`siz`), sentence case, meaning.
3. Code check for two judge claims: `src/scripts/trip-board.ts:223` (`extLink(s.book, t('trip.book'), t('advisor.extLink'))`) confirms trip.book is the text of an external link; `trip.title` is the fallback plan title (lines 275, 307) and the board button's aria-label (`Advisor.astro:125`).

## Table (E = edited by the judge)

| # | Key | E | Text | Verdict |
|---|---|---|---|---|
| 1 | advisor.notice | | Bulbul yanıt verirken önce bu sitenin içeriğine dayanır; site dışından gelen her bilgi, kaynağını belirten bir etiketle gösterilir. Sorular Anthropic'in hizmeti üzerinden işlenir. Sohbetiniz ve planınız tarayıcınızda kalır; siteyi geliştirmek için kişisel veri içermeyen bir özet (konular ve dil) saklarız. | OK |
| 2 | advisor.ext | E6 | Site dışı kaynak | OK |
| 3 | advisor.extLink | | dış bağlantı | OK |
| 4 | advisor.reduced | | Bulbul şimdilik hafif modda: yalnızca sitenin içeriğine dayanarak yanıt veriyor; site dışında arama yapmıyor, mesafe hesaplamıyor. | OK |
| 5 | advisor.stSearch | E5 | Site dışında arama yapılıyor… | OK |
| 6 | advisor.stPlace | | Haritada aranıyor… | OK |
| 7 | advisor.stRoute | | Mesafe hesaplanıyor… | OK |
| 8 | advisor.stPlan | E2 | Gezi programı düzenleniyor… | OK |
| 9 | advisor.chip4 | E4 | Bana iki günlük bir gezi planı yapar mısınız? | OK |
| 10 | trip.title | E1 | Gezi programı | OK |
| 11 | trip.empty | | Henüz plan yok. Bulbul'dan gezinizi planlamasını isteyin; planınız burada görünecek. | OK |
| 12 | trip.day | | {n}. gün | OK |
| 13 | trip.stops | | Durak sayısı: {n} | OK |
| 14 | trip.drive | | Sürüş: {km} km, {min} dk | OK |
| 15 | trip.leg | | Arabayla {km} km, {min} dk | OK |
| 16 | trip.mins | E7 | Süre: {n} dk | OK |
| 17 | trip.up | E8 | Durağı yukarı taşıyın | OK |
| 18 | trip.down | E9 | Durağı aşağı taşıyın | OK |
| 19 | trip.remove | | Durağı kaldırın | OK |
| 20 | trip.map | E10 | Rotayı haritada gösterin | OK |
| 21 | trip.mapHide | | Haritayı gizleyin | OK |
| 22 | trip.gmaps | | Rotayı Google Haritalar'da açın | OK |
| 23 | trip.google | | Mesafeler ve sürüş süreleri Google Haritalar'dan alınır; anlık trafik hesaba katılmaz. | OK |
| 24 | trip.verify | E17 | Site dışından gelen saat ve fiyat bilgilerini gitmeden önce mekânla teyit edin. | OK |
| 25 | trip.pdf | E11 | Yazdırın veya PDF kaydedin | OK (remark R1) |
| 26 | trip.share | | Paylaşım bağlantısını kopyalayın | OK |
| 27 | trip.copied | | Bağlantı kopyalandı | OK |
| 28 | trip.wa | | WhatsApp'ta paylaşın | OK |
| 29 | trip.ics | | Takvime ekleyin | OK |
| 30 | trip.date | | İlk günün tarihi | OK |
| 31 | trip.save | E12 | Gezilecek yerleri kayıtlı yerlerinize ekleyin | OK (remark R3) |
| 32 | trip.saved | E13 | {n} gezilecek yer kayıtlı yerlerinize eklendi | OK (remark R4) |
| 33 | trip.clear | | Planı silin | OK |
| 34 | trip.clearAsk | | Plan bu tarayıcıdan silinecek. Devam etmek istiyor musunuz? | OK |
| 35 | trip.shared | | Bu plan size bir paylaşım bağlantısıyla ulaştı. | OK |
| 36 | trip.useShared | E14 | Bu planı kullanın | OK |
| 37 | trip.keepMine | E15 | Kendi planınızla devam edin | OK |
| 38 | trip.book | E16 | Rezervasyon: mekânın kendi sayfası | OK (remark R2) |
| 39 | trip.updating | | Rota güncelleniyor… | OK |
| 40 | trip.stored | | Plan tarayıcınızda saklanır. | OK |
| 41 | trip.card | | Bulbul'un düzenlediği bir gezi planınız var. | OK |
| 42 | trip.cardOpen | E3 | Gezi programını açın | OK |

## Checklist (05-proofreader)

1. **Letters: PASS — none.** No ASCII-stripped word; `İlk` carries U+0130; every `ı` is intended (yanıt, dışı, kayıtlı, tarayıcı, yazdırın, kaldırın, açın, taşıyın, alınır, katılmaz, saklarız, yapılıyor, mısınız, planı, sayısı, Durağı, Haritayı, Rotayı, Planı).
2. **Name forms: PASS.** `Bulbul` (not Bülbül), `Anthropic`, `Google Haritalar`, `WhatsApp`, `PDF` as fixed.
3. **Suffixes: PASS.** `Bulbul'dan`, `Bulbul'un`, `Anthropic'in`, `Haritalar'da`, `Haritalar'dan`, `WhatsApp'ta` (hard p → -ta) all correct; U+0027 only; no apostrophe on a common noun (`mekânla`, `mekânın`, `tarayıcınızda`, `takvime`, `haritada`). Question particle apart and in harmony: `yapar mısınız`, `istiyor musunuz`. Buffer/softening: `Durağı`, `taşıyın`, `bağlantısıyla`, `planınızla`, `programını`.
4. **Address: PASS.** Every imperative polite plural (isteyin, taşıyın ×2, kaldırın, gösterin, gizleyin, açın ×2, teyit edin, Yazdırın, kaydedin, kopyalayın, paylaşın, ekleyin ×2, silin, kullanın, devam edin); no `sen` form.
5. **Headings/labels: PASS.** Sentence case throughout; no final stop on labels, buttons, status lines; full sentences closed with `.` or `?`; `dış bağlantı` lower case as the role requires.
6. **Termbase/brief compliance: PASS.** Published neighbours byte-identical (trip.gmaps = plan.route; trip.share = plan.copy; trip.wa = plan.share; trip.copied = plan.copied without ✓; trip.shared = plan.shared.d with «plan»; «dış bağlantı»); `kayıtlı yerlerinize` (H10/M); `gezilecek yer(ler)`; no form of `gezinmek`; no visible label ending in `sorun`/`yazın`/`alın`/`kalın` (ADV-1).
7. **Punctuation: PASS.** See method 1.
8. **Numbers: PASS.** No literal digit; placeholders bare; `dk`, `km` after a space.
9. **Register: PASS.** No `-mektedir` chain; `teyit edin` is the published verb of the neighbouring notices.
10. **Glossing: n/a.**
11. **Structure: PASS.** 42 keys in pack order; placeholders and ellipses as in method 1.

## Case government and agreement, edited strings

- E4 `gezi planı yapar mısınız` — indefinite compound object + aorist question, correct.
- E5 `arama yapılıyor` — passive with patient, correct.
- E8/E9 `Durağı yukarı/aşağı taşıyın` — accusative object + directional adverb, correct.
- E10 `Rotayı haritada gösterin` — accusative + locative, correct.
- E12 `Gezilecek yerleri (acc.) kayıtlı yerlerinize (dat.) ekleyin` — `eklemek` governs acc. + dat., correct.
- E13 `{n} gezilecek yer … eklendi` — numeral + singular noun, singular passive verb, correct.
- E14 `Bu planı kullanın` — accusative, correct.
- E15 `Kendi planınızla devam edin` — `ile devam etmek`, correct.
- E16 `mekânın kendi sayfası` — genitive + possessive, correct.
- E17 `bilgilerini (acc.) … mekânla teyit edin` — `teyit etmek` acc. + `ile`, correct; `mekânla` is the right harmony form.

## Meaning against en/ar (edits)

No fact added or dropped that the judge has not already recorded. For the record:
- E12 drops «Plandaki» (en «the plan's sights», ar «معالم الخطة»): the scope word is gone from the button; recorded by the judge (rationale, CON-3).
- E8/E9 render earlier/later as up/down; recorded (source_defects).
- E14 «Bu planı kullanın» is narrower than «Make it my plan / اجعلها خطتي»; recorded.
- E16 adds «kendi»; see R2.
- E6 «Site dışı kaynak» (noun) for «From outside the site / من خارج الموقع»: same fact, no addition.

## Consistency

- Board noun: «Gezi programı» in trip.title, advisor.stPlan, trip.cardOpen — consistent; «pano» absent.
- «plan» for what the board holds (trip.empty, clear, clearAsk, shared, useShared, keepMine, stored, card, chip4) — consistent.
- «mekân» (trip.verify, trip.book), «durak» (trip.stops, up, down, remove), «rota» (trip.map, gmaps, updating) — consistent; `yer` only inside the two fixed names.

## Optional remarks (taste; no fix required)

- **R1 trip.pdf** «Yazdırın veya PDF kaydedin»: grammatical (bare indefinite object) but telegraphic; the fuller «Yazdırın veya PDF olarak kaydedin» (34 chars) is the idiomatic form. The judge chose brevity knowingly.
- **R2 trip.book** «mekânın kendi sayfası»: correct only while the link stays external (confirmed in `trip-board.ts:223`). The pack role still describes a page on this site; if the code ever links to the site's own venue page, «kendi» must go («Rezervasyon: mekânın sayfası»).
- **R3 trip.save** «Gezilecek yerleri kayıtlı yerlerinize ekleyin»: the «yerleri … yerlerinize» echo remains; inherent in the two binding names.
- **R4 trip.saved** begins with the placeholder; with a live value it reads «3 gezilecek yer kayıtlı yerlerinize eklendi», which is natural. Note only that the pack role asked for the count after a colon; the judge's reorder is recorded in CON-3.
