# Loop 2 changes: asfar-lake-history (zh) — edits after the post-judgement blind reader

Input `asfar-lake-history.loop1.md`, output `asfar-lake-history.loop2.md`; `asfar-lake-history.final.md` is now a byte copy of loop2.md. Second correction loop, counted against `max_correction_loops` = 3. Trigger: `blind-reader.round2.md` (second blind reader, read the loop-1 final; readability 74). Each edit replaced exactly one anchor (count asserted = 1). No fact, number, date, hedge, attribution, link target or block was added, dropped or moved. `check-stage5.mjs` on final.md: 43/43 pass, break test 11/11; structure script on final.md: 17/17 pass, break test 6/6.

| # | Where | Loop 1 | Loop 2 | Why (reader note) |
|---|---|---|---|---|
| F1 | description | 最早写出湖名的文字 … 至今未能证实之处 | 最早提到湖名的文字 … 至今未能证实的地方 | 写出……之名 is translationese (notes 1, 2); 之处 closed the list awkwardly (note 1). |
| F2 | FAQ 2 q | 最早写出阿斯法湖之名的是哪一份文字？ | 最早提到阿斯法湖之名的是哪一份文字？ | Note 2; the English is 'mentions … by name'. |
| F3 | FAQ 2 a | 我们找到的最早写出这个名字的文字 | 我们找到的最早提到这个名字的文字 | Note 2. |
| F4 | FAQ 3 a | 卒于伊斯兰历 370 年 | 卒于伊历 370 年 | Calendar rule (style_rules_additions.calendar): 伊斯兰历 at the first mention only; FAQ 2 already carries it (note 20). |
| F5 | Heading 2 | 最早写出阿斯法湖之名的文字：1908 年 | 最早提到阿斯法湖之名的文字：1908 年 | Note 2. |
| F6 | 1908 section, para 1 | 最早写出阿斯法湖之名的文字是英文的 | 最早提到阿斯法湖之名的文字是英文的 | Note 2. |
| F7 | Al-Ansari section, para 1 | 我们找到的最早以阿拉伯文印行的阿斯法湖之名，见于…… | 我们找到的最早提到阿斯法湖之名的阿拉伯文印刷品，是……第一版 | A name is not 印行 (note 2); the English 'the oldest printed Arabic mention' now attaches 'printed' to the work. |
| F8 | Did the project create the lake? para 1 | 我们找到的唯一一次湖水测量，就是上文引过的、特雷西 1965 年那段…… | 我们找到的湖水测量只有一次：特雷西 1965 年那段出自记者笔下的描述，上文已经引过，…… | Long attributive read twice (note 8, wording part). The apparent contradiction with the 1960 estimate is the source's and stays (owner). |
| F9 | Reserve, para 1 | [已着手致函…]，以期…… | [已开始与沙特环境水务与农业部函商]，希望…… | 着手致函 collocates badly (note 13); 函商 is an exchange of letters, so 开始 keeps the bound 'had begun writing'; 以期 -> 希望. |
| F10 | Reserve, para 2 | 报道了[一项开发这座湖的研究](…)，由……中心承担 | 报道了由……中心承担的[一项开发这座湖的研究](…) | Trailing agent clause is translationese (note 14). 开发 = the source's 'develop' and stays. |
| F11 | BirdLife paragraph | 所以我们不断言这处地点包括阿斯法湖 | 所以我们并不就此断定这处地点包括阿斯法湖 | Misparse 不断／言 (note 12). The hedge 'we do not assert' is kept; 不能断定 rejected because it would turn a choice into an inability. |
| F12 | Before You Visit, bullet 2 | 本站的阿斯法湖页面把日落算作湖最美的时刻 | 按本站阿斯法湖页面的介绍，日落是湖最美的时刻 | 算作 reads like scoring (note 16); the page stays the narrator. |
| F13 | Closing sentence | 工程后来才注入湖中的水 | 一股后来由工程注入湖中的水 | Still read as subject-predicate first (note 17); the classifier 一股 opens a noun phrase. Three elements as in the source. |
| F14 | Source line 15 | （2018 年 8 月 24 日那一期） | （2018 年 8 月 24 日刊） | 那一期 colloquial (note 19); line still differs from the English (C22). |
| F15 | Source line 16 | （2019 年 8 月 16 日那一期） | （2019 年 8 月 16 日刊） | Same. |
