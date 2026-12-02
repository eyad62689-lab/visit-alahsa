# Loop 1 changes: asfar-lake-history (zh) — judge edits

Input `asfar-lake-history.stage5.md`, output `asfar-lake-history.loop1.md` (one correction loop, counted against `max_correction_loops` = 3). Each edit replaced exactly one anchor (anchor count asserted = 1 before replacement). No fact, number, date, hedge, attribution, link target or block was added, dropped or moved. `check-stage5.mjs` on loop1: 43/43 pass, break test 11/11 caught.

| # | Where | Stage 5 | Loop 1 | Why |
|---|---|---|---|---|
| E1 | World Heritage list, para 1 | 此外还有它所称的“一座农业排水湖” | 此外还有决定中所说的“一座农业排水湖” | 它所称的 reads as translationese and 它 has no clear antecedent (blind note 16). The source's "what it calls" = the decision. |
| E2 | Al-Ansari section, para 1 | ……（Tuhfat …），即该书伊斯兰历 1379 年（公元 1960 年）的第一版。 | ……（Tuhfat …）第一版，该版出版于伊斯兰历 1379 年（公元 1960 年）。 | 即 attached the edition awkwardly to a long title (blind note 19). Calendar rule kept (first body mention 伊斯兰历 … （公元 …）). |
| E3 | Heading 5 | 工程之前的阿斯法萨布哈：1965 年与 1984 年的描述 | 工程之前阿斯法的萨布哈：1965 年与 1984 年的描述 | The compound 阿斯法萨布哈 was read as an unknown place name (blind note 6). The English "the sabkha of al-Asfar" and the Arabic سبخة الأصفر make sabkha a common noun; 的 now marks it. The definition still follows the source order. |
| E4 | Al-Jabr paragraph | 阿斯法萨布哈是绿洲的主要萨布哈之一 | 阿斯法的萨布哈是绿洲的主要萨布哈之一 | Same as E3. |
| E5 | Source line 6 | ……之前的阿斯法萨布哈及其中的湖 | ……之前阿斯法的萨布哈及其中的湖 | Same as E3; line still differs from its English counterpart (C22). |
| E6 | Did the project create the lake? para 1 | 特雷西 1965 年那段新闻性描述 | 上文引过的、特雷西 1965 年那段出自记者笔下的描述 | 新闻性描述 is stiff (blind note 5, wording part). "journalistic" kept as the description's nature. |
| E7 | Same section, para 3 | [一套混凝土渠道绵延 1,450 公里的灌溉网](…)与排水网一同投入运行 | [灌溉网投入运行，其混凝土渠道绵延 1,450 公里](…)，排水网也同时启用 | The long attributive left it unclear whether 1,450 km belonged to the irrigation network or to both (blind note 9). The source assigns it to the irrigation network's canals. Link target unchanged. |
| E8 | al-Azhari's lake, para 2 | 在当代人中，《祖国报》……援引 | 到了当代，《祖国报》……援引 | Subject mismatch: 当代人中 followed by a newspaper (blind note 7, wording part). |
| E9 | Birds and reserve, para 1 | 灌溉总局[已开始致函…] | 灌溉总局[已着手致函…] | 开始致函 unnatural (blind note 24); 着手 keeps the brief's bound verb "had begun writing" (بدأت مخاطبة); not reduced to 已致函, which would state the writing as done. |
| E10 | Same section, para 3 | 它的页面没有提到阿斯法湖的名字 | 国际鸟盟关于这处地点的页面没有提到阿斯法湖的名字 | 它 could point to BirdLife or to the 1994 assessment (blind note 25). |
| E11 | Before You Visit, bullet 2 | 本站的阿斯法湖页面认为，这是湖最美的时候，湖面会染上色彩 | 本站的阿斯法湖页面把日落算作湖最美的时刻，那时湖面会染上色彩 | 页面认为 personifies the page (blind note 26); "counts it as" rendered directly. |
| E12 | Closing sentence | 一个比工程更古老的名字，一湖后来由工程注入的水，还有几个问题，仍在等待一份文献来回答。 | 一个比工程更古老的名字，工程后来才注入湖中的水，还有几个仍在等待一份文献来解答的问题。 | Misparse on first reading (一湖后来／由工程…, blind note 13). Same three elements as the source (a name, water the project came to pour into it, questions waiting for a document); the source's rhetorical close is kept. |

## Record aligned in the batch folder
`termbase-additions.stage4.json`, entry `sabkha / the sabkha of al-Asfar`: zh `萨布哈（sabkha） · 阿斯法萨布哈` → `萨布哈（sabkha） · 阿斯法的萨布哈`, with the reason in its note (the `[verified]` tag concerns 萨布哈 only).
