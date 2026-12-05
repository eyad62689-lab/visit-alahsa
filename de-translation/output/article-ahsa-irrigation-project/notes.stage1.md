# notes.stage1 — article-ahsa-irrigation-project (de)

## الفحوص الآلية التي أُجريت على `ahsa-irrigation-project.stage1.md` (python)
- `key` و`slug` و`pubDate` و`heroImage` مطابقة للإنجليزي حرفاً؛ `lang: de`؛ لا `seoTitle` ولا `seoDescription`؛ `topic: "Sehenswürdigkeiten Al-Ahsas"`.
- الروابط كلها 41 = 41، بالترتيب نفسه وبالحروف نفسها بعد `/en/` ⇒ `/de/` (مقارنة قائمة بقائمة). روابط المتن (قبل «Quellen») 23 = 23، منها 3 داخلية تحت `/de/` بشرطة ختامية.
- أسطر المصادر 18 = 18، **ولا سطر منها يطابق نظيره الإنجليزي** (0 متطابق).
- البنية: `##` 8 = 8 (ستة عناوين محتوى + «Fazit» + «Quellen»؛ الموجز يقول 6 ويعني عناوين المحتوى)، بنود `- ` 9 = 9 (4 أهداف + 5 خلاصة)، القائمة المرقّمة 18 = 18، كتل الفقرات 43 = 43، FAQ 4 = 4.
- U+00A0 = 0، U+2014 = 0، U+2009 = 0، CR = 0 (LF)، أرقام عربية-هندية = 0، حروف عربية = 0، `"` مستقيمة في المتن = 0.
- `du/dich/dir/dein/euch` = 0؛ Sie وحدها (7 مرات)، ولا `Sie`/`Ihr` في أول جملة بمعنى الغائب (أُصلح `Ihr Hauptsitz` في faq[2] إلى `Der Hauptsitz der Organisation`).
- ß: لا صيغة سويسرية (`gross`، `grösst`، `heiss`، `schliess`، `ausser` = 0)؛ المستعمل `größte`، `Gefälle`، `schließen`.
- Durchkopplung: `Al-Asfar-See`، `Al-Ahsa-Nationalpark`، `Al-Ahsa-Projekt` (عنوان مقال الجزيرة)، `V- und U-Form`؛ `Al-Asfar Lake`/`Al-Asfar See`/`Al Ahsa` = 0.
- لا `Souq`، لا `Riyadh`/`Jeddah`/`Al-Khobar` (⇒ `Riad`، `Dschidda`، `Khobar`)، لا `osman…`، لا `Persisch…`؛ الخليج لا يرد في المقال.
- نصوص روابط مطابقة للإنجليزي (كتل C22 المتوقعة، كلمتان فأكثر): **10** — `Aramco World, 1970` · `Aramco World, 1978` · `Umm Al-Qura` · `Al-Eqtisadiah, 2009` · `Al-Madina, 2019` · `Al-Yaum, 2018` · `Al-Watan, 2020` · `Al-Dakheel et al., 2009` · `Sabq, 2026` · `Al-Dakheel et al., Asian Journal of Earth Sciences, 2009`. روابط القائمة سبقت بـ`Zeitung`/`Zeitschrift` وبتاريخ ألماني (`30.11.1971`) فلا تطابق. المجموع دون العتبة بفارق واسع (تقديراً: أكثر من 100 كتلة في الصفحة)، لكن المرحلة 5 تعدّها على dist.

