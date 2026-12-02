# notes.stage3 — article-ahsa-irrigation-project (de) — الموائم (DACH)

المدخل `ahsa-irrigation-project.stage2.md`، المخرج `ahsa-irrigation-project.stage3.md`. **أربعة تعديلات**، كلها إطار لا مضمون. المقال تاريخي منقول عن مصادر صحفية وأرشيفية، وما فيه من مادة زيارة (الأصفر ومساراه، «تحقّق من حال العين قبل أن تقصدها») قائم منذ المصدر ومُبرز في القسم السادس؛ سياج الوقائع يمنع جلب غيره.

## ما أُضيف أو حُذف من الوقائع
**لا شيء.**
- لا نصيحة زيارة ولا موعد ولا مدة ولا فصل أنسب ولا ظل ولا ماء ولا مقارنة بوجهة أخرى (المصدر لا يذكر شيئاً منها).
- لا تعريف بشخص أو شركة أو جهة: لا «السويسرية» لـWakuti، ولا تعريف بـPhilipp Holzmann، ولا گلوس لـSaudipedia (الشك 10 من المرحلة 1 باقٍ على الموجز).
- لا سنة ميلادية مضافة: `n. Chr.` = 2، وكلاهما مقابل «1972 CE» في المصدر؛ `10.9.1386 … im Dezember 1966` و`1387 n. H.` بلا مقابل كما في المصدر.
- لا تحويل وحدات: `Dunam` يبقى، و`8.000 Hektar` حيث يذكرها المصدر وحده.
- لا گلوس جديد: `Hidschra` مشروحة بقاعدة المعجم (`nach der Hidschra (n. H.)` أول ذكر في المتن)، و`Schawwal` و`Gouvernorat` و`Dunam` بلا تعريف — طلب البرومبت «اشرح المحافظة والتقويم الهجري» يُقيَّد هنا بسياج الموجز («no added definitions»)، على سابقة tarafa. `Al-Asfar-See (Gelber See)` قائم منذ المرحلة 1 (ترجمة الاسم لا تعريف).
- لا تحويل لخبر منسوب إلى تقرير مجرد: أفعال النسبة والـKonjunktiv I في مواضعها كما في stage2.

## التعديلات الأربعة
1. **description:** `und wo Sie seine Spuren sehen – bis zum Al-Asfar-See` ⇒ `und wo Sie seine Spuren sehen können – bis hin zum Al-Asfar-See` (إبراز البعد العملي للقارئ؛ المصدر «where to see it, up to Al-Asfar Lake»).
2. **faq[0]:** `des Ackerlands der Oase` ⇒ `der Al-Ahsa-Oase` — حكم de-blog-8 (الحقل المنفصل يسمّي موضوعه ولا يفترضه بأداة التعريف). `Al-Ahsa-Oase` صيغة المعجم (`naming_policy.durchkopplung`) والمنشور (qaisariyah-souq-de، jabal-qarah-de).
3. **faq[2]:** `auf die Regionen des Königreichs` ⇒ `auf die Regionen Saudi-Arabiens` — حكم de-blog-8 (الحقل المنفصل يحمل جغرافيته)؛ بتّ الشك 9 من المرحلة 1. المتن يبقى على `des Königreichs` (قاعدة المرآة؛ السياق يعيّنه).
4. **faq[3]:** `im östlichen Sektor der Oase` ⇒ `der Al-Ahsa-Oase` (الحكم نفسه).

## ما فُحص ولم يُغيَّر
- **السجلّ:** نثر تاريخي رصين، `Sie` حصراً (الخطاب في المقدمة والقسم السادس فقط كالمصدر)، بلا تعجّب ولا `Erleben/Entdecken Sie` ولا Denglisch ولا تفضيل مكدَّس (`das größte landwirtschaftliche Entwicklungsprojekt` اقتباس الوزير بين „…“).
- **حياد DACH:** لا لفظ إقليمي؛ الأشهر بصيغتها المشتركة (`Februar`، لا `Jänner`)؛ `ß` وفق Duden de-DE؛ `Deutsche Mark` مفهومة في الأسواق الثلاث.
- **المحتوى الديني:** آيات `aus dem Heiligen Koran`، وقولا الملك بنبرة وقورة بلا زيادة، والدعاء `möge Gott ihm gnädig sein` بين شرطتين U+2013.
- **ثوابت:** لا ذكر للدولة العثمانية، ولا شأن سياسي، والخليج لا يرد في المقال (C76 غير معني).

