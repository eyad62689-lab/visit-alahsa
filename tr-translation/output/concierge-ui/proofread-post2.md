# Proofread after judge round 2 — `concierge-ui` (tr-TR)

Role: `05-proofreader`, independent read of `judge-addendum.json` → `final_strings` (42 strings), against `pack.json` (en/ar/role) and `BRIEF.md`.
Edited in this round (F1–F6): `trip.title`, `advisor.stPlan`, `trip.cardOpen`, `trip.pdf`, `trip.mins`, `trip.saved`.

## Result

- Clean strings: **42 / 42**
- Real defects (must fix): **none**
- Optional remarks (taste, no change required): **3** (O1–O3 below)

## Mechanical checks (script over the two JSON files, read-only)

| Check | Result |
|---|---|
| Keys: count and order equal to `pack.json` | 42 / 42, same order |
| Placeholders `{n}` `{km}` `{min}`: same count as `en` in every string | PASS (0 mismatches) |
| No letter or apostrophe glued to a placeholder | PASS (`{n}. gün` carries the ordinal stop only; `{n} yer`, `{n} dk`, `{km} km`, `{min} dk` are space-separated) |
| `…` U+2026: exactly one, at the end, on the 5 strings whose `en` ends with it (`advisor.stSearch`, `stPlace`, `stRoute`, `stPlan`, `trip.updating`); none elsewhere; no `...` | PASS |
| Character inventory: only Latin letters, `ç ğ ı İ ö ş ü â`, digits, space, `. , ; : ? ( ) ' { } …` | PASS — no U+2019, no U+00A0, no `«»`, no straight `"`, no `✓`, no non-Latin digits |
| Spacing: no double space, no leading/trailing space, no space before `. , ; : ?` | PASS |
| Leftover «pano» / «program» (any case, any inflection) | none |
| Apostrophes (U+0027) | 6, all on proper names: `Anthropic'in`, `Bulbul'dan`, `Bulbul'un`, `Haritalar'da`, `Haritalar'dan`, `WhatsApp'ta` |

## Checklist of the role (11 items)

1. **Letters** — PASS. ASCII-stripped or i/İ–ı/I errors found: **none**. Capital `İ` correct in `İlk günün tarihi`; `ı` forms checked word by word (`yanıt`, `dışı`, `kayıtlı`, `planını`, `Durağı`, `sayısı`, `Yazdırın`, `tarayıcınızda`, `kaldırın`, `Haritayı`, `Rotayı`, `alınır`, `saklarız`, `mısınız`).
2. **Name forms** — PASS. `Bulbul` (not «Bülbül»), `Anthropic`, `Google Haritalar`, `WhatsApp`, `PDF` as fixed by the brief.
3. **Suffixes** — PASS. `Anthropic'in` (i → -in), `Bulbul'dan` / `Bulbul'un` (u, voiced l → -dan / -un), `Haritalar'da` / `Haritalar'dan` (a, voiced r), `WhatsApp'ta` (voiceless p → -ta). No apostrophe on a common noun (`mekânla`, `mekânın`, `tarayıcıdan`, `Takvime`, `sitenin`). Question particle written apart and harmonised: `yapar mısınız`, `istiyor musunuz`. Softening correct: `durak → Durağı`, `içerik → içeriğine`. Compound markers correct: `Gezi planı`, `Gezi planını` (plan-ı-n-ı), `Ziyaret süresi`, `Durak sayısı`, `sürüş süreleri`, `Paylaşım bağlantısını`, `paylaşım bağlantısıyla`.
4. **Address** — PASS. Zero `sen` forms; every imperative is polite plural (`isteyin`, `taşıyın`, `kaldırın`, `gösterin`, `gizleyin`, `açın`, `teyit edin`, `Yazdırın`, `kaydedin`, `kopyalayın`, `paylaşın`, `ekleyin`, `silin`, `kullanın`, `devam edin`); possessives in -iniz (`Sohbetiniz`, `planınız`, `tarayıcınızda`, `gezinizi`, `yerlerinize`, `planınızla`).
5. **Headings / labels** — PASS. Sentence case throughout; no final stop on headings, buttons, tags or status lines; full sentences (`advisor.notice`, `advisor.reduced`, `trip.empty`, `trip.google`, `trip.verify`, `trip.clearAsk`, `trip.shared`, `trip.stored`, `trip.card`) close with `.` or `?`.
6. **Termbase / published neighbours** — PASS. Byte-identical where the brief orders repetition: `trip.gmaps` = plan.route, `trip.share` = plan.copy, `trip.copied` = plan.copied without ✓, `trip.wa` = plan.share, `trip.shared` = first sentence of plan.shared.d with «plan» for «liste», `advisor.extLink` = «dış bağlantı», `trip.stops` label = trails.stopsCount «Durak sayısı». `durak`, `rota`, `gezi`, `gezilecek yerler`, `kayıtlı yerlerinize` (H10/M) respected. No form of `gezinmek`.
7. **Punctuation** — PASS (see mechanical table).
8. **Numbers** — PASS. Latin digits only (none hard-coded); `dk` and `km` without a stop, after a space.
9. **Anglicisms / bureaucratic Turkish** — PASS. No `-mektedir` / `bulunmaktadır`.
10. **Glossing** — not applicable (no kept Arabic term).
11. **Structure** — PASS. Plain text, no markdown, no links.

