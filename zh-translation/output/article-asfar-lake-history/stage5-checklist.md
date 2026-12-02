# Stage 5 checklist: asfar-lake-history (zh) — proofreader

File checked: `asfar-lake-history.stage5.md`. Script: `check-stage5.mjs` in this folder (43 checks), run from the repository root:
`node zh-translation/output/article-asfar-lake-history/check-stage5.mjs --break`. Result: 43/43 pass. The `--break` run applies 11 breaks to in-memory copies (U+00A0, Arabic-Indic digit, swapped external link, internal link without slash, `seoDescription`, changed `pubDate`, dropped heading, merged paragraph, source line equal to the English, misparse, `（黄湖）`); 11/11 caught. Status values: PASS (nothing to fix) or FIXED.

No change to the article at stage 5: `stage5.md` is identical to `stage4.md`. One record in `termbase-additions.stage4.json` was aligned with the text (section 2).

## 1. Punctuation
| Check | Result |
|---|---|
| Only full-width marks next to Chinese characters (no half-width `, ; ? ! ( )` beside a Chinese character) | PASS |
| No ASCII double quote in the body; “ ” balanced (42/42 in the body); （ ） balanced (54/54); 《 》 balanced on every line | PASS |
| One space between Latin letters or digits and Chinese characters, everywhere | PASS |
| No U+00A0; LF line endings; no tab; no trailing whitespace; single final newline | PASS |
| Bold: 3 bullet leads, each `**…**` closed before its punctuation mark (`**前往湖边对车型有要求**。`) | PASS |
| Month ranges `5—6 月号`, `11—12 月号` with the Chinese dash (GB/T 15834 连接号) | PASS |

## 2. Termbase compliance
| Check | Result |
|---|---|
| `阿斯法湖` alone; no `黄` anywhere (lead ruling, exception recorded) | PASS |
| `《阿拉伯湾地名志》（Gulf Gazetteer）`; no `波斯湾`, no bare `海湾` (O-GULF) | PASS |
| `灌溉总局`, never `沙特灌溉总局` (lead ruling) | PASS |
| al-Bahrayn not explained: no `两海` / `两片水域`; `古老的巴林地区（此处指历史上的东部沿海地区）` then `巴林地区/巴林` | PASS |
| Epithet `“夏日的黛色，冬日的素白”` verbatim; `沙特《半岛报》（Al-Jazirah）`; `沙特通讯社（SPA）`; `《祖国报》（Al-Watan）`; `雅库特·哈马维` then `雅库特`; `艾兹哈里` | PASS |
| Every zh form of `termbase-additions.stage4.json` (46 entries) occurs in the article as recorded | FIXED (record `component 1563-012` read `编号 1563-012`; the text has `编号为 1563-012`; the record was aligned, the text unchanged) |
| No retired form: `艾斯迈仪`, `语言修订`, `关键生物多样性区域` | PASS |
| Never `奥斯曼` / `最大的天然` / `人工湖` / `天然湖` / `seoDescription` | PASS |

## 3. Numbers, dates, units
| Check | Result |
|---|---|
| Latin digits only (no Arabic-Indic or full-width digits) | PASS |
| `伊斯兰历 1379 年（公元 1960 年）` at the first body mention and in FAQ answer 2; `伊历` afterwards; death years Hijri only (370, 约 334, 584, 626); `伊历 4 世纪` | PASS |
| Units unconverted: 3 英里, 长宽各 3 英里, 6 英里, 6 英尺, 10 米, 1,450 公里; “two miles square” in Latin | PASS |
| Areas 2,170 / 10,780 公顷 only, as component and buffer-zone areas | PASS |
| Source list: `第 2 卷，……第 644、655 页`, `第 47 页`, `第 5 卷第 27 页`; no `vol.` / `p.` / `pp.` | PASS |

## 4. Grammar and script
| Check | Result |
|---|---|
| Simplified characters only (probe of common Traditional forms) | PASS |
| No doubled particles (的的 / 了了 / 在在 / 是是) | PASS |
| 您 for the reader (opening, tips); no 你 | PASS |
| Full read-through for grammar and leftover particles | PASS |

## 5. Structure integrity
| Check | Result |
|---|---|
| Frontmatter keys in the English order minus `seoDescription`; `key`, `slug`, `pubDate`, `heroImage` verbatim; `lang: zh`; `topic: "哈萨地标"`; 4 FAQ pairs | PASS |
| 44 external link targets identical to the English, in order | PASS |
| 5 internal links, all under `/zh/` with a trailing slash, same targets and order as the English (`/zh/attractions/asfar/` ×2, `/zh/unesco/`, `/zh/blog/tarafa-ibn-al-abd-and-al-ahsa/`, `/zh/blog/jabal-al-qarah-guide/`) | PASS |
| Block sequence identical to the English: 12 `##` headings, 29 paragraphs, 8 bullets, 22 numbered lines; bold markers equal | PASS |
| 22 source lines numbered 1 to 22; URLs identical line by line; none identical to its English counterpart (C22) | PASS |

## 6. Mandatory misparse sweep (`style_rules_additions.misparse_sweep`)
| Check | Result |
|---|---|
| No 上海 / 北京 / 中国 across word boundaries | PASS |
| No 环卫, 东北约, 时下, 日更 | PASS |

## 7. Fact fence (read against the English, Arabic as arbiter)
| Check | Result |
|---|---|
| No added fact, year, identification, tip or gloss beyond the source, the brief's al-Bahrayn gloss, the Arabic's BirdLife translation and first-mention Latin glosses | PASS |
| Every report under its narrator; hedges kept (我们找到的最早…, 我们翻阅过的文献并没有说…凭空造出来, 有可能，但我们没有找到…, 有时, 可能就是这座湖, 该报没有给出这一说法的出处, 我们不断言…) | PASS |
| No claim that the lake is natural or man-made; the three naming accounts presented without preference; reserve verbs as in the source | PASS |
