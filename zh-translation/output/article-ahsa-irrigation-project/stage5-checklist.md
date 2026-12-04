# Stage 5 checklist: ahsa-irrigation-project (zh) — proofreader

File checked: `ahsa-irrigation-project.stage5.md`. A python checker (31 checks, kept in the session scratchpad, outside the repo) plus a termbase-form count and a read-through. Status: PASS (nothing to fix) or FIXED. No item needed fixing: `stage5.md` is byte-identical to `stage4.md`.

## 1. Punctuation
| Check | Result |
|---|---|
| No half-width `, ; : ( ) ? !` next to a Chinese character in prose (link URLs and the `tags` JSON excluded) | PASS (0) |
| ASCII `"` only as YAML delimiters; none in the body | PASS |
| Balanced （） 43/43, “” 21/21, 《》 40/40 | PASS |
| No doubled marks; no space next to full-width punctuation | PASS |
| One space between Latin letters / digits and Chinese characters in the body | PASS |

## 2. Termbase compliance (item by item, occurrences)
| Term | Form in the article | Result |
|---|---|---|
| Irrigation and drainage project | 灌溉与排水工程 (19) | PASS |
| Saudipedia | 沙特百科（Saudipedia） once at first prose mention, then 沙特百科 (9 in all) | PASS |
| Al-Jazirah | 《半岛报》（Al-Jazirah） once at first body mention; 《半岛报》 13 | PASS |
| Al-Eqtisadiah / Al-Yaum / Al-Madina / Al-Watan | 《经济报》 2 · 《今日报》 4 · 《麦地那报》 2 · 《祖国报》 2 | PASS |
| Sabq | Sabq 新闻网 3 | PASS |
| Saudi Tourism Authority | 沙特旅游局 1 | PASS |
| Ministry of Environment, Water and Agriculture | 沙特环境水务与农业部 3 | PASS |
| Hofuf / Al-Mubarraz / Al-Khobar | 胡富夫 1 · 穆巴拉兹 1 · 胡拜尔 2 | PASS |
| Riyadh / Jeddah / Dammam | 利雅得 3 · 吉达 2 · 达曼 2 | PASS |
| Ain Najm / Ain Al-Harrah | 艾因奈杰姆泉 1 · 艾因哈拉泉 1 | PASS |
| Al-Ahsa Municipality / Governorate | 哈萨市政局 1 · 哈萨县 3 | PASS |
| Al-Asfar Lake | 阿斯法湖 11 | PASS |
| Ministry of Agriculture and Water (historic) | 沙特农业与水利部 3; minister 农业与水利大臣 2, 穆沙里大臣 | PASS |
| Al-Ahsa Irrigation and Drainage Authority | 哈萨灌溉和排水局 4; 灌溉和排水局; 该局 | PASS |
| Irrigation Organization | “灌溉组织”（Irrigation Organization） once; 灌溉组织 11 in all | PASS |
| Umm Al-Qura | 《乌姆·库拉报》 7 | PASS |
| Aramco World | 《Aramco World》杂志 once, then 《Aramco World》 | PASS |
| Wakuti | 工程咨询公司 Wakuti A.G. once, then Wakuti | PASS |
| Philipp Holzmann | 菲利普·霍尔兹曼公司（Philipp Holzmann） once, then 菲利普·霍尔兹曼公司 | PASS |
| Hans W. Bahr | 汉斯·W. 巴尔（Hans W. Bahr） once; 汉斯·巴尔 in source line 4 (the English line drops the initial) | PASS |
| Ceremony persons | 谢赫哈桑·穆沙里（Hassan Al-Mishari）, 萨利赫·巴达赫（Saleh Al-Baddah）先生, 谢赫阿卜杜拉·穆巴拉克（Abdullah Al-Mubarak）之子谢赫穆罕默德, 阿卜杜勒拉赫曼·哈瓦斯（Abdulrahman Al-Hawwas）先生 — one each | PASS |
| King Faisal | full form with 陛下（愿真主使他安息） 2 (body para 1, FAQ 2), then 费萨尔国王 / 国王 | PASS |
| Springs | 艾因哈格勒泉 1 · 艾因焦哈里亚泉 4 · tail （“艾因”即阿拉伯语“泉”） 1, at the first 艾因 name | PASS |
| ICID / WHIS | 国际灌溉排水委员会 1 · 世界灌溉工程遗产奖（WHIS 2026） 1 | PASS |
| dunam / Shawwal | 杜纳姆（dunam） once at first body mention · 闪瓦鲁月 1 (FAQ 2) | PASS |
| Others | “哈萨遗产灌溉系统” 1 · 主排水渠 D2 3 · 沙特里亚尔（SAR） 1 then 里亚尔 · 片区 5 · 沙特报刊档案库 2 · Al-Dakheel 等，Asian Journal of Earth Sciences 1 | PASS |
| No superseded form left: 管理局, 总署, 署长, 乌姆古拉, 全是, 逐一 | 0 | PASS |
| Never 奥斯曼 / 哈萨人 / 波斯湾 | 0 | PASS |

## 3. Numbers, dates, units
| Check | Result |
|---|---|
| Latin digits only; no Arabic-Indic digits, no Arabic script | PASS |
| No thousands separator (house rule): 80000 · 8000 · 200000 · 16000 · 4000 · 2200 · 17000 · 6000 | PASS |
| Numbers of the body equal the English (multiset; differences are only Chinese date forms 月/日 and 2.08 亿 / 1.82 亿 for 208 / 182 million) | PASS |
| Source digits stay digits (55; 10 个片区中已有 6 个), source words stay words (五年, 两首诗, 三家电台, 一周) | PASS |
| Calendar: 伊斯兰历 at first body Hijri mention and in FAQ 2/3, 伊历 afterwards; no CE year added (伊历 1387 年初 has none, as in the source) | PASS |

## 4. Grammar and script
| Check | Result |
|---|---|
| Simplified only (Traditional probe of 60 characters) | PASS |
| No 的的 / 了了 | PASS |
| 您 for the reader (3), no 你 | PASS |
| Read-through of all changed sentences of stage 4 for referents: 该局 and 该组织 always follow a mention of the body in the same or the preceding paragraph | PASS |

## 5. Structure integrity
| Check | Result |
|---|---|
| Frontmatter key order equal to the English minus seoTitle; key / slug / pubDate / heroImage verbatim; `lang: zh`; topic 哈萨地标; no seoTitle / seoDescription; 4 FAQ; 5 tags | PASS |
| 41 link targets equal to the English in order (after /en/ → /zh/) | PASS |
| 18 distinct external URLs in the body on both sides | PASS |
| 3 internal links under /zh/ with trailing slash | PASS |
| Block sequence equal to the English: 60 blocks (8 `##`, 25 paragraphs, 9 bullets, 18 numbered) | PASS |
| 18 source lines, same URL per line, same order | PASS |

## 6. C22-style count
| Check | Result |
|---|---|
| Blocks identical to their English counterpart | PASS (0) |
| Blocks with no Chinese character (link URLs excluded) | PASS (0) |

## 7. Hygiene
| Check | Result |
|---|---|
| No U+00A0 | PASS |
| LF only, single final newline | PASS |

## 8. Mandatory misparse sweep (`style_rules_additions.misparse_sweep`)
| Check | Result |
|---|---|
| 上海 / 北京 / 中国 / 环卫 / 东北约 / 时下 / 日更 absent | PASS |
