# stage5-checklist — article-asfar-lake-history (de) — المدقق

المدخل `asfar-lake-history.stage4.md`، المخرج `asfar-lake-history.stage5.md` (**بلا تصحيح**؛ الملفان متطابقان). الفحص الآلي: `check-stage5.mjs` في مجلد الدفعة — **36/36**، وبـ`--break` أُمسكت **16/16** طفرة (في الذاكرة، لا على الملف).

## البنود العشرة
| # | البند | النتيجة | ما فُحص |
|---|---|---|---|
| 1 | Rechtschreibung (Duden de-DE) | PASS | `ß` في مواضعها (`heißt`، `großen`، `außerdem`، `Weiß`، `äußersten`، `fließt`)؛ مسح آلي لصيغ `ss` السويسرية = 0؛ الأسماء بحرف كبير؛ المركّبات موصولة (`Ingenieurberatungsbüro`، `Süßwasserlebensraum`، `Natursehenswürdigkeit`، `Verdunstungsseen`، `1960er-Jahre`)؛ الحرف بعد النقطتين صغير قبل التعداد (`: ein See, zwei Flüsse …`، `: die Nummer …`) وكبير قبل الجملة التامة |
| 2 | Durchkopplung | PASS | `Al-Asfar-See`، `Al-Ahsa-Oase`، `Sulaisil-Fluss`، `Al-Uyun-See`، `UNESCO-Welterbezentrum`؛ لا حشو؛ `Hauptdrainagekanal D2` و`Drainagekanal D1` بلا وصل (رمز لا علم) |
| 3 | Grammatik والأجناس | PASS | `der Al-Asfar-See`/`des Al-Asfar-Sees` · `die Al-Ahsa-Oase` · `das Welterbekomitee`/`des Welterbekomitees` · `die Saudi Press Agency (SPA)` ثم `die SPA` · `die saudische Zeitung Al-Jazirah` ثم `Al-Jazirah` · `die Zeitung Al-Watan`/`Ajel` · `die Salzebene` · `die Pufferzone` · `die Universität Durham` · `das Ministerium …` · `das Nationale Zentrum …`؛ الإضافة `Lorimers`، `Al-Ansaris`، `al-Azharis`؛ الكلام المنقول بـKonjunktiv I (والثاني حيث يلتبس: `nennten`)؛ Satzklammer مغلقة |
| 4 | Anrede | PASS | `Sie`/`Ihnen`/`Ihr…` بحرف كبير (11)؛ `du`/`dein` = 0 (فحص آلي) |
| 5 | Termbase 100% | PASS | مداخل المستخرَج الواردة بلفظها وجنسها؛ `der Al-Asfar-See` بلا `(Gelber See)` بحكم القائد 5 وبنوتة الاستثناء؛ إضافات stage4 الـ47 بصيغة واحدة لكل علم |
| 6 | Interpunktion | PASS | „ 60 = “ 60؛ `"` مستقيمة في المتن = 0؛ `–` بمسافتين للاعتراض؛ U+2014 = 0؛ فاصلة قبل كل جملة تابعة؛ لا فاصلة تسلسلية؛ `mehr als sechzig/zehn Jahre bevor` بلا فاصلة (Duden K 127 يجيز الوجهين، قرار المرحلة 2) |
| 7 | Zahlen / Datum / Hidschra | PASS | أرقام لاتينية فقط (لا هندية-عربية)؛ `2.170`، `10.780`، `1.450`؛ `12. Februar 2019`، `1. Januar 2014`، `24. August 2018`؛ الهجري: أول ذكر في المتن `1379 nach der Hidschra (n. H.)` ثم `n. H.`، وFAQ صيغة كاملة بوصفها حقولاً منفصلة؛ سنوات الوفاة هجرية وحدها؛ الأميال والأقدام بلا تحويل |
| 8 | Denglisch | PASS | القائمة المحظورة = 0 (`Highlight` = 0) |
| 9 | Glossierung | PASS | مرة واحدة في المتن، لا في عنوان: `(der historischen Ostküstenlande)`، `(asch-Scharqiyya)`، `Dual, also in der grammatischen Zweizahl`، `„murr zu'aq“, bitter und salzig`، `„Birkat-al-Asfar“, das heißt der Teich von al-Asfar` |
| 10 | Struktur | PASS | انظر الفحوص الآلية |

## الفحوص الآلية (مقارنةً بـ`src/content/blog/asfar-lake-history-en.md`)
| الفحص | النتيجة |
|---|---|
| عناوين `##` | 12 = 12 (PASS) |
| الروابط الخارجية | 44 = 44، مطابقة حرفاً وترتيباً (PASS) |
| الروابط الداخلية | 5، كلها `/de/…/` بشرطة ختامية، بالأهداف والترتيب المطلوب (PASS) |
| أسطر المصادر | 22 = 22، ولا سطر يطابق نظيره الإنجليزي (PASS) |
| الترويسة | `key`/`slug`/`pubDate`/`heroImage` منسوخة حرفاً؛ `lang: de`؛ لا `seoDescription`؛ `topic: "Sehenswürdigkeiten Al-Ahsas"`؛ 4 FAQ (PASS) |
| عدد الكتل | 44 = 44 (PASS) |
| محارف ممنوعة | U+00A0 = 0 · أرقام هندية-عربية = 0 · U+2014 = 0 · CR = 0 (PASS) |
| قيود الموجز | `Persischer Golf`/`Golfregion` = 0 · `gelb`/`Gelber See` = 0 · `künstlich`/`natürlicher See`/`größte natürliche` = 0 · `osman`/`ottoman` = 0 (PASS) |
| قرارات المرحلة 4 | لا `UNESCO-Welterbekomitee` · لا `Planen Sie die Anfahrt` · لا `dunkler, weil` (PASS) |

## عدّ C22 (محاكاة على Markdown، لا على `dist`)
نصوص روابط مطابقة حرفاً لنص رابط إنجليزي: **9 من 49** — `Hajar` (كلمة واحدة، لا تُعدّ كتلة) · `Internet Archive` ×2 · `Aramco World` ×2 · `Asian Journal of Earth Sciences` · `Saudi Press Agency` ×2 · `BirdLife International, Key Biodiversity Areas`. أي 8 كتل محتملة. كل الأسطر حولها مترجمة، فالنسبة على كتل المقال أدنى بكثير من عتبة 20%؛ الرقم النهائي من `npm run build`.

## التصحيحات
لا شيء. `asfar-lake-history.stage5.md` = `asfar-lake-history.stage4.md`.
