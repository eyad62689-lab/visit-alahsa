# Stage 4 notes: asfar-lake-history (zh) — benchmarker and web verification

Run on 2026-12-02. Outputs: `asfar-lake-history.stage4.md`, `termbase-additions.stage4.json` (46 entries: the 45 of stage 1, plus one exception record for the lake name), `stage4-changes.md`.

## What could and could not be opened

Opened and read:
- en.wikipedia API, two requests: Chinese interlanguage links for 26 titles (Kolkata, Durham University, Sabkha, Buffer zone, BirdLife International, Abbasid dynasty, Abbasid Caliphate, Yaqut al-Hamawi, the Lorimer and Gazetteer articles, Hamdani, al-Asma'i, Abu Mansur al-Azhari, Aramco World, Key Biodiversity Area, and others).
- zh.wikipedia API full-text search (simplified variant), Latin-only queries: `Lorimer Gazetteer`, `Asma'i`, `Asmai`, `Hamdani`, `Aramco World`, `Tahdhib al-Lugha`, `Azhari`, `sabkha`, `Sifat Jazirat al-Arab`, `Key Biodiversity Area`, `BirdLife International`.
- zh.wikipedia pages (zh-cn): 阿卜杜勒-马利克 (艾斯玛仪), 阿拉伯人之舌 (《纯洁语言词典》, 艾布·曼苏尔·艾资哈里), 薩布哈 (萨布哈).
- chinanews: https://www.chinanews.com.cn/cul/2022/11-28/9903611.shtml (遗产区 / 缓冲区).
- chinadaily.com.cn and chinanews, same People's Daily overseas edition report: https://cn.chinadaily.com.cn/a/202205/16/WS6282fadda3101c3ee7ad59ad.html , https://www.chinanews.com.cn/gn/2022/05-16/9755403.shtml (关键生物多样性区).

Not reachable or negative, stated plainly:
- UNESCO zh (`whc.unesco.org/zh/list/1563/`): HTTP 403, one request, not retried.
- VisitSaudi zh: no page for any new name of this article (the lake name itself is already verified there in the termbase).
- zh.wikipedia API: "too busy" twice and one rate-limit response; the affected queries were re-sent once after a pause and answered, nothing further.
- Two web searches (Key Biodiversity Areas; Hamdani's book) returned summaries; the summaries were not taken as evidence, only the pages opened afterwards.

Search-result summaries were never taken as evidence for a form that the query itself carried (ZH-W7). Nothing is tagged `[verified]` on recollection.

## Result

- `[verified]`: 10 entries — 加尔各答, 杜伦大学, 萨布哈, 缓冲区, 《纯洁语言词典》, 艾斯玛仪, 哈姆达尼 (surname form), 阿拔斯王朝, 国际鸟盟, 关键生物多样性区.
- `[house-derived]`: 36 entries, among them 洛里默, 《阿拉伯湾地名志》, 《阿美世界》, 《求益者的珍礼》, 《阿拉伯半岛志》, 灌溉总局, and the table transliterations; the transliterated personal and place names carry a Latin gloss at first mention.
- Forms changed: 艾斯迈仪 → 艾斯玛仪; 《语言修订》 → 《纯洁语言词典》; 关键生物多样性区域 → 关键生物多样性区. Lead ruling recorded: 沙特灌溉总局 → 灌溉总局 (in the text since stage 2). Exception record added for 阿斯法湖 without （黄湖）.
- Benchmark rewrites: 3 (two «按年代» claims of chronological order the article does not make, one translated-sounding sentence). Details in `stage4-changes.md`.

## Decisions on the open doubts of stages 1–3

- **洛里默.** Lorimer has no Chinese page; zh.wikipedia cites the Gazetteer only in Latin. Kept with its gloss.
- **萨布哈, 缓冲区, 杜伦大学, 加尔各答, 阿拔斯王朝, 国际鸟盟.** Attested; kept.
- **关键生物多样性区域.** Changed to the press form 关键生物多样性区 (zh.wikipedia writes 生物多样性关键区; the press form is preferred).
- **哈姆达尼.** Surname form attested for other bearers; kept.
- **艾斯迈仪.** Changed to the attested 艾斯玛仪.
- **《阿拉伯半岛志》, 《求益者的珍礼》, 《阿美世界》.** No Chinese form found; kept as house renderings.
- **《语言修订》.** Changed to the attested 《纯洁语言词典》.
- **贾卜尔, 阿斯法水塘, 蒸发湖.** Stage-1 reasoning stands; kept.
- **双数形式 / 两海.** Not explained (lead ruling); left for the blind reader and the judge.
- **颈状通道, 老一辈人.** Stage-3 wordings kept for the blind reader.

## Fact fence

Nothing added, nothing dropped at this stage, and no earlier addition was found to delete. Checked in particular: no 天然湖 / 人工湖; 人工河道 attributed to the BirdLife page only; the three reserve verbs as in the source (已开始致函 · 已划拨……土地，用于设立自然保护区 · 在一篇报道的标题中称它为); the three naming accounts side by side without preference; the al-Azhari identification attributed to 安萨里 and 詹比 with «有可能，但我们没有找到能证明它的古代文字»; 2,170 / 10,780 公顷 as the component and buffer-zone areas only; no Ottoman or political reference.
