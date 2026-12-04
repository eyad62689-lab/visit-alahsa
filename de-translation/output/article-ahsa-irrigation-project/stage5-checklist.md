# stage5-checklist — article-ahsa-irrigation-project (de) — المدقق

المدخل `ahsa-irrigation-project.stage4.md`، المخرج `ahsa-irrigation-project.stage5.md` (**مطابق حرفاً: لا تصحيح لزم**). الفحص الآلي بسكربت `s5.py` (scratchpad) مقارنةً بـ`src/content/blog/ahsa-irrigation-project-en.md`.

## البنود العشرة
| # | البند | النتيجة | ما فُحص |
|---|---|---|---|
| 1 | Rechtschreibung (Duden de-DE) | PASS | `ß` (`größte`، `schließen`، `heißt`، `Gefälle`)؛ صيغ سويسرية = 0؛ المركّبات موصولة (`Hauptdrainagekanal`، `Ingenieurberatungsunternehmen`، `Radiokarbonanalyse`، `Reinigungsstufe`) |
| 2 | Durchkopplung | PASS | `Al-Asfar-See`، `Al-Ahsa-Oase`، `Al-Ahsa-Nationalpark`، `Al-Ahsa-Projekt` (عنوان مقال)، `V- und U-Form`، `Be- und Entwässerung`؛ لا تكرار جنس؛ `Hauptdrainagekanal D2` بلا شرطة (D2 علامة بعد اسم الجنس) |
| 3 | Grammatik والأجناس | PASS | `der Al-Asfar-See` (am/zum) · `das Gouvernorat Al-Ahsa` (im) · `die Kommunalverwaltung von Al-Ahsa` (der Leiter der …) · `die Saudi-Arabische Tourismusbehörde` (mit der Saudi-Arabischen …) · `das Ministerium für Umwelt, Wasser und Landwirtschaft` · `das Ministerium für Landwirtschaft und Wasser` · `die Bewässerungs- und Entwässerungsbehörde` (die Behörde, ihr Personal) · `die Bewässerungsorganisation` (deren Tätigkeit) · `das Bewässerungs- und Entwässerungsprojekt` (des …projekts) · `der Hauptdrainagekanal D2, der` · `die Internationale Kommission` (Gen. der Internationalen …) · `das Amtsblatt` (im) · `die Zeitschrift Aramco World`/`die Zeitung Al-Jazirah` · `das Naturreservat` (in ein) · `Ain …` = die Quelle · `das Dunam`/`der Saudi-Riyal` artikellos nach Zahl · `Seiner Majestät König Faisal …` (Gen.)؛ Konjunktiv I بعد أفعال النسبة؛ Satzklammer مغلقة |
| 4 | Anrede | PASS | `Sie`/`Ihres` في المقدمة و§6 و description فقط كالمصدر؛ `du/dich/dir/dein/euch` = 0؛ `Seinem`/`Ihn`/`Er` في قولَي الملك ضمائر الجلالة لا مخاطبة |
| 5 | Termbase 100% | PASS | انظر الجدول أدناه |
| 6 | Interpunktion | PASS | „ 21 = “ 21؛ `"` مستقيمة في المتن = 0؛ `–` U+2013 بمسافتين (الدعاء، `Werk … ausgelegt – die Zeit`، description)؛ U+2014 = 0؛ `1962–1966` بلا مسافة في العنوان؛ فاصلة قبل `dass`/الموصول/`damit`/`um … zu` الممتد؛ لا فاصلة تسلسلية (`Riad, Dschidda und Dammam`) |
| 7 | Zahlen / Datum / Währung / Hidschra | PASS | نقطة الآلاف (`80.000`، `200.000`، `2.200`، `17.000`، `6.000`)؛ `150 %`، `45 %`، `95 %` بمسافة U+0020؛ المدى بـ`bis` (de-blog-6)؛ `1. Dezember 1971`؛ `10:30 Uhr` … `17:30 Uhr`؛ تواريخ الروابط `30.11.1971` إلخ بلا تغيير يوم/شهر؛ العملة `208 Millionen Saudi-Riyal (SAR)` ثم `SAR` (`waehrung`)؛ الهجري: أول ذكر في المتن `nach der Hidschra (n. H.)` ثم `n. H.`، و`n. Chr.` = 2 حيث يذكر المصدر «CE» فقط؛ أرقام عربية-هندية = 0 |
| 8 | Denglisch | PASS | Spot/Location/Must-see/Hotspot/Guide/Highlight/Feeling/Vibe = 0 |
| 9 | Glossierung | PASS | `(Gelber See)` مرة واحدة عند أول ورود في المتن؛ `nach der Hidschra (n. H.)` مرة؛ لا گلوس في عنوان؛ لا تعريفات مضافة (Schawwal، Gouvernorat، Dunam بلا شرح، بحكم الموجز) |
| 10 | Struktur | PASS | انظر الفحوص الآلية |

