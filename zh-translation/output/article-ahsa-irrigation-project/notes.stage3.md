# Stage 3 notes: ahsa-irrigation-project (zh) — localizer under the fact fence

The role prompt asks for photo spots, family, food, shopping, comfort and extra glosses. The brief forbids all of it for this article (no visiting tip, no added definition, no CE year, no unit conversion, no identification of a person, firm or body), so stage 3 was run as a sensitivity and readability pass only. Nothing added, nothing dropped.

## Changes (3, all in the "Where can you see it today" section)
- `如需前往，请参阅[阿斯法湖与国家公园路线]` → `如需前往，您可参阅[…]` (termbase tone rule: 您 in direct invitations).
- `……时有变化；出发前往某处泉眼之前，请先确认它的现状。规划行程可参阅[绿洲与泉眼路线]` → `……时有变化。您在出发前往某处泉眼之前，请先确认它的现状；规划行程时，可参阅[…]`: 您 added, and the two instructions joined in one sentence as in the source («فتحقّق … ولخطة زيارتها راجع»). The advice itself is the source's own, not an added tip.

## Checked and kept
- Units: 公里 / 公顷 / 立方米 / 每秒 10 升 / 吨; 杜纳姆 not converted except where the source itself gives hectares (8000 公顷); currency 沙特里亚尔（SAR） first, then 里亚尔; 德国马克 as in the source.
- Calendar: 伊斯兰历 1386 年 9 月 10 日（公元 1966 年 12 月） first body Hijri date; 伊历 1387 年初 without CE (source has none); 伊历 1392 年（公元 1972 年）; FAQ 2/3 stand alone with 伊斯兰历. No CE year added anywhere.
- Religious register: 愿真主使他安息; 诵读《古兰经》经文; the King's two sayings kept sober, with the glorification formula as a dash-insert, nothing added. 谢赫 without the termbase scholar tail (would be a false claim for a minister).
- Nothing political; no 奥斯曼; no Gulf mention; no nationality added to Wakuti (德国 only for Holzmann, as the source says).
- Every report still carries its narrator (据《半岛报》报道 / 据《Aramco World》记载 / 据沙特百科介绍 / 有消息宣布).
- Not added despite the role prompt: no gloss for 胡拜尔, 管理局, 三级处理水 or D2; no photo or family remark at Al-Asfar Lake.

## Hard checks (python, script kept in the session scratchpad; all pass on stage3.md, also on stage2.md)
- Frontmatter: key order title · description · lang · key · slug · topic · pubDate · heroImage · tags · faq; key / slug / pubDate / heroImage identical to the English; `lang: zh`; topic 哈萨地标; no seoTitle / seoDescription; 4 FAQ, 5 tags.
- Links: 41 link targets, equal to the English in order after /en/ → /zh/; 18 distinct external URLs in the body on both sides; 3 internal links under /zh/ with trailing slash.
- Source list: 18 numbered lines, same URLs in the same order, 0 lines identical to the English.
- Structure: block sequence identical to the English (60 blocks: 8 `##` headings, 25 paragraphs, 4 + 5 bullets, lead-in, 18 numbered lines).
- No U+00A0, no CR (LF only), no Arabic-Indic digits, no Arabic script.
- No half-width `, ; : ( )` adjacent to CJK in prose (tags array JSON excluded; link URLs excluded); （）“”《》 balanced.
- Misparse / banned sweep clean: 奥斯曼 上海 北京 中国 环卫 东北约 时下 日更 哈萨人 波斯湾 all absent; common Traditional test characters absent.

## Doubts for stage 4
1. All stage-1 doubts stand unresolved (灌溉总署 vs 灌溉总公司; 乌姆古拉 vs 乌姆库拉; 杜纳姆, 闪瓦鲁月, 国际灌溉排水委员会, 世界灌溉工程遗产, 菲利普·霍尔兹曼 unopened; WHIS "award" = 奖 vs the usual 入选名录; 大臣).
2. The 艾因 meaning tail （“艾因”即阿拉伯语“泉”） at Al-Jawhariyah is a definition not in the source; kept as a stage-1 termbase-precedent gloss, but the fact fence could be read against it.
3. The King's first saying now carries the formula as `——赞美他，他清高无比——`; judge whether a bracket form （赞美他，他清高无比） reads better in Chinese Muslim usage. 至高者 (In His Name, the Most High) and 清高 sit close together.
4. `管理局的员工已全是沙特人`: 全 makes explicit what «كانت كوادرها سعودية» implies; confirm.
5. `下午 5 点` for «الخامسة مساءً» (arrival) and `下午 5 点半` (reception): 傍晚 is the alternative; the source gives only the hour.
6. Closed counted sets (10 片区, 6 个) still in Latin digits (stage-1 doubt 8), for stage 5.