## الفحص الآلي على stage3 (`chk.py` في scratchpad، مقارنة قائمة بقائمة مع `ahsa-irrigation-project-en.md`)
- `key`/`slug`/`pubDate`/`heroImage` مطابقة؛ `lang: de`؛ `topic: "Sehenswürdigkeiten Al-Ahsas"`؛ لا `seoTitle`/`seoDescription`.
- الروابط كلها 41 = 41، بالترتيب وبالحروف نفسها بعد `/en/` ⇒ `/de/`؛ روابط خارجية مميَّزة في المتن **18 = 18** (المصدر الإنجليزي يحكم العدّ، لا «16» في الموجز)؛ الداخلية 3 كلها `/de/…/` بشرطة ختامية: `/de/attractions/asfar/` · `/de/trails/al-asfar-and-national-park/` · `/de/trails/oasis-and-springs/`.
- البنية: `##` **8 = 8** (ستة محتوى + `Fazit` + `Quellen`؛ لا «6» في الموجز)، بنود `- ` 9 = 9 (4 + 5)، مرقّمة 18 = 18، كتل 36 = 36، FAQ 4 = 4.
- أسطر المصادر: ما بين `(...)` مطابق سطراً بسطر؛ **0** سطر يطابق نظيره الإنجليزي.
- U+00A0 = 0، U+2014 = 0، U+2009 = 0، U+202F = 0، CR = 0 (LF، وسطر ختامي)، أرقام عربية-هندية = 0، حروف عربية = 0.
- `"` مستقيمة في المتن = 0؛ „ 21 = “ 21.
- `du/dich/dir/dein/euch` = 0؛ لا `Sie` غائبة في صدر جملة.
- صيغ سويسرية (`gross`، `heiss`، `schliess`، `ausser`) = 0.
- `Souq`/`Riyadh`/`Jeddah`/`Al-Khobar`/`osman`/`Persisch`/`Al-Asfar Lake`/`Al Ahsa`/`Spot`/`Location`/`Highlight`/`Guide` = 0.
- الأرقام: مجموعة الأرقام في stage3 = stage1 (لا رقم ضاع ولا أُضيف).
- نصوص روابط مطابقة للإنجليزي (كلمتان فأكثر): 10 — كما في المرحلة 1 (`Aramco World, 1970/1978`، `Umm Al-Qura`، `Al-Eqtisadiah, 2009`، `Al-Madina, 2019`، `Al-Yaum, 2018`، `Al-Watan, 2020`، `Al-Dakheel et al., 2009`، `Sabq, 2026`، `Al-Dakheel et al., Asian Journal of Earth Sciences, 2009`).

## يُرفع للمرحلة 4
1. التحقق بالويب من إضافات المعجم الـ26، وأولها `Philipp Holzmann` (de.wikipedia)، ICID بالألمانية (`… für Bewässerung und Entwässerung` مقابل `… für Be- und Entwässerung`)، `Dunam` (الجنس والجمع)، `Schawwal`.
2. `Ain Al-Jawhariyah` (المعجم والجار المنشور) مقابل `Al-Jawhariyah` (المصدران): 3 مواضع.
3. `208 Millionen Riyal` (الموجز) مقابل قاعدة `waehrung` (`Saudi-Riyal (SAR)` عند أول ذكر): لم يُطبَّق لأن الموجز ينصّ على الصيغة وSAR على مبلغ 1966 غريب؛ للحسم.
4. صيغة الدعاء `möge Gott ihm gnädig sein` (الشك 1).
5. `dreistufig gereinigtes Wasser` (المرحلة 2) مقابل «tertiary-treated»: مصطلح ألماني معتاد لـ«dritte Reinigungsstufe»؛ يُثبَّت أو يُعاد.
6. `Diplomaten aus arabischen und anderen ausländischen Staaten` (المرحلة 2): قراءة «الأجنبية» = غير العربية؛ تُطابَق بالعربية.
7. كتل C22 العشر: مقبولة؛ تُعدّ على dist في المرحلة 5.
8. القارئ الأعمى قد يطلب تعريفاً بـWakuti/Holzmann/Saudipedia أو مقابلاً ميلادياً لـ1386/1387: يُرفض بتعليل الموجز.