## The six edited strings

| Key | Text | Verdict | Read |
|---|---|---|---|
| `trip.title` | Gezi planı | OK | Indefinite compound, 3rd-person marker correct; sentence case; noun phrase, no stop. |
| `advisor.stPlan` | Gezi planı düzenleniyor… | OK | Same noun as the title, nominative subject of a passive (UI1-controls); `…` once at the end as in `en`. |
| `trip.cardOpen` | Gezi planını açın | OK | Same noun, accusative with buffer -n- (`planı` + `-nı`); polite plural. Sits correctly after `trip.card` «… bir gezi planınız var.» |
| `trip.pdf` | Yazdırın veya PDF olarak kaydedin | OK | «PDF olarak kaydetmek» is the standard collocation; `PDF` kept; no apostrophe needed (no suffix on the abbreviation). Meaning = en «Print or save as PDF» / ar. |
| `trip.mins` | Ziyaret süresi: {n} dk | OK | `{n}` once, followed by a space and the unit; label–colon–number as in the source. No «önerilen» written, so no fact added. |
| `trip.saved` | {n} yer kayıtlı yerlerinize eklendi | OK | `{n}` once, before a bare singular noun (no plural after a numeral, no suffix on the number); passive status line; `yerlerinize` = yer-ler-iniz-e, harmony correct. Count preserved; the source colon is replaced by count-first order (ruled, CON-3). |

Cross-consistency with the other 36: «Gezi planı» (title, status, card button) against «plan» inside the panel (`Henüz plan yok`, `Planı silin`, `Plan bu tarayıcıdan silinecek`, `Bu plan size …`, `Bu planı kullanın`, `Kendi planınızla devam edin`, `Plan tarayıcınızda saklanır.`) and against `advisor.chip4` «… bir gezi planı yapar mısınız?» and `trip.card` «… bir gezi planınız var.» — one noun for one thing, no second name left. `dk` identical in `trip.drive`, `trip.leg`, `trip.mins`. `eklemek` + `kayıtlı yerlerinize` identical in `trip.save` and `trip.saved`.

## All 42 keys

| # | Key | Verdict |
|---|---|---|
| 1 | advisor.notice | OK |
| 2 | advisor.ext | OK |
| 3 | advisor.extLink | OK |
| 4 | advisor.reduced | OK |
| 5 | advisor.stSearch | OK |
| 6 | advisor.stPlace | OK |
| 7 | advisor.stRoute | OK |
| 8 | advisor.stPlan | OK (edited) |
| 9 | advisor.chip4 | OK |
| 10 | trip.title | OK (edited) |
| 11 | trip.empty | OK |
| 12 | trip.day | OK |
| 13 | trip.stops | OK |
| 14 | trip.drive | OK |
| 15 | trip.leg | OK |
| 16 | trip.mins | OK (edited) — see O2 |
| 17 | trip.up | OK |
| 18 | trip.down | OK |
| 19 | trip.remove | OK |
| 20 | trip.map | OK |
| 21 | trip.mapHide | OK |
| 22 | trip.gmaps | OK |
| 23 | trip.google | OK |
| 24 | trip.verify | OK |
| 25 | trip.pdf | OK (edited) |
| 26 | trip.share | OK |
| 27 | trip.copied | OK |
| 28 | trip.wa | OK |
| 29 | trip.ics | OK |
| 30 | trip.date | OK |
| 31 | trip.save | OK |
| 32 | trip.saved | OK (edited) — see O1 |
| 33 | trip.clear | OK |
| 34 | trip.clearAsk | OK |
| 35 | trip.shared | OK |
| 36 | trip.useShared | OK |
| 37 | trip.keepMine | OK |
| 38 | trip.book | OK — see O3 |
| 39 | trip.updating | OK |
| 40 | trip.stored | OK |
| 41 | trip.card | OK |
| 42 | trip.cardOpen | OK (edited) |

## Real defects (must fix)

None.

## Optional remarks (taste or already ruled; no change required)

- **O1 — `trip.saved`** «{n} yer kayıtlı yerlerinize eklendi»: the source noun «sights / معالم» is now the generic «yer». The count and the destination are intact and the button just above names «Gezilecek yerleri», so nothing is lost in context; it is a generalisation of the noun, not a dropped fact (ruled in CON-3). A side effect worth knowing: «yer … yerlerinize» repeats the stem within five words. Nothing shorter keeps H10/M.
- **O2 — `trip.mins`** «Ziyaret süresi»: the label is printed on every stop, including a meal or a break, where «ziyaret» is looser than en «Time there» / ar «المدة». Already logged by the judge as a source-side strain; linguistically correct.
- **O3 — `trip.book`** «Rezervasyon: mekânın kendi sayfası» (not edited in this round): «kendi» has no counterpart in en «the venue's page» / ar «صفحة المنشأة», and the pack role describes the link as the venue's page on this site while the judge's ruling CON-2 states the link is external in the code. Kept by ruling with a recorded condition (drop «kendi» if the link points to the site's own page); raised here only so the coordinator can confirm which of the two descriptions of the link is the true one.
