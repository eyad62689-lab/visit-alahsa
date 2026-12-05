# article-asfar-lake-history (zh) — rev6: source review round 6

Scope: the round-6 edits of the English source (`en-round-6.diff`, Arabic `round-6.diff` as tie-breaker) per `brief.rev6.md`. Started from the current `asfar-lake-history.final.md`, including the judge's edits K1–K4, which are kept. Backup before editing: `asfar-lake-history.final.pre-rev6.md`. 6 lines changed, line count unchanged.

## Decisions

- **A branch of the Sulaisil (change 1):** 苏莱西勒河一条支流的余水 in the body ending of the 1908 section, the first summary bullet and source line 3 (其一条支流的余水). In FAQ answer 1, “a branch of the Sulaisil torrent” is 苏莱西勒河这股急流的一条支流. 这股急流 is the word the 1908 section already uses for Lorimer's torrent. The name keeps its existing form 苏莱西勒河. In the summary bullet the source dropped “water”. The Chinese keeps 余水, which already means surplus water, and adds only the branch.
- **Yaqut's sentence (change 2):** 雅库特记下了两种说法，分歧在于两地之中哪一处是另一处的 qasaba：[“有人说，巴林是哈杰尔的 qasaba；也有人说，哈杰尔是巴林的 qasaba”](…)。qasaba 指中心城镇。
  - “it” is written as 巴林, the short form this paragraph already uses for the ancient region, never 巴林王国.
  - qasaba stays Latin, as the English prints it, with the explanation 中心城镇 from the binding termbase entry «principal town (qasaba)»: no 首都/首府/省会.
  - 有人说……也有人说…… leaves the two views unattributed, as the source does.
- **Source line 10 (change 3):** new description; order of the 23 sources unchanged.

## Termbase

No new entry: qasaba / 中心城镇 is already bound (entry «principal town (qasaba)»), and 支流 is a common noun. `termbase-additions.stage4.json` is not changed.

## Translation memory

`tm-additions.json` rewritten: `remove` holds the 6 old Chinese strings of the changed segments, each found verbatim in `tm.json`; `pairs` holds the 6 new pairs (summary bullet without its list marker, as memory stores it).

## Changed segments

