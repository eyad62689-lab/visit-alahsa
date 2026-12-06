# attr-04 — ملاحظات المترجم

المعالم: qaisariyah · hamidiyah-souq · women-souq · craftsmen-souq · palm-village — 126 مفتاحاً (مطابقة لـar.json عدداً وترتيباً).
التحقق: سكربت خارج المستودع (المفاتيح والترتيب، لا قيمة فارغة، لا حرف عربي، لا شرطة طويلة ولا U+202F، لا ماركداون ولا رابط في `body.*`، حدود الطول، جمل الوصف حرفية من الإجابة، أرقام الأسئلة والإجابة واردة في المتن أو البطاقة). `node tools/fr-typo.mjs lint phase-3`: صفر خطأ وصفر تنبيه لـattr-04 (أخطاء الدفعات الأخرى ليست لي). الطباعة مطبَّعة بـ`normalizeFr` داخل fr.json نفسه (لم يُكتب final.json).

## (أ) قرارات مفروضة من القيود (حذف موثّق بالقياس، STYLE §9.15)

| الحقل | القياس | ما سقط ولماذا |
|---|---|---|
| qaisariyah `fm.answer` | 45 كلمة | سقط «حي الرفعة» (في `fm.area` والمتن)، و«أعرقها» (في السؤال 4 والمتن)، وجملة البضائع كلها (البشت والخوص والفخار والتمور والقهوة والبهارات: في السؤال 2 والمتن). المواعيد وحدها 21 كلمة بالصيغة الفرنسية. |
| qaisariyah `fm.description` | 149 نقطة | الجملة الأولى + «Entrée gratuite.»؛ جملة المواعيد لا تتسع مع الأولى (الأصل العربي يجمعهما). |
| hamidiyah-souq `fm.answer` | 44 كلمة | سقط «إلى جانب سوق القيصرية وسوق الحرفيين» (في السؤال 2 والمتن p01). |
| hamidiyah-souq `fm.description` | 129 نقطة | الجملة الأولى وحدها؛ «معلم تراثي لا سوق عامل» لا تتسع. |
| women-souq `fm.answer` | 45 كلمة | سقط «أحد مشاهد التجارة الشعبية الحيّة في المدينة» (في المتن p02)، و«على طريق الملك عبدالعزيز» لم يكن في إجابة الأصل أصلاً. |
| women-souq `fm.description` | 126 نقطة | سقط موقع «سوق السويق» وجملة البضائع؛ بقي الحي والمواعيد. |
| craftsmen-souq `fm.answer` | 45 كلمة | سقط «دعماً للحرف اليدوية» و«فناء» و«متجراً للحرفيين» (صارت 112 boutiques) — كلها في المتن والسؤال 1. |
| palm-village `fm.answer` | 45 كلمة | سقط «حي محيرس» (في `fm.area` والمتن)؛ «متاجر التمور ومنتجاتها» صارت «boutiques de dattes»؛ «أجنحة الحرف اليدوية» صارت «artisanat». |
| palm-village `fm.description` | 129 نقطة | سقطت جملة التذاكر «Billets sur réservation, dès 10 SAR.» (تتجاوز 158 معها: 166). |
| palm-village `fm.offSeasonDescription` | 146 نقطة | مقطع حرفي من `summary_fr` حتى «de l’oasis» (بلا قائمة المرافق؛ الملخص كاملاً يتجاوز 158). الأصل العربي يضم القائمة. |
| palm-village `fm.seoTitle` | 52 نقطة | «Village des palmiers, Al-Mubarraz : billets et dates» — سقطت «بالأحساء» لا تتسع مع صياغة طبيعية. |

## (ب) قرار المالك المطبَّق: تنبيه زائر الجمعة للقيصرية (إضافة مقصودة)
الأصل العربي يقترح القيصرية صباحاً في ثلاثة مواضع بلا تنبيه: `fm.bestTime` و`fm.faq.3.a` و`body.p04` («الصباح أو المساء، فالمتاجر تغلق ظهراً» / «وأفضل أوقاته الصباح أو المساء»). طبّقت قرار المالك 2026-11-05 (STYLE §3) بالفعل لا بالمعلومة: أُلحقت بكلٍّ منها الجملة «Le vendredi, prévoyez votre visite en soirée.» بصيغة واحدة في المواضع الثلاثة. **علّة مصدر تُرفع:** العربية (وسائر اللغات) تقترح الصباح بلا تنبيه في هذه الحقول.

## (ج) ما استُشيرت فيه الإنجليزية
- «سوق السويق» ← رسم «Suwaiq» في body_en/answer_en تأكيداً لنقحرتي من العربية.
- «الإقط» ← en «aqit (dried yoghurt)» للرسم؛ الگلوس اخترته «lait caillé séché».
- «نائبه» في palm-village p06 ← en «Deputy Emir of the Eastern Province»، فكتبت «par son adjoint».
- لا تعارض عربي/إنجليزي يُذكر في هذه الدفعة.

