# Stage 1 notes: ahsa-irrigation-project (zh)

## Decisions taken
- Register: sober historical prose; every report keeps its narrator (据《半岛报》报道 / 据《Aramco World》记载 / 据沙特百科介绍 / 有消息宣布). No CE year, nationality, identification or visit tip added.
- Frontmatter: `key` `slug` `pubDate` `heroImage` copied byte for byte; `lang: zh`; `topic: "哈萨地标"`; no `seoTitle` / `seoDescription`. Tags: 灌溉与排水工程 · 哈萨历史 · 灌溉总署 · 阿斯法湖 · 哈萨泉眼.
- King Faisal: full form 费萨尔·本·阿卜杜勒阿齐兹·阿勒沙特国王陛下（愿真主使他安息） in body paragraph 1 and FAQ 2; then 费萨尔国王 / 国王.
- Calendar (style_rules_additions.calendar): first body Hijri mention 伊斯兰历 1386 年 9 月 10 日（公元 1966 年 12 月）; then 伊历 1387 年初 (no CE, as in the source) and 伊历 1392 年（公元 1972 年）. FAQ 2 and FAQ 3 stand alone, so both use 伊斯兰历. Shawwal date: 伊斯兰历 1391 年闪瓦鲁月 13 日（公元 1971 年 12 月 1 日）. Plain Gregorian years carry no 公元.
- Numbers: house rule «无千位分隔符» (termbase style ruling) → 80000 / 8000 / 200000 / 16000 / 4000 / 2200 / 17000 / 6000; digit-CJK spacing as in the published blog. 208/182 million → 2.08 亿 / 1.82 亿. Currency 沙特里亚尔（SAR） at first mention, then 里亚尔. Word numbers of the source stay words (五年, 两首诗, 三家电台, 一周).
- Bodies kept apart: 沙特农业与水利部 (1966–71) ≠ 沙特环境水务与农业部 (2019); 哈萨灌溉与排水管理局 → 管理局 ≠ 灌溉总署 → 总署; 沙特旅游局; 哈萨市政局; 哈萨县.
- Latin glosses at first prose mention only: 《半岛报》（Al-Jazirah）, 杜纳姆（dunam）, 菲利普·霍尔兹曼公司（Philipp Holzmann）, 汉斯·W. 巴尔（Hans W. Bahr）, “灌溉总署”（Irrigation Organization）, 沙特百科（Saudipedia）, and the four ceremony persons. None in FAQ, tags or source list. Umm Al-Qura, Al-Eqtisadiah, Al-Yaum, Al-Madina, Al-Watan occur only as link text → no gloss (termbase rule: the URL is the handle).
- Al-Jawhariyah: the termbase already has 艾因焦哈里亚泉 (Ain Al-Jawhariya); reused in all three places, with the 艾因 meaning tail at the first body mention (艾因奈杰姆泉 precedent).
- Quotations rendered from the Arabic: “简直是在田里游泳” · “用过两次的水” · “王国最大的农业开发项目” · the King's two sayings in a sober religious register (至高者 / 赞美清高的真主 / 赞他超绝万物).
- Headings: TM pair «The Bottom Line» = 归根结底 (verbatim); «Sources» = 参考来源 and the lead-in 按在文中出现的先后排列。 (hasawi-lomi-history-zh precedent).
- Source list: Al-Jazirah and Saudipedia article titles translated inside “”; the two Aramco World titles stay English inside “”; dates in Chinese form (1971 年 12 月 3 日 …), day and month checked against the English one by one.
- Internal links: /zh/attractions/asfar/ (阿斯法湖), /zh/trails/al-asfar-and-national-park/ (阿斯法湖与国家公园路线, TM), /zh/trails/oasis-and-springs/ (绿洲与泉眼路线, TM).

## Doubts for stage 4
1. **灌溉总署** for the Irrigation Organization (المؤسسة العامة للري) is a house coinage; check saudipedia.com/ch for a published form. Alternative: 灌溉总公司.
2. **《乌姆古拉报》** vs the also-current 乌姆库拉 transliteration of أم القرى.
3. **杜纳姆**, **闪瓦鲁月**, **国际灌溉排水委员会**, **世界灌溉工程遗产**, **菲利普·霍尔兹曼**: all from recollection, none opened at stage 1 (all additions `[house-derived]`). Use neutral queries (ZH-W7).
4. **WHIS “award”**: Chinese usage says 入选世界灌溉工程遗产名录 / 获评; the source says award (جائزة), so I wrote 荣获……世界灌溉工程遗产奖. Stage 4 to choose between faithfulness and the established collocation.
5. **谢赫 for the minister** without the termbase tail （“谢赫”是宗教学者的尊称）: the tail would make a false claim; confirm.
6. **大臣** for Saudi ministers: PRC press usage, no house precedent found in src or the termbase.
7. **Brief vs source counts**: the brief says 6 `##` headings and 16 distinct body links; the English has 8 `##` headings (incl. Bottom Line and Sources) and 18 distinct external URLs in the body. I matched the English exactly.
8. Closed counted sets (10 sectors, 6 of them) kept in Arabic digits, as the brief lists them; the termbase numerals ruling would prefer Chinese numerals for closed sets — stage 5 to decide.
9. «took hold of the pump» = 握住水泵; the Arabic «أمسك بالمضخة» says no more.
10. «white crust» = 白色硬壳 (not 盐壳: the source does not say salt there).

## Hard checks (node; all pass)
- key / slug / pubDate / heroImage identical; `lang: zh`; topic 哈萨地标; no seoTitle / seoDescription.
- 41 link targets in the body, same order as the English after /en/ → /zh/; 18 distinct external URLs in the body on both sides; 3 internal links under /zh/ with trailing slash.
- 18 numbered source lines, same URLs in the same order, 0 lines identical to the English.
- Structure: 36 blocks in the same sequence (8 `##` headings, paragraphs, 4 + 5 bullets, 18 numbered), 0 bold markers on both sides, 4 FAQ, 5 tags.
- No U+00A0, no Arabic-Indic digits, no CR, no 奥斯曼, misparse sweep (上海/北京/中国/环卫/东北约/时下/日更) clean, no traditional-form test characters.
- Half-width `, ; : ( )` adjacent to CJK: 0 in prose (only the JSON separators of the `tags` array).