## قرارات هذه المرحلة
1. **اسم المشروع:** `das Bewässerungs- und Entwässerungsprojekt von Al-Ahsa` (الجار المنشور `trails.de.json` يقول «das Bewässerungs- und Entwässerungsprojekt»)، وبعدها `das Projekt`. الاسم التعاقدي 1966 بين „…“: „Projekt zur Verbesserung der Bewässerung und Entwässerung von Al-Ahsa“.
2. **الجهات (اسم ثابت لكلٍّ):** `das Ministerium für Landwirtschaft und Wasser` (التاريخي) ≠ `das Ministerium für Umwelt, Wasser und Landwirtschaft` (المعجم)؛ `die Bewässerungs- und Entwässerungsbehörde von Al-Ahsa` ⇒ `die Behörde`؛ `die Bewässerungsorganisation` ⇒ `die Organisation`؛ `die Saudi-Arabische Tourismusbehörde` (المعجم). في فقرة العيون تُكتب `der Direktor der Bewässerungs- und Entwässerungsbehörde` كاملة لأن «Tourismusbehörde» تسبقها في الفقرة نفسها.
3. **المصارف والقنوات:** drains ⇒ `Drainagekanäle`، main drain D2 ⇒ `Hauptdrainagekanal D2` (المعجم + unesco-components)؛ irrigation canals ⇒ `Bewässerungskanäle`؛ drainage network ⇒ `Entwässerungsnetz`؛ drainage (المفهوم) ⇒ `Entwässerung`.
4. **المحمية:** `Naturreservat` لا `Naturschutzgebiet` (الجار المنشور `asfar.md` بالصياغة نفسها: «die Umwandlung … in ein Naturreservat bekannt»)؛ treated water ⇒ `aufbereitetes Wasser` (الجار `asfar-wildlife`).
5. **الهجري:** أول ورود في المتن `10.9.1386 nach der Hidschra (n. H.), im Dezember 1966`، ثم `1387 n. H.`، و`1392 n. H. (1972 n. Chr.)` (سابقة qaisariyah-souq). FAQ منفصلة فتحمل `nach der Hidschra` كاملة (`13. Schawwal 1391 nach der Hidschra`، `1392 nach der Hidschra (1972 n. Chr.)`). لا مقابل ميلادي لـ1387 (الموجز).
6. **التواريخ والأوقات:** `1. Dezember 1971`؛ تواريخ الروابط بالصيغة الألمانية `30.11.1971` بلا تغيير يوم أو شهر؛ الأوقات `10:30 Uhr`، `10:15 Uhr`، `17:00 Uhr`، `17:30 Uhr`.
7. **الأرقام والمدى:** `80.000 Dunam`، `8.000 Hektar`، `208 Millionen Riyal`، `182 Millionen Deutsche Mark`، `200.000 m³`، `150 %`؛ المدى في النثر بـ`bis` (`25 bis 30 km`، `10 bis 15 Minuten`، `50 bis 70 %`) وفق حكم de-blog-6؛ الشرطة `1962–1966` في العنوان وحده كالمصدر.
8. **الملك فيصل:** الصيغة الكاملة بالتعظيم والدعاء في أول المتن وfaq[1]: `Seine(r) Majestät König Faisal bin Abdulaziz Al Saud – möge Gott ihm gnädig sein –`، ثم `König Faisal`/`der König`.
9. **الأقوال المنقولة:** Konjunktiv I/II بعد أفعال النسبة (`berichtete …, sei überflutet`، `sagte, … habe … gedauert`)؛ قولا الملك بنبرة دينية: „In Seinem Namen, erhaben ist Er, … gepriesen und erhaben ist Er …“ و„Dies kommt von Gott, so preisen wir Ihn, gepriesen sei Er“.
10. **عيون الماء:** `Quellen` للعيون و`Brunnen` للآبار. ولتفادي الالتباس مع «Quellen» بمعنى المصادر: «tells the story through its sources» ⇒ `erzählt die Geschichte entlang der Belege`، والوسم `Wasserquellen in Al-Ahsa`.
11. **الجوهرية:** `Ain Al-Jawhariyah` في المواضع الثلاثة (مدخل المعجم القائم، والجار المنشور في الصفحة المرتبطة `trails.de.json`)، وإن كان المصدر بلا «عين».
12. **عنوان الخلاصة** `Fazit` (المعجم + tm)، و`Quellen` و`Aufgeführt in der Reihenfolge ihres Vorkommens im Artikel.` (سابقة hasawi-lomi-history/tarafa مع «im Artikel» من المصدر).
13. **Al-Asfar-See (Gelber See):** الگلوس مرة واحدة عند أول ورود في المتن (الفقرة الثانية) بالرفع داخل القوس (حكم de-blog-6).

