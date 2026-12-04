# article-asfar-lake-history (zh) — rev7: source review round 7

Scope: the three round-7 edits of the English source (`en-round-7.diff`, Arabic `round-7.diff` as tie-breaker) per `brief.rev7.md`. Started from the current `asfar-lake-history.final.md` (round 6 with the judge's edits L1–L4). Backup before editing: `asfar-lake-history.final.pre-rev7.md`. 3 lines changed, line count unchanged (136). Nothing else touched.

## Decisions

- **The two descriptions (change 2 of the brief):** 两份描述都提到 → 特雷西和贾卜尔的描述都提到. Both names in the forms this text already uses (特雷西, 贾卜尔). The rest of the sentence and the next sentence are unchanged.
- **The qasaba view (change 1):** the two-view sentence is replaced by one relayed view: 雅库特转述了一种说法：[“哈杰尔是巴林的 qasaba”](…)。 一种说法 keeps the view unattributed (a view Yaqut relates, not his own claim and not stated as fact), as the Arabic «وينقل ياقوت قولاً بأن…» does. qasaba stays Latin with the existing explanation qasaba 指中心城镇 (termbase entry «principal town (qasaba)»); 巴林 is the region's short form already used in this paragraph. Same link.
- **Source line 10 (change 3):** 关于巴林与哈杰尔哪一处是另一处的 qasaba 的两种说法 → “哈杰尔是巴林的 qasaba”这一说法. Order of the 23 sources unchanged.

## Termbase

No new entry. `termbase-additions.stage4.json` is not changed.

## Translation memory

`tm-additions.json` rewritten: `remove` holds the 3 old Chinese strings (body[14], body[21], source[10]), each verbatim in `tm.json`; `pairs` holds the 3 new pairs, each Chinese verbatim in `asfar-lake-history.final.md` and each English verbatim in the English source (source line without its list number, as memory stores it).

## Changed segments

| Segment | English (new) | Chinese (old) | Chinese (new) | Note |
|---|---|---|---|---|
| body[14] | Tracy's and Al-Jabr's descriptions both mention a sabkha at the edge of the oasis where the water ends, and a lake within it. … | 两份描述都提到： | 特雷西和贾卜尔的描述都提到： | Authors named in their existing forms; rest of the paragraph unchanged. |
| body[21] | … Yaqut relates a view that ["Hajar is the qasaba of al-Bahrayn"](https://shamela.ws/book/23735/342); a qasaba is a chief town. … | 雅库特记下了两种说法，分歧在于两地之中哪一处是另一处的 qasaba：[“有人说，巴林是哈杰尔的 qasaba；也有人说，哈杰尔是巴林的 qasaba”](https://shamela.ws/book/23735/342)。 | 雅库特转述了一种说法：[“哈杰尔是巴林的 qasaba”](https://shamela.ws/book/23735/342)。 | One relayed, unattributed view; qasaba 指中心城镇 kept as is; same link. |
| source[10] | Yaqut's definition of al-Bahrayn, the view that Hajar is the qasaba of al-Bahrayn, and his preference for al-Azhari's view on its naming. … | 关于巴林与哈杰尔哪一处是另一处的 qasaba 的两种说法， | “哈杰尔是巴林的 qasaba”这一说法， | New description of line 10. |

## Self-check (automatic, on the updated `asfar-lake-history.final.md`)

| Check | Result |
|---|---|
| `##` headings | 12 |
| Numbered sources | 23, numbered 1–23 in order |
| External links | 48 in the Chinese, 48 in the English; same URLs in the same order (compared one by one) |
| Internal links | 5, all under `/zh/` |
| U+00A0 | 0 |
| Arabic-Indic digits | 0 |
| 湾 without 阿拉伯 | 0 |
| 首都/首府/省会 | 0; qasaba explained as 中心城镇 |
| Old wording (两份描述, the two-view qasaba sentence, 有人说) | 0 |
| 巴林王国 | 1 (the round-5 sentence, unchanged) |
| JSON validity: termbase.json, termbase-additions.stage4.json, tm-additions.json | all parse |
| tm-additions: removals verbatim in `tm.json`, pairs verbatim in the final file and the English source | yes / yes / yes |
| Lines changed against the backup | 3; line count unchanged |

The check script was break-tested on in-memory copies (an inserted U+00A0, a changed link, an Arabic-Indic digit, the old 两份描述, a bare 湾): each one is caught.

## Judge's review (2026-12-04)

The three segments read against the new English with the Arabic as arbiter: 特雷西和贾卜尔的描述都提到 names the two authors in their existing forms; 雅库特转述了一种说法 carries «وينقل ياقوت قولاً» as one relayed, unattributed view, neither Yaqut's own claim nor a statement of fact; the description of source line 10 matches the English. The sixth blind reader (`blind-reader.round6.md`, 8/10 for understanding and 8/10 for naturalness) raised 13 notes. None is caused by the translation, so the judge made no edit and `tm-additions.json` is unchanged (3 removals, 3 pairs, all verified). Al-Qalqashandi's “哈杰尔之所以被称为巴林” stays in the source's words. Re-check by script, break-tested on a copy: 12 `##` headings, 23 sources 1-23, 48 external links identical to the English in target and order, 5 internal links under `/zh/`, no U+00A0, no Arabic-Indic digits, no 湾 without 阿拉伯, old wording 0.

## Term alignment: Aramco World (2026-12-04)

Not a source change. The termbase now holds one entry for the magazine, «Aramco World (magazine)» = 《Aramco World》杂志 at first mention, then 《Aramco World》 / 该杂志 (entry from the published article `ahsa-irrigation-project`). This batch's duplicate form 《阿美世界》（Aramco World） is withdrawn, and its four occurrences are aligned to the binding entry. Backup before editing: `asfar-lake-history.final.pre-term.md`. 4 lines changed, line count unchanged (136). No FAQ answer names the magazine.

| Segment | Chinese (old) | Chinese (new) | Note |
|---|---|---|---|
| body[11] | 在《阿美世界》（Aramco World）杂志 1965 年 5—6 月号上 | 在《Aramco World》杂志 1965 年 5—6 月号上 | First body mention: 《Aramco World》杂志; the gloss is dropped because the name is now Latin. |
| body[16] | 这一说法见于《阿美世界》1970 年 11—12 月号 | 这一说法见于《Aramco World》1970 年 11—12 月号 | Later mention: 《Aramco World》. |
| source[5] | [《阿美世界》](…/196503/the.restless.sands.htm) | [《Aramco World》](…/196503/the.restless.sands.htm) | Link text uses the magazine name in the form of the published article's source list (《Aramco World》). URL unchanged. |
| source[7] | [《阿美世界》](…/197006/the.twice-used.water.htm) | [《Aramco World》](…/197006/the.twice-used.water.htm) | Same. URL unchanged. |

- `termbase-additions.stage4.json`: the «Aramco World (magazine)» entry is removed, so publishing does not bring back the withdrawn form. It now has 53 additions, and the file parses.
- `tm-additions.json` rewritten: `remove` holds the 4 old Chinese strings, each verbatim in the current `tm.json`. `pairs` holds the 4 new pairs, each Chinese verbatim in the final file and each English verbatim in the English source. The three rev7 pairs are already in `tm.json`, so they are not repeated.
- Self-check by script, break-tested on in-memory copies (U+00A0, changed link, Arabic-Indic digit, 阿美世界 restored, bare 湾 are each caught): 12 `##` headings; 23 sources 1-23; 48 external links identical to the English in target and order; 5 internal links under `/zh/`; U+00A0 0; Arabic-Indic digits 0; 湾 without 阿拉伯 0; 阿美世界 0; 首都/首府/省会 0.

### Judge's ruling on the term alignment (2026-12-04)

The four occurrences follow the binding entry «Aramco World (magazine)»: 《Aramco World》杂志 at the first body mention, then 《Aramco World》, with the link texts in source lines 5 and 7 as in the published `ahsa-irrigation-project` source list. The withdrawn form 阿美世界 is gone. The entry also keeps magazine article titles in English inside “”, as the published article does (“The Twice-Used Water”, “Farming in the Sand”), so the judge aligned the two article titles in source lines 5 and 7:

| Segment | Chinese (before) | Chinese (after) |
|---|---|---|
| source[5] | William Tracy，《The Restless Sands》，1965 年 5—6 月号。 | William Tracy，“The Restless Sands”，1965 年 5—6 月号。 |
| source[7] | Tor Eigeland，《The Twice-Used Water》，1970 年 11—12 月号。 | Tor Eigeland，“The Twice-Used Water”，1970 年 11—12 月号。 |

Only the title marks change. The order and number of links stay as they were, with 48 external links identical to the English in target and order. Al-Jabr's thesis in source line 6 is a standalone work, not a magazine article, so it keeps 《》. In `tm-additions.json`, the source[5] and source[7] pairs carry the new Chinese; the 4 removals are unchanged and verbatim in `tm.json`, and all 4 pairs are verbatim in the final file. Re-check: 12 `##` headings, 阿美世界 0, 《Aramco World》 4, old 《》 titles 0, U+00A0 0. 4 lines differ from `asfar-lake-history.final.pre-term.md`.
