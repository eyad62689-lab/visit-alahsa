# Blind reader report (r1): concierge UI, zh-CN

Reader: mainland China, native Simplified Chinese, ordinary traveller (Ctrip / Amap / WeChat user). Only `blind-input.r1.txt` was read. Numbers are the item numbers in that file.

## Main finding

The one real problem is the word for the places in the list. The same thing is called 站点 (13), 此站 (17, 18, 19), 景点 (31, 32), 景点或商家 (24) and 商家 (38). On top of that, 站 is already used all over this interface to mean "this website" (本站, 站外 in items 1, 2, 4, 5, 24), so 站点 / 此站 collide with it.

## Items with problems

1. **Item 13: 「站点：4」. High.**
   - I first read 站点 as "website" (网站站点), because items 1, 2, 4 and 5 keep saying 本站 / 站外 about the website. My second reading was bus or metro stops. Only the position under the day heading told me it means "4 places to visit today".
   - The form "label：number" with no measure word is also stiff; it looks like a database field.
   - Suggested: 「共 4 个地点」 or 「地点：4 个」. 地点 also covers restaurants and lodging, which the list contains (item 38); 景点 would not.

2. **Items 17, 18, 19: 「上移此站」「下移此站」「移除此站」. High (as a group with 13).**
   - 此站 next to 本站 / 站外 can be read as "this website"; 「移除此站」 literally reads like "remove this site". On an arrow or × button beside a place I can guess the meaning, but the wording fights the rest of the interface. 此 is also bookish for a button.
   - Suggested: 「上移」「下移」「移除」 if the place name is attached anyway, or 「上移该地点」「下移该地点」「移除该地点」.

3. **Items 31 and 32: 「把行程中的景点加入“我的收藏”」 / 「已加入“我的收藏”：5 处景点」. Medium.**
   - Length: 31 is 16 characters plus quotation marks. It only fits on one line in a 400px panel as a full-width button; beside another button it will wrap. It is the longest button in the set.
   - Word: here the places are 景点, while 13 and 17 to 19 say 站点 / 站. The itinerary also holds restaurants and lodging (38), so I cannot tell whether those are added to favourites too or only sights.
   - 32 is stiff, with a colon then a count. More natural: 「已将 5 处景点加入“我的收藏”」 (or 5 个地点, if everything is added).
   - Suggested for 31: 「收藏行程中的景点」, or 「全部加入收藏」 / 「收藏行程中的地点」 if it adds every place.

4. **Item 24: 「来自站外的开放时间和价格，出发前请向景点或商家核实。」 Medium.**
   - Understood: opening hours and prices that came from outside the website should be checked with the place before going.
   - The sentence is a bare topic followed by a comma, so on first read it looks like an unfinished label. It is also unclear whether all hours and prices shown are from outside the site, or only the ones carrying the 「来自站外」 tag (item 2).
   - Suggested: 「标有“来自站外”的开放时间和价格，请在出发前向景点或商家核实。」 or 「开放时间和价格如来自站外，出发前请向景点或商家核实。」
   - 价格 is acceptable because it covers restaurants; for sights alone a mainland reader expects 门票 / 票价.

5. **Items 36 and 37: 「设为我的行程」 / 「保留我的行程」. Medium.**
   - As a pair I understood: 36 adopts the shared itinerary, 37 keeps my own and ignores the shared one.
   - Separately they are ambiguous. 36 does not say whether my existing itinerary gets replaced. 37 is odd if I have no itinerary of my own yet. Both end in 我的行程 while pointing at different itineraries, so I had to read twice.
   - Suggested, if 36 does overwrite: 「替换为这份行程」 / 「保留我原来的行程」. Otherwise 「使用这份行程」 / 「保留我原来的行程」.

6. **Item 38: 「预订请前往商家页面」. Medium to minor.**
   - Understood: you cannot book here; go to the business's page to book.
   - 商家页面 is ambiguous: this website's page about the business, or the business's own website / booking page. As a link it also reads like a notice, not something to tap.
   - 商家 is the right mainland word (Dianping / Meituan usage) and matches 24; slightly odd for a hotel but acceptable.
   - Suggested: 「前往商家页面预订」; or 「前往商家官网预订」 if it leaves the site, 「查看商家详情与预订方式」 if it stays on the site.

7. **Item 1 (privacy note). Medium to minor.**
   - Understood fully. Long, but acceptable for a small note.
   - 「个人数据」: the mainland term is 「个人信息」.
   - 「提问通过 Anthropic 的服务处理」: an ordinary mainland reader does not know what Anthropic is; adding a category word helps, e.g. 「提问由第三方 AI 服务（Anthropic）处理」.
   - 「留存」 is fine, slightly legal in tone, which suits a privacy note.

8. **Item 11: 「还没有行程。让布勒布勒为您安排一趟，行程就会显示在这里。」 Minor.**
   - 「安排一趟」 stumbles; 一趟 counts a journey (走一趟), and item 41 says 「一份行程」.
   - Suggested: 「还没有行程。让布勒布勒帮您安排一份，就会显示在这里。」