| Segment | English (new) | Chinese (old) | Chinese (new) | Note |
|---|---|---|---|---|
| faq[0].a | The documents do not support a one-word answer. The name "Birkat al-Asfar" appears in Lorimer's book of 1908 as a place where the surplus of a branch of the Sulaisil torrent ends, and Al-Ansari's book of 1960 calls it "the famous lake". After the irrigation and drainage network began operating in 1971, the main drain D2 came to run towards it, and the World Heritage Committee's decision of 2018 counts "an agricultural drainage lake" among the components of the oasis; in the table of components that lake is Al-Asfar Lake. And the documents we opened do not say that the irrigation and drainage project created it from nothing. | 指苏莱西勒河余水最终流入的地方 | 指苏莱西勒河这股急流的一条支流的余水最终流入的地方 | Change 1: “a branch of the Sulaisil torrent”; torrent carried as 这股急流, the word the 1908 section uses for Lorimer's torrent; name form 苏莱西勒河 kept. |
| body[8] | So the name was known, and the place was where the surplus of a branch of the Sulaisil ended, more than sixty years before the irrigation and drainage project began operating in 1971. | 那个地方也正是苏莱西勒河余水的归宿 | 那个地方也正是苏莱西勒河一条支流的余水的归宿 | Change 1: surplus of a branch, not of the whole stream. |
| body[21] | Al-Azhari mentioned the lake "at the gate of Al-Ahsa" in order to explain the name of the ancient region of al-Bahrayn, the region of which [Hajar](/en/blog/tarafa-ibn-al-abd-and-al-ahsa/) was one of the towns. Yaqut relates two views on which of the two is the qasaba of the other: ["some say it is the qasaba of Hajar, and some say Hajar is the qasaba of al-Bahrayn"](https://shamela.ws/book/23735/342); a qasaba is a chief town. In Arabic "al-Bahrayn" is the dual of "bahr", sea: that is, two seas. So the name invites the question: which two seas? Al-Azhari opened his answer with the words "I myself say", so it is his own opinion. He says the name was put in the dual because there is a lake in the area of the villages of al-Bahrayn. Al-Qalqashandi (d. 821 AH/c. 1418 CE), in Subh al-A'sha, relates al-Azhari's view in words that name both: Hajar was called al-Bahrayn ["after a lake in it near Al-Ahsa and after the salt sea"](https://shamela.ws/book/9429/2264). Before al-Qalqashandi, and centuries after al-Azhari, Yaqut in his dictionary preferred [al-Azhari's view](https://shamela.ws/book/23735/342) over the others, and gave a separate entry entitled ["The Lake of Hajar"](https://shamela.ws/book/23735/347), in which he refers to him. | 就是这一地区的城镇之一。 | 就是这一地区的城镇之一。雅库特记下了两种说法，分歧在于两地之中哪一处是另一处的 qasaba：[“有人说，巴林是哈杰尔的 qasaba；也有人说，哈杰尔是巴林的 qasaba”](https://shamela.ws/book/23735/342)。qasaba 指中心城镇。 | Change 2: “it” written as 巴林 (the region, existing short form in this paragraph), never the state; qasaba kept Latin with the explanation 中心城镇 per the binding termbase entry «principal town (qasaba)» (no 首都/首府/省会); 有人说…也有人说… unattributed, as in the source. |
| bullet-summary[0] | - The oldest text we have found that names the place "Birkat al-Asfar" is Lorimer's book of 1908, which states that the surplus of a branch of the Sulaisil ends in it. | 书中说苏莱西勒河的余水最终流入那里 | 书中说苏莱西勒河一条支流的余水最终流入那里 | Change 1; the source dropped “water”: 余水 already means surplus water, so only the branch is added. |
| source[3] | The mention of "Birkat-al-Asfar", and the description of the Sulaisil and of the surplus of its branch ending in it. J. G. Lorimer, Gazetteer, vol. 2, Calcutta, 1908, pp. 644 and 655. [Internet Archive](https://archive.org/download/in.ernet.dli.2015.206964/2015.206964.Gazetteer-Of_djvu.txt) | 对苏莱西勒河的描述，以及该河余水最终流入那里 | 对苏莱西勒河的描述，以及其一条支流的余水最终流入那里 | Change 1: “the surplus of its branch”. |
| source[10] | Yaqut's definition of al-Bahrayn, the two views on the qasaba of al-Bahrayn and Hajar, and his preference for al-Azhari's view on its naming. Yaqut al-Hamawi (d. 626 AH), "معجم البلدان" (Mu'jam al-Buldan), vol. 1, p. 347. [Al-Maktaba Al-Shamela](https://shamela.ws/book/23735/342) | 10. 雅库特对巴林的界定，以及他在巴林得名问题上 | 10. 雅库特对巴林的界定，关于巴林与哈杰尔哪一处是另一处的 qasaba 的两种说法，以及他在巴林得名问题上 | Change 3: new description of line 10. |

## Self-check (automatic, on the updated `asfar-lake-history.final.md`)

| Check | Result |
|---|---|
| `##` headings | 12 |
| Numbered sources | 23, numbered 1–23 in order |
| External links | 48 in the Chinese, 48 in the English; same URLs in the same order (compared one by one) |
| Internal links | 5, all under `/zh/` |
| U+00A0 | 0 |
| Arabic-Indic digits | 0 |
| 湾 | 0 |
| 巴林王国 | 1 (the round-5 sentence only; the new Yaqut sentence names the region 巴林) |
| Old title / removed gloss of round 5 | 0 / 0 |
| JSON validity: termbase.json, termbase-additions.stage4.json, tm-additions.json | all parse |
| Lines changed against the backup | 6; line count unchanged |

## Judge's edits after the fifth blind reader (2026-12-03)

Four wording edits by the judge for stumbles the fifth blind reader (`blind-reader.round5.md`) traced to the translation. No fact, number, link or hedge moved.

| Id | Segment | Chinese (before) | Chinese (after) | Why |
|---|---|---|---|---|
| L1 | faq[0].a | ……见于洛里默 1908 年的书，指苏莱西勒河这股急流的一条支流的余水最终流入的地方； | ……见于洛里默 1908 年的书，书中说苏莱西勒河这股急流分出的一条支流，余水最终流入这里； | Blind note 2.6: five 的 in one attributive; the branch and its surplus now stand in their own clause. |
| L2 | body[8] | 苏莱西勒河一条支流的余水的归宿 | 苏莱西勒河一条支流余水的归宿 | Blind note 2.10: 的……的 chain. |
| L3 | body[21] | 雅库特早于盖勒盖尚迪，又晚于艾兹哈里几个世纪；他在自己的辞典中认为…… | 雅库特生活的年代比艾兹哈里晚几个世纪，又早于盖勒盖尚迪；他在自己的辞典中认为…… | Blind note 2.4: the reader took 几个世纪 to apply to both; the three men now in time order, and 'centuries' attaches to al-Azhari only, as in the English. |
| L4 | bullet[1] | 本站[阿斯法湖页面](/zh/attractions/asfar/)上是这样写的， | 这是本站[阿斯法湖页面](/zh/attractions/asfar/)上的说明， | Blind note 2.17: 是这样写的 stiff; the attribution to the page is kept. |

`tm-additions.json` updated: the pairs of faq[0].a, body[8] and body[21] carry the new Chinese; bullet[1] is not a rev6 segment, so its round-5 Chinese (verbatim in `tm.json`) is added to `remove` and the new pair to `pairs`. Now 7 removals and 7 pairs, every pair verbatim in `asfar-lake-history.final.md`, every removal verbatim in `tm.json`.

Re-check after L1-L4 (script, break-tested on a copy): 12 `##` headings; 23 sources 1-23; 48 external links identical to the English in target and order; 5 internal links under `/zh/`; U+00A0 0; 湾 without 阿拉伯 0; 巴林王国 1; 首都/首府/省会 0; qasaba explained as 中心城镇. Lines changed against the backup: 7 (6 + bullet[1]); line count unchanged.
