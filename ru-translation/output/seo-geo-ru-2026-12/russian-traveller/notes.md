# notes — batch `seo-geo-ru-2026-12/russian-traveller`

Executor run on 2026-12-02. Stages 1–5 ran as five fresh sub-agents (model opus), one per stage, in strict order (ru-01 … ru-05). Stage 5 made no corrections (ru-05 = ru-04 text). Stages 6 (blind reader on the built page) and 7 (judge, threshold 90) are NOT run — they belong to the independent reviewer. Nothing in src/, termbase.json or tm.json was edited; no build.

## Process
1. Fact list (`facts.md`): every official page fetched by the executor today with curl (raw HTML, tags stripped by node), quotes copied from the page text. Sources: kdmid.ru (KonsInfo «Общие сведения о стране» and «Консульские учреждения России»), SPA English item w2582764 (11 May 2026), MOFA news item (1 Dec 2025), visa.visitsaudi.com home page (eligible-countries list). Stage 4 re-fetched both kdmid pages and re-verified address/phones character by character (same byte sizes as the first fetch).
2. Internal English source (`source-en.md`) written from the fact list only, each sentence tagged with fact ids.
3. Stages 1–5 → `ru-final.json`.

## Where each string goes (integration)
| id | target | code change? |
|---|---|---|
| vg.russia.h / p1 / p2 / p3 / src | `src/data/visa-guide.ru.ts` (via `tools/translation/apply-visa-guide.mjs`) — NEW optional field, e.g. `russia?: { h: string; parts: string[]; src: Rich }` in `VisaGuideContent` (`src/data/visa-guide.ts`); render in `VisaGuideView.astro` as the FIRST card in `<article class="vg-body">` (before the intro card), `aria-labelledby="vg-russia"`, paragraphs from `parts`, then a small source paragraph rendering `src` (external link with `target="_blank" rel="noopener"`). Other languages: field absent → nothing rendered. | YES (type + view) |
| vg.faq.ru1, vg.faq.ru2 | `visa-guide.ru.ts` → `faq.items`, as items 0 and 1 (FAQPage follows automatically) | see FAQ cap below |
| vg.intro.last | `visa-guide.ru.ts` → `intro.parts[8]` (replace the last string part) | no |
| plan.faq.timecur | `src/components/views/PlanTripView.astro` → `ru.faq`, new item after «Когда лучшее время для поездки в Аль-Ахсу?» (becomes index 5) | no (data) |
| em.russia | `src/data/emergency.ru.ts` → `sections`, new Section object right after the section `id: "lost"`; the `Section` type and `EmergencyView.astro` already render `{id, h, paras[{lead?, text}], src[{label, href}]}`; the TOC picks it up | no (data; file is generated — route through its apply step) |

