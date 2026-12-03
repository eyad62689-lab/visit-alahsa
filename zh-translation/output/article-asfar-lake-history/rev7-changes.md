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