## (د) glossary-requests (أعلام ومصطلحات ليست في المسرد)

| العربي | الصيغة المستعملة | الثقة | المصدر/الحجة |
|---|---|---|---|
| حي الرفعة (بلا جهة) | le quartier Al-Rifaa | مرجّح | قياس على `rifaa-north` (Al-Rifaa Nord/Sud) |
| طريق الملك عبدالعزيز | la route du Roi-Abdulaziz | مؤكد | ملاحظة المدخل `king-abdulaziz` نفسه («la route du Roi-Abdulaziz» لاسم الطريق) — يُقترح مدخلاً مستقلاً |
| سوق السويق | le souk Al-Suwaiq («l’ancien secteur du souk Al-Suwaiq») | مرجّح | نقحرة من «السويق» وتطابق en «Suwaiq»؛ أضفت Al- على قاعدة المسرد (3) |
| الإقط | l’aqit (gloss : lait caillé séché) | مرجّح | en «aqit (dried yoghurt)»؛ لا صيغة فرنسية مستقرة |
| الزري | fils « zari » | مرجّح | نقحرة؛ الأصل يشرحه بنفسه («المغطّاة بماء الذهب أو الفضة») فلا گلوس إضافي |
| بدويات | bédouines (صفة) | مؤكد | Larousse |
| قهوة شعبية | un café populaire | مرجّح | شعبي ← populaire (مدخل `women-souq`)؛ «café» هنا المقهى |
| مخبز تنور | une boulangerie au tannour | مرجّح | `tannour` + گلوس «four traditionnel» في المتن |
| ساحة للفعاليات | un espace pour les événements | مرجّح | — |
| أكاديمية لتعليم الحرف اليدوية | une académie de formation aux métiers artisanaux | مؤكد | حرفياً من `summary_fr` المعتمد للمعلم |
| شبكة المدن الإبداعية في اليونسكو | le Réseau des villes créatives de l’UNESCO | مؤكد | الاسم الفرنسي الرسمي للشبكة (أشار إليه مدخل `creative-ahsa-festival`) |
| صاحب السمو الملكي / صاحب السمو | Son Altesse royale le prince / Son Altesse le prince | مؤكد | البروتوكول الفرنسي (HRH/HH) |
| الأمير سعود بن نايف بن عبدالعزيز | le prince Saud bin Nayef bin Abdulaziz | مرجّح | «bin» لا «ben» (مدخل `abubakr-mosque`)؛ رسم en |
| الأمير سعود بن طلال بن بدر | le prince Saud bin Talal bin Badr | مرجّح | كذلك |
| الأمير سعود بن بندر بن عبدالعزيز | le prince Saud bin Bandar bin Abdulaziz | مرجّح | كذلك |
| أمير المنطقة الشرقية | l’émir de la Province orientale | مرجّح | `eastern-province` + «émir» (Larousse) |
| محافظ الأحساء | le gouverneur d’Al-Ahsa | مرجّح | `governorate` ← gouvernorat، فالمحافظ gouverneur |
| عام الحرف اليدوية 2025 | l’Année de l’artisanat 2025 | غير مؤكد | ترجمة بالقاعدة لـ«Year of Handicrafts 2025»؛ لم أتحقق من صيغة فرنسية رسمية لوزارة الثقافة |
| الأسر المنتجة | les familles productrices | غير مؤكد | مصطلح سعودي (أسر تنتج من بيوتها)؛ حرفي، قد يحتاج شرحاً («familles qui produisent à domicile») |
| المنتجات التحويلية (للتمور) | les produits dérivés | مرجّح | — |
| وكالة الأنباء السعودية | l’Agence de presse saoudienne | مرجّح | اسم خدمتها الفرنسية المتداول؛ لم أضف (SPA) |
| جريدة المدينة | le journal Al-Madina | مرجّح | على نسق `al-yaum` |
| صحيفة أحوال | le journal Ahwal | مرجّح | كذلك؛ «Ahwal» من رابط الموقع ahwal.sa |
| المركز الوطني للنخيل والتمور | le Centre national des palmiers et des dattes | غير مؤكد | ترجمة بالقاعدة؛ لا صيغة فرنسية رسمية معروفة (en الرسمي «National Center for Palms and Dates») |
| ساعات الزيارة / المنظّمون / الوضع الحالي (تسميات البطاقة) | Horaires / Organisateurs / Situation actuelle | مرجّح | «Horaires» من tm؛ و«المواعيد» في palm-village (تواريخ النسخة) ← «Dates» لأن «Horaires» محجوزة لساعات الزيارة في البطاقة نفسها (en: Dates / Hours) |
| مسار «تراثي» | traditionnel للسوق والمبنى؛ patrimonial لـ«معلم تراثي» | مرجّح | `women-souq` يحجز traditionnel لـ«تراثي» و`cat-market` «Souks traditionnels»؛ لكن «معلم تراثي» ← «site patrimonial» (حكم 5: معلم ← site، و«site traditionnel» غير طبيعية). كيكر الحميدية «Site patrimonial». للمدير إن أراد توحيداً آخر |
| سوق حرفي (كيكر) | Souk artisanal | مؤكد | — |