## مواضع الشك (تُرفع للمراحل 2–4)
1. **صيغة الدعاء** `möge Gott ihm gnädig sein` لـ«طيب الله ثراه / may God rest his soul»؛ البديل `Gott hab ihn selig` (عامي مسيحي الطابع). تُراجَع نبرةً.
2. **«Ain Al-Jawhariyah» مقابل «Al-Jawhariyah»:** المصدران بلا «عين»؛ اختير اسم المعجم والجار المنشور. إن حكمت المرحلة 4 بقرب المصدر فالاستبدال في 3 مواضع (المتن ×2 + السطر 10).
3. **ICID:** `die Internationale Kommission für Bewässerung und Entwässerung` مشتقة؛ قد توجد صيغة ألمانية مستقرة (`… für Be- und Entwässerung`). تُحقَّق بالويب.
4. **WHIS:** الاسم الإنجليزي بين „…“ بلا ترجمة (لا صيغة ألمانية موثّقة؛ تفادي «Welterbe» لئلا يُقرأ إدراجاً لليونسكو). «heritage irrigation system» ⇒ `historisches Bewässerungssystem`؛ البديل `traditionelles`.
5. **`Dunam`:** الجنس `der` وصيغة الجمع بعد العدد غير مفتوحة بمصدر؛ تُحقَّق.
6. **«primitive methods» ⇒ `mit primitiven Methoden`:** حرفي للعربية «بدائية»؛ قد يُقرأ حكماً قاسياً، والبديل `mit einfachsten Mitteln` (تليين لا يحمله المصدر).
7. **«by lifting» ⇒ `durch Anheben des Wassers`:** تجنّبت «Pumpen» لأن المصدر لا يقولها (العربية «بالرفع»).
8. **«13 km east of the oasis»:** حُفظ الالتباس كما في المصدرين (`der zum See fließt, 13 km östlich der Oase`)؛ المرحلة 2 قد تعيد الترتيب دون حسم المرجع.
9. **«regions of the Kingdom» في faq[2] المنفصلة:** أُبقي `des Königreichs` (قاعدة المرآة في المعجم)؛ حكم de-blog-8 «الحقل المنفصل يحمل جغرافيته» قد يقتضي `Saudi-Arabiens`. للمرحلة 4.
10. **Saudipedia بلا گلوس:** ملاحظة المعجم (asfar-wildlife) تقترح «die saudische Online-Enzyklopädie Saudipedia» عند أول ذكر، والموجز يمنع تعريف جهة ليس في المصدر؛ قُدِّم الموجز.
11. **كتل C22 العشر** (نصوص روابط المتن بصيغة الاستشهاد): مقبولة عندي؛ إن أرادت المرحلة 5 خفضها فبإضافة `Zeitung`/`Zeitschrift` إلى نصّ الرابط في المتن، لا بتغيير السنة.
12. **«Saudis»** (`2.200 Saudis`، `bestand ihr Personal … aus Saudis`): صحيح في Duden؛ البديل `saudische Arbeitskräfte`/`saudisch besetzt` إن بدا جافاً.
13. **«official and popular welcome / delegations»:** `offiziell und von der Bevölkerung willkommen geheißen`، `offizielle Delegationen und Delegationen der Bevölkerung` — تكرار مقصود للدقة؛ للمرحلة 2.
14. **إضافات المعجم (26)** كلها `[house-derived]` أو `[verified-in-repo]`؛ لا تحقق بالويب في هذه المرحلة (Philipp Holzmann، Schawwal، Dunam، ICID متوقَّعة في de.wikipedia لا مفتوحة).