9. **Item 14: 「车程：38 公里，55 分钟」. Minor.**
   - Understood as the day's total driving. 车程 normally goes with time (车程 55 分钟); 「车程：38 公里」 is slightly off. Item 15 says 「驾车」 for the same kind of figure, so two words for one thing.
   - Suggested: 「全天驾车 38 公里，55 分钟」 or 「驾车共 38 公里，55 分钟」.

10. **Item 23: 「距离和车程时间来自谷歌地图，未计入实时路况。」 Minor.**
    - 「车程时间」 is redundant. Suggested: 「距离和行车时间来自谷歌地图，未计入实时路况。」

11. **Item 30: 「第一天的日期」. Minor.**
    - Understood: pick the calendar date of day 1. Item 12 writes 「第 2 天」 with a numeral and this one writes 「第一天」.
    - Suggested: 「出发日期」 (what Ctrip uses), or 「第 1 天的日期」.

12. **Item 34: 「行程将从此浏览器中删除。要继续吗？」 Minor.**
    - Clear. 「要继续吗？」 sounds translated; 「此浏览器」 versus 「您的浏览器」 in items 1 and 40.
    - Suggested: 「行程将从您的浏览器中删除，确定清空吗？」

13. **Item 35: 「这份行程是通过分享链接发给您的。」 Minor.**
    - Clear but wordy. Suggested: 「这是别人分享给您的行程。」

14. **Item 41: 「您有一份布勒布勒为您安排的行程。」 Minor.**
    - Clear; 您 twice in one short sentence. Suggested: 「布勒布勒为您安排了一份行程。」

15. **Items 20 and 21: 「在地图上显示路线」 / 「隐藏地图」. Minor.**
    - Both clear. The pair is not symmetric (show the route / hide the map). Acceptable; 「收起地图」 is the more common app wording.

16. **Item 4: 「布勒布勒目前处于精简模式：…」 Minor.**
    - 「精简模式」 alone could mean a compact display mode, but the explanation after the colon makes it clear at once. Can stay.

17. **Item 2: 「来自站外」. Minor.**
    - Understood as "this fact is from outside this website". As a tag it is a verb phrase; 「站外信息」 or 「站外来源」 reads more like a label. It is consistent with items 1, 5 and 24, so keeping it is defensible.

## Special attention items

- **Item 10, 「行程单」, and the same name in 8, 41, 42. Clear; minor remarks only.**
  - I understood it at once as the day-by-day itinerary sheet, the same word travel agencies use. For some mainland readers 行程单 first evokes the airline e-ticket receipt (the reimbursement slip), but on a trip-planning panel that reading does not survive a second.
  - 8 「正在整理行程单……」 and 42 「打开行程单」 clearly point at the same panel.
  - The split is consistent: 行程单 is the panel (8, 10, 42), 行程 is the content (11, 33, 34, 35, 36, 37, 40, 41). 41 「一份…行程」 followed by 42 「打开行程单」 is understandable.
  - If one word is wanted, 「我的行程」 is the Ctrip-style name, but it would clash with the buttons in 36 and 37. I would keep 行程单.

- **Items 13, 17, 18, 19 (words for the places):** see problems 1 and 2 above. This is the main issue.

- **Item 16, 「停留：90 分钟」. Fine, with one small doubt.**
  - Understood: time to spend at that place. Natural enough; apps also write 「建议游玩 1.5 小时」.
  - It does not say whether it is a suggestion or a fixed plan; I assumed a suggestion. 「90 分钟」 is fine and matches the minute units in 14 and 15.

- **Item 24:** see problem 4. Understandable, but the sentence shape and the scope of 「来自站外」 need tightening.

- **Item 38:** see problem 6. Understandable, but 商家页面 is ambiguous and the word order is not link-like.

## Items that are fine as they are

3 「外部链接」, 5 「正在搜索站外信息……」, 6 「正在地图上查找……」, 7 「正在计算距离……」, 8 「正在整理行程单……」, 9 「帮我安排一个两天的行程」 (natural and a good length for a suggestion button), 10 「行程单」, 12 「第 2 天」, 15 「驾车 12 公里，18 分钟」, 16 「停留：90 分钟」, 22 「在谷歌地图中打开路线」 (fits; 谷歌地图 is the correct mainland name), 25 「打印或存为 PDF」, 26 「复制分享链接」, 27 「链接已复制」, 28 「分享到 WhatsApp」 (wording fine; a mainland user would look for 微信, but that is a feature question, not a wording one), 29 「添加到日历」, 33 「清空行程」, 39 「正在更新路线……」, 40 「行程已保存在您的浏览器中。」, 42 「打开行程单」.

Tone is consistent: 您 throughout, polite and neutral, no shifts. The ellipsis 「……」 and the full-width punctuation are correct for the mainland. Apart from item 31, no button is too long for a 400px panel.

## Scores

- **Understanding: 8.5 / 10.** I could use the panel without help. The hesitations were 站点 / 此站 (13, 17 to 19), the pair 36 / 37, and where the link in 38 leads.
- **Naturalness: 7.5 / 10.** Most strings read like a real mainland app. What pulls it down: 站点 / 此站 against 本站 / 站外, the field-like 「站点：4」 and 「已加入…：5 处景点」, the long button in 31, and a few slightly translated sentences (11, 24, 34, 35).