## (هـ) مواضع غموض واختيارات
- **«معلومات الزيارة»** (qaisariyah p04 بين «»): لم أجد في المخرجات المعتمدة الصيغة الفرنسية لعنوان البطاقة `det.visitInfo`، فكتبت «la fiche de visite ci-dessous» (مدخل `visit-card`) بلا تنصيص. إن اعتُمد عنوان فرنسي للبطاقة يُنصَّص هنا عند التكامل.
- **«ظهراً»** ← «en milieu de journée» (المتاجر تغلق وقت الظهيرة لا عند الثانية عشرة حرفياً).
- **«الوجاهة والمناسبات»** ← «porté par les notables et lors des grandes occasions»، مدمجة مع گلوس المسرد «manteau d’apparat traditionnel».
- **«بماء الذهب أو الفضة»** ← «recouverts d’or ou d’argent».
- **«التسوّق التراثي»** ← «le commerce traditionnel» (تجنباً لدخيل «shopping»، §8.17).
- **«محليّاتٌ وبدويات»** ← «locales et bédouines».
- **«ما الفرق بين التدشين والافتتاحين؟»** ← «le lancement et les deux inaugurations» (التدشين ديسمبر 2024، الافتتاحان 2025 و2026).
- **بنود القوائم في palm-village** (l07–l10): صيغت جملاً تامة بفاعل («Elle comptait… / réunissait… / proposait… / accueillait…») كي تقوم فقرةً مستقلة؛ وp06 خُتمت بنقطة بدل «ضمّت:» لأن الفعل انتقل إلى البنود. نصائح الزيارة (l17–l20) جمل أمرية تامة أصلاً، وأُسقط التشديد.
- **قسم «المصادر»** (palm-village h21 وl22–l26): نُقلت أسماء المصادر وعناوين أخبارها وتواريخها نصاً بلا عناوين URL، بانتظار قرار المدير (حذف القسم أو إبقاؤه).
- **الروابط المحذوفة من المتن**: hamidiyah p02 (مطعم شرق، بقي الاسم «le Sharq Restaurant» على مدخل المسرد)، palm-village p13 (نص الرابط أُدمج في الجملة)، p15 («via la page de réservation officielle»).
- **العملة**: أول ذكر في متن palm-village (p15) «10 riyals saoudiens (SAR)»، والحقول المقيّدة بـ«SAR».
- **«12 منتصف الليل»** ← «minuit»؛ ونطاق البطاقة «16 h – minuit».
- **«الحرف اليدوية المصنوعة من النخيل»** ← «artisanat à base de palmier».
- **حارس C88 (كتل إنجليزية)**: «Google Maps» (craftsmen faq.0.a) و«Sharq Restaurant» وأسماء الأمراء (palm-village) ترد في الصفحات الإنجليزية؛ هي داخل جمل فرنسية فلا تكوّن كتلة منفردة، لكن يُنبَّه إليها عند التكامل.

## (و) أخطاء محتملة في الأصل العربي (سُجّلت ولم تُصلح)
1. **qaisariyah**: اقتراح الصباح بلا تنبيه زائر الجمعة في `fm.bestTime` و`fm.faq.3.a` و`body.p04` (انظر ب).
2. **palm-village `fm.faq.2.a`**: «عبر صفحة تسجيل الأركان المرتبطة في هذه الصفحة» — لا رابط لتسجيل الأركان في المتن العربي المستخرج (الرابطان الوحيدان: صفحة الفعالية وصفحة الحجز). قد يكون الرابط في حقل خارج المتن؛ يُتحقق في التكامل.
3. **palm-village `body.p11` و`fm.faq.3.a`**: «متحف النخلة» مذكور في بنود النسخة الثانية في الجواب ضمن التعداد، وفي المتن ضمن «البرنامج» لا ضمن بنود القائمة — اتساق لا خطأ، يُذكر فقط.
4. **craftsmen-souq `fm.answer`/`practical`**: «يومياً 7:30 ص … إلا الأحد والاثنين من 7 ص، والجمعة من 2:30 م» — لا يُذكر أن الجمعة تنتهي منتصف الليل أيضاً؛ نُقل كما هو.
5. **women-souq `fm.answer`**: «وقد نفّذت أمانة الأحساء أعمال تطوير له» نُقلت «l’a réaménagé» (الأصل لا يحدد زمناً).