## المعجم بنداً بنداً (المستخرَج + إضافات stage4)
| المدخل | الصيغة في النص | الجنس | النتيجة |
|---|---|---|---|
| Al-Ahsa | Al-Ahsa (Gen. `Geschichte Al-Ahsas` في الوسوم) | — | PASS |
| Al-Ahsa Governorate | `im Gouvernorat Al-Ahsa` ×2 | das | PASS |
| Riyadh / Jeddah / Dammam | `Riad`، `Dschidda`، `Dammam` | — | PASS (Riyadh/Jeddah = 0) |
| Al-Asfar Lake | `der Al-Asfar-See (Gelber See)` | der | PASS |
| Al-Ahsa Municipality | `der Kommunalverwaltung von Al-Ahsa` | die | PASS |
| Al-Mubarraz · Hofuf · Khobar | كما هي (Al-Khobar = 0) | — | PASS |
| Ain Najm · Ain Al-Harrah | كما هي | die (Quelle) | PASS |
| the Kingdom | `des Königreichs` (المتن)؛ `Saudi-Arabiens` في faq[2] المنفصلة (de-blog-8) | das | PASS |
| Ministry of Environment, Water and Agriculture | كما هو ×3 | das | PASS |
| Saudi Tourism Authority | `mit der Saudi-Arabischen Tourismusbehörde` | die | PASS |
| Saudipedia | artikellos | — | PASS |
| Al-Watan / Al-Jazirah / Al-Eqtisadiah / Al-Yaum / Al-Madina / Sabq | `Zeitung …` في المصادر، `die Zeitung Al-Jazirah`/`die Zeitung Sabq` أول ذكر في المتن | die (Zeitung) | PASS |
| Saudi Riyal (SAR) | `Saudi-Riyal (SAR)` ثم `SAR` | der | PASS |
| Fazit / Quellen / Aufgeführt … (tm) | كما هي | — | PASS |
| إضافات stage4 (26) | المشروع، الوزارتان، الهيئة، المؤسسة، Umm Al-Qura/Amtsblatt، Aramco World، Wakuti A.G.، Philipp Holzmann، Hans W. Bahr، الأشخاص الأربعة، Ain Al-Haql، Ain Al-Jawhariyah (4/4)، ICID (`Be- und Entwässerung`)، WHIS، AJES، Dunam، Schawwal، صيغة الملك (مرتان: المتن وfaq[1])، Deutsche Mark، D2، Naturreservat، dritte Reinigungsstufe | كما في الملف | PASS — صيغة واحدة لكل علم؛ `Jawhariyah` بلا `Ain` = 0؛ `Bewässerung und Entwässerung` يرد مرتين فقط داخل اسم عقد 1966 وعنوان مقال الجزيرة (لا اسم ICID) |

## الفحوص الآلية
| الفحص | النتيجة |
|---|---|
| الروابط كلها | 41 = 41، مطابقة حرفاً وترتيباً (`/en/` ⇒ `/de/`) — PASS |
| روابط خارجية مميَّزة في المتن | 18 = 18 — PASS |
| الداخلية | 3، كلها `/de/…/` بشرطة ختامية: `/de/attractions/asfar/` · `/de/trails/al-asfar-and-national-park/` · `/de/trails/oasis-and-springs/`؛ نصوصها على العناوين المنشورة — PASS |
| أسطر المصادر | 18 مرقّمة؛ 0 سطر يطابق نظيره الإنجليزي — PASS |
| البنية | `##` 8 = 8 · بنود 9 = 9 (4 + 5) · مرقّمة 18 = 18 · كتل 36 = 36 · FAQ 4 = 4 — PASS |
| الترويسة | `key`/`slug`/`pubDate`/`heroImage` مطابقة؛ `lang: de`؛ `topic: "Sehenswürdigkeiten Al-Ahsas"`؛ لا `seoTitle`/`seoDescription` — PASS |
| محارف | U+00A0 = 0 · U+2014 = 0 · U+2009 = 0 · U+202F = 0 · U+2019 = 0 · CR = 0 (LF) · حروف عربية = 0 — PASS |
| محظورات | `osman…` = 0 · `Persisch`/`Arabischer Golf` = 0 (الخليج لا يرد) · `Souq` = 0 · `Al Ahsa`/`Al-Asfar Lake` = 0 · `dreistufig` = 0 — PASS |
| الأرقام | مجموعة الأرقام = stage3 = stage1 (227 رقماً) — PASS |

## عدّ C22 (محاكاة على Markdown، لا على dist)
- كتل المقال المعروضة: نحو 139 (143 ناقص 4 مفاتيح ترويسة غير معروضة).
- كتل لاتينية مطابقة حرفاً للإنجليزية: **10** = `Aramco World, 1970` · `Aramco World, 1978` · `Umm Al-Qura` · `Al-Eqtisadiah, 2009` · `Al-Madina, 2019` · `Al-Yaum, 2018` · `Al-Watan, 2020` · `Al-Dakheel et al., 2009` · `Sabq, 2026` · `Al-Dakheel et al., Asian Journal of Earth Sciences, 2009` (نصوص روابط استشهادية في المتن والسطر 15).
- النسبة نحو 7.2% على كتل المقال وحدها؛ أقل على الصفحة المبنية. العتبة 20% — **PASS**. يُؤكَّد بـC22 على dist بعد النشر.

## التصحيحات
لا شيء. `ahsa-irrigation-project.stage5.md` = `ahsa-irrigation-project.stage4.md`.