### Guard C28 (tools/check-visa-guide.mjs) — two items the integrator must resolve (do NOT weaken)
1. **(c) external links:** every external `<a>` in the visa-guide body must be in `VISA_OFFICIAL_LINKS`, and every link of that set must be present on EVERY language page. The kdmid.ru link in `vg.russia.src` would fail as a "stranger". Proposed extension (not a weakening: the ru page gains a required link, nothing is relaxed): add a per-language map, e.g. `VISA_EXTRA_OFFICIAL_LINKS = { ru: { kdmidCountry: 'https://www.kdmid.ru/docs/saudi-arabia/information-about-the-country/' } }`, merged into the allowed AND required set for that language only, with the same target/rel rule. Fallback if the manager rejects any guard change: render the source line with the URL as plain text («…сверьтесь со страницей Консульского департамента о Саудовской Аравии: kdmid.ru/docs/saudi-arabia/information-about-the-country/») — the attribution and date stay visible either way.
2. **(d) FAQ 5–7:** the ru FAQ already has 7 items; adding 2 gives 9 → C28 fails. Recommendation (by the page's own logic, no check change): drop two ru items whose content is already stated verbatim elsewhere on the same page — «Нужна ли резидентам стран Арабского залива виза для поездки в Аль-Ахсу?» (repeats the `gcc` route card and the table row) and «Можно ли работать по туристической визе?» (repeats the `tourist` route «Для кого» text) — and put the two Russia questions first. Result: 7 items. Cost: ru FAQ diverges from ar/en (two different questions). Alternative: add only vg.faq.ru1 and drop one item. Raising `faqMax` would be a guard relaxation — not proposed.
3. (b) no currency/fee: respected — the e-visa fee «117 долл. США» found on KonsInfo (F7) is deliberately not published.
4. (f) `updatedLine` stays «Последнее обновление: 17 октября 2026 года» (guarded literally; `VISA_UPDATED_ISO` is shared by all languages). The new card carries its own date «по состоянию на 2 декабря 2026 года». If the manager wants the ru page's update line moved to 2 December 2026, that needs a per-language `VISA_UPDATED_LINE.ru` + dateModified decision — flagged, not done.

## CONFLICT with existing site text (prominent)
**/ru/visa-guide/ tells every reader that a visa is needed.** `visa-guide.ru.ts` intro (last sentence, `intro.parts[8]`): «…имейте в виду: Аль-Ахса — саудовский город, и вам нужна виза для посещения Саудовской Аравии.» For citizens of Russia this has been wrong since 11 May 2026 (F1, F1s). Minimal change proposed (`vg.intro.last`): «…и вам нужна виза для посещения Саудовской Аравии, если только гражданство не позволяет вам въехать без визы, как гражданам России (см. раздел выше).» (159 → 258 chars; this is the intro card, not the hero.)
Softer, not changed: the hero lead «Поездка в Аль-Ахсу начинается с одного шага — подходящей вам визы…» still implies a visa for everyone; not edited because of the hero-height constraint and because the Russia card directly follows the hero. The page's top FAQ «Сколько действует туристическая электронная виза…» is no longer first once the two Russia questions are placed first.
Cross-language gap (out of scope): the ar/en visa guides have no Russia section; the source text for this batch exists only as `source-en.md` here.
No conflict on /ru/plan-your-trip/: its practical row «Валюта: Саудовский риял (SAR). Карты…» agrees with the new FAQ; the new FAQ says nothing about cards. No conflict on /ru/emergency/: the «lost» section's generic «свяжитесь с посольством … своей страны» is complemented, not contradicted.

## Decisions by precedent / rule
- Currency spelling «саудовский риял (SAR)» (termbase entry «SAR (Saudi riyal)», ru.wikipedia title); KonsInfo's «риал» not used.
- Saudi Press Agency = «Саудовское агентство новостей» (termbase, its self-name on spa.gov.sa/ru).
- «МИД России» used only for the Russian ministry (part of the self-name «КД МИД России»); the Saudi ministry stays «Министерство иностранных дел» per its termbase entry.
- хадж / умра without gloss on visa-guide (termbase [s4]).
- Umrah-in-Hajj-period exclusion stated only by the Russian side → attributed «по данным МИД России» in the visa card; the FAQ answer lists only exclusions both sides state (residence, study, work, Hajj).
- Purposes (tourism, business, relatives/friends) come from SPA (F2s) → every string that states them names SPA in its attribution.
- «россиянам/россияне» only in FAQ questions (search phrasing); answers say «граждане России».
- Embassy address and phones kept exactly as kdmid.ru prints them (mixed formats); the P.O. box omitted. «Рахмания», «ул. аль-Васити» are address-only forms (termbase additions flag that project transliteration would give «Эр-Рахмания»).
- Emergency label shortened from kdmid's «Телефон экстренной связи в случае чрезвычайной ситуации» to «Телефон экстренной связи:» (stage 2; tautology) — number unchanged.
- No alternative-spelling gloss needed in this batch (no Эль-Хаса/Хофуф pages touched).

## Fact fence (per string)
- vg.russia.h — no facts (question). 
- vg.russia.p1 — «11 мая 2026 года» F1/F1s; «соглашение … о взаимной отмене визовых требований» F1; «до 90 дней в течение календарного года» F2/F2s; purposes F2s; «в том числе в Аль-Ахсе» F19 (site fact). Kept.
- vg.russia.p2 — residence/study/work F2, Hajj F2s/F3, Umrah in Hajj period F3 (attributed), passport ≥6 months F5. Kept.
- vg.russia.p3 — Russia in eVisa eligible list F6 (+F6k). Kept.
- vg.russia.src — attribution + access date; link = KI-COUNTRY URL.
- vg.faq.ru1 — F1, F1s, F2, F2s, F3; attribution both sources + date. Kept.
- vg.faq.ru2 — 90 days/calendar year F2/F2s; «за одну поездку или суммарно за несколько» F2s/F2m; purposes F2s; passport F5; attribution both sources + date. Kept.
- vg.intro.last — F1/F2 (existence of a citizenship-based exemption for Russians). Kept.
- plan.faq.timecur — UTC+3 and no difference F8; riyal F9. **Removed at stage 4:** «как и в Москве» (Moscow's own offset is not in any fetched source; derived only).
- em.russia — name/address/district F11; phones F12; consular section phone, e-mail, hours F13; emergency phone F14; «где расположена Аль-Ахса» (Eastern Province) F19. All re-verified on kdmid.ru at stage 4.
Full per-claim table: `ru-04.json` → `fact_fence` (34 entries).

## Gaps (no official source found today → nothing written)
- F10 Mir / Russian-issued bank cards in Saudi Arabia — no NSPK, Bank of Russia or SAMA statement.
- F16 Direct flights Russia–Saudi Arabia (current operation) — only 2025 airline press releases and secondary press.
- F17 Dress code / decorum — KonsInfo text exists but is coupled with a religious-police description that could not be checked against a current Saudi official text; Saudi public-decorum regulation not retrieved.
- F18 Climate by month for Al-Ahsa — only national generalities on KonsInfo; NCM not retrieved.
- F7 e-visa fee — found (KonsInfo, 117 USD) but not publishable on visa-guide (C28 (b), owner decision 2026-10-16).
- F4 (all passport types incl. ordinary) and F15 (Consulate General in Jeddah) — confirmed but left out as not needed / not the Eastern Province's district.
- Travel advisories from Russian authorities — not checked (out of brief).

## Source defects
None in the site's ar/en sources for this batch (no counterpart). The one defect is the outdated ru visa-guide intro sentence above (it mirrors ar/en, which carry the same general statement — acceptable there because they do not address Russians).

## Length report
| id | old ru | new ru | chars |
|---|---|---|---|
| vg.russia.h (new H2) | — | Гражданам России: нужна ли виза в Саудовскую Аравию? | 52 |
| vg.russia.p1 (new direct answer, card body — not the hero) | — | see ru-final.json | 340 |
| vg.intro.last (intro card, not hero) | …и вам нужна виза для посещения Саудовской Аравии. | …если только гражданство не позволяет вам въехать без визы, как гражданам России (см. раздел выше). | 159 → 258 |
| em.russia.h (new H2) | — | Гражданам России: посольство в Эр-Рияде | 39 |
Titles, meta descriptions, H1s and heroes of the three pages are unchanged.

## Termbase / TM
- `termbase-additions.json`: 6 entries (Консульский департамент МИД России; Посольство Российской Федерации в Королевстве Саудовская Аравия; Россия; Москва; Рахмания; ул. аль-Васити), status verified, source kdmid.ru re-checked 2026-12-02.
- `tm-additions.json`: 9 pairs (visa card sentences, intro amendment, FAQ questions, emergency heading).
