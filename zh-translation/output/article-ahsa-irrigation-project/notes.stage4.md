# Stage 4 notes: ahsa-irrigation-project (zh) — benchmarker and web verification

Run on 2026-12-02. Outputs: `ahsa-irrigation-project.stage4.md`, `termbase-additions.stage4.json` (24 entries, the 24 of stage 1 revised), `stage4-changes.md`.

## What was opened
- zh.wikipedia through its API (full-text phrase search and article extracts): 伊斯兰历, 杜纳亩, 哈拉卜贾, 国际灌溉排水委员会, 东风堰, 木兰陂, 天宝陂, 瓦尔达高架桥, 乌姆·库拉大学, 沙特阿拉伯—乌克兰关系, 中国驻沙特阿拉伯大使列表; phrase searches for 闪瓦鲁月, 杜纳姆, 乌姆古拉, 乌姆·库拉, 世界灌溉工程遗产(名录), 国际灌溉排水委员会, 霍尔兹曼(公司), 沙特外交大臣.
- Saudipedia zh: https://saudipedia.com/ch/沙特灌溉组织 (opened and read). The URL came from a neutral search without any Chinese name in the query (ZH-W7).

## Not reachable
- saudipedia.com/article/10000 and /ch/article/10000: HTTP 404 to the fetcher.
- zh.wikipedia rate-limited some queries (HTTP 429); each was repeated after a pause, none is counted without a result.
- No Chinese attestation found for: the newspaper title 乌姆·库拉报 (component only), the ministry's historical name, the ceremony persons, Wakuti, Hans W. Bahr, Ain Al-Haql, the invocation 愿真主使他安息. They stay `[house-derived]`.

## Result
- `[verified]` 7: 哈萨灌溉和排水局, 灌溉组织, 菲利普·霍尔兹曼公司, 国际灌溉排水委员会, 世界灌溉工程遗产, 杜纳姆, 闪瓦鲁月. `[house-derived]` 17 (大臣 itself attested, the ministry name not).
- Forms changed: 管理局 → 哈萨灌溉和排水局 / 该局; 灌溉总署 → 灌溉组织; 乌姆古拉 → 乌姆·库拉.
- Fact fence removed 3 additions: 全 (all-Saudi staff), 逐一 (one by one), and the means "用水渠和排水渠" in the description.

## Decisions on the coordinator's list
1. Irrigation Organization: `灌溉组织` (Saudipedia zh core; 灌溉总公司 and 灌溉总署 unattested).
2. Umm al-Qura: `乌姆·库拉` (attested), not 乌姆古拉.
3. 杜纳姆: verified. 4. 闪瓦鲁月: verified; the date form matches zh.wikipedia's own pattern. 5. ICID / WHIS: verified names.
6. 菲利普·霍尔兹曼: verified exactly, with the same Latin gloss.
7. WHIS "won the award": source claim kept with the verified name (`荣获……世界灌溉工程遗产奖`).
8. 大臣: verified usage for Saudi ministers.
9. 艾因 tail at Al-Jawhariyah: kept, termbase-required at the first 艾因 name of the page (precedent in trails.zh.json).
10. 已全是沙特人: 全 removed.
11. 下午 vs 傍晚: 下午 kept.

## Checks
The stage-5 checker (below, in notes.stage5.md) passes on stage4.md.
