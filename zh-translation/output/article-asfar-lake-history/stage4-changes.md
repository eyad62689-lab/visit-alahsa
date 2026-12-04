# Stage 4 changes: asfar-lake-history (zh) — benchmarker + web verification

Input `asfar-lake-history.stage3.md`, output `asfar-lake-history.stage4.md`. 6 replacements on 8 lines. No fact, number, link target, heading, attribution, hedge or gloss position touched except where listed. Frontmatter keys unchanged (the `description` value is edited, change 1).

## A. Name forms switched to an attested form

| # | Before | After | Where | Reason and source |
|---|---|---|---|---|
| 1 | `艾斯迈仪（al-Asma'i）` | `艾斯玛仪（al-Asma'i）` | body, al-Bahrayn section (1); source line 14 (1) | zh.wikipedia 阿卜杜勒-马利克 (opened): «穆斯林史家艾斯玛仪（英语：al-Asma'i）». Found by the Latin-only query `Asma'i` (ZH-W7). 艾斯迈仪 has no attestation. |
| 2 | `《语言修订》` | `《纯洁语言词典》` | FAQ answer 3 (1); body, al-Azhari section, with its gloss `（Tahdhib al-Lugha）` (1) | zh.wikipedia 阿拉伯人之舌 (opened): «艾布·曼苏尔·艾资哈里……的《纯洁语言词典（阿拉伯语：تهذيب_اللغة）》（Tahdhīb al-Lugha）». Source line 9 keeps the Arabic title (brief), unchanged. |
| 3 | `国际鸟盟，关键生物多样性区域` | `国际鸟盟，关键生物多样性区` | source line 22, link text (1) | People's Daily overseas edition report, opened on chinadaily.com.cn and chinanews (2022-05-16): «“关键生物多样性区”识别评价标准体系……关键生物多样性区是指……». Link target unchanged. |

## B. Fidelity and register (benchmark pass)

| # | Before | After | Reason |
|---|---|---|---|
| 4 | description: `本文按年代梳理文献的说法：` | `本文梳理文献的说法及其年代：` | English «What the documents say, with their dates»: the article gives each document its date but is not ordered by date (1908, 1960, 1965/1984, then the 4th century AH). `按年代` claimed an order the article does not follow. |
| 5 | `下面我们按年代梳理文献的说法，每一条都注明出自谁之手` | `下面我们把文献的说法连同年代一一列出，每一条都注明出自谁之手` | Same reason (English «with their dates, each under its author's name»). |
| 6 | `而在工程之前，我们找到的对湖水的唯一测量，就是特雷西 1965 年那段新闻性的描述，上文已经引过，还带着它的限定词“有时”。` | `而在工程之前，我们找到的唯一一次湖水测量，就是上文引过的特雷西 1965 年那段新闻性描述，其中还带着限定词“有时”。` | `对湖水的唯一测量` and the two trailing clauses read as a translated English sentence. Same content: the only measurement found, Tracy, 1965, journalistic, given above, with the qualifier 有时. |

The rest was read against the register of Chinese heritage and history writing (People's Daily overseas edition, chinanews heritage reporting, zh.wikipedia history articles; UNESCO zh could not be opened) and left as stages 2 and 3 had it: every report under its narrator, every hedge with its 我们, no four-character ornament, no marketing lift.

## C. Lead rulings applied (already in the text since stage 2; recorded here)

- `阿斯法湖` alone, no `（黄湖）`: exception recorded as its own entry in `termbase-additions.stage4.json`; the termbase entry itself is not changed.
- `灌溉总局` without `沙特`: entry `General Irrigation Organization` updated in `termbase-additions.stage4.json`.
- The meaning of «al-Bahrayn» is not explained (no 两海): `语法中的双数形式` only.
- Lorimer's book: `《阿拉伯湾地名志》（Gulf Gazetteer）` under O-GULF; no `波斯湾`, no bare `海湾`.

## D. Kept after checking (no change)

Verified and kept: `加尔各答` · `杜伦大学` · `萨布哈` · `缓冲区` · `阿拔斯王朝` · `国际鸟盟` · `哈姆达尼` (surname form) · existing bound entries (`世界遗产委员会`, `《世界遗产名录》`, `麦纳麦`, `互联网档案馆`, `沙特通讯社（SPA）`, `雅库特`, `艾兹哈里`, `沙米拉文库`, `《祖国报》`, `《半岛报》`, `沙特环境水务与农业部`, `沙特国家植被发展与荒漠化防治中心`).

House forms kept, no Chinese attestation found (reasons in `termbase-additions.stage4.json`): `洛里默` · `《阿拉伯湾地名志》` · `《阿美世界》` · `《求益者的珍礼》` · `《阿拉伯半岛志》` · `灌溉总局` · all table transliterations (苏莱西勒河, 安萨里, 特雷西, 贾卜尔, 詹比, 哈齐米, 穆哈利姆, 艾因朱赖卜河, 古德巴泉, 阿斯法·萨阿拉比, 乌尤恩湖, 哈杰尔湖).

## E. Fact fence

Read against the English line by line, the Arabic as arbiter. No sentence carries a fact absent from the source, so nothing was deleted. The only additions to the English wording are those the brief orders or the Arabic carries: `（此处指历史上的东部沿海地区）` (brief: al-Bahrayn must not read as the modern state; tarafa precedent), `（意为“哈萨潟湖群”）` (the Arabic translates the BirdLife name), and first-mention Latin glosses taken from the English.

## F. Items for the judge

1. **艾兹哈里 vs 艾资哈里.** The page that attests 《纯洁语言词典》 writes the author 艾布·曼苏尔·艾资哈里. The binding termbase entry 艾兹哈里 governs and was kept, so the article pairs an attested book title with a house name form. `阿布·曼苏尔` also kept (against 艾布 on the same page) to keep one name form in the article.
2. **雅库特** is bound by an owner naming decision; zh.wikipedia's interlanguage title is 雅古特·哈迈维. Kept, no action.
3. **《纯洁语言词典》** rests on one zh.wikipedia attestation. Fallback: `《语言修订》` (the stage-3 house form), two places.
4. **《阿美世界》** is house-derived; the magazine has no Chinese name in any opened source. Fallback: Latin `Aramco World` alone.
5. **The closing sentence** `一湖后来由工程注入的水` is literary; left for the blind reader.

## G. Items for the owner

None new. Carried: the termbase entry `阿斯法湖（黄湖）` stays as it is; this article alone omits `（黄湖）` by the lead ruling.
