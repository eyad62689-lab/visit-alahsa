# data-stores — ملاحظات المترجم

- المفاتيح: 158 (مطابقة لـ`ar.json` عدداً وترتيباً، بلا قيمة فارغة ولا حرف عربي). النوائب `{n}` `{name}` `{x1}` محفوظة.
- الطول: `stores:seo.title_tag` = 39 نقطة ترميز (30–60)؛ `stores:seo.meta_description` = 150 (110–160).
- الطباعة طُبِّعت بـ`normalizeFr` من `tools/fr-typo.mjs` على `fr.json` وحده؛ `lint phase-3` بلا أي مخالفة في هذه الدفعة.

## (أ) أسماء المتاجر والمنصات
- **الأسماء:** حرفياً من `context.json → en` (الاسم اللاتيني المعلن، rulings §8)، والسكربت يتحقق من التطابق بايتاً بايتاً في المفاتيح الـ39. **تنبيه للمراجع:** كثير منها يبدو ترجمة إنجليزية من الموقع لا اسماً تستعمله المنشأة نفسها (Hajar Orchards Dates Factory، Al-Ahsa Gifts، Al-Ahsa Roses، Wahat Al-Ahsa Coffee Roasters، Mohammed Al-Qattan Shops…)، وقيود الدفعة (`constraints.md`) تقول «يُنقحر ما لم يكن للمتجر اسم لاتيني يستعمله بنفسه». اتبعتُ §8 لأن الأحكام تعلو، ولم أتحقق من مواقع المتاجر. إن رأى المدير النقحرة فالمرشّحات بثقة «غير مؤكد».
- **المنصات:** سلة ← `Salla`، زد ← `Zid`، موقع مستقل ← `Site indépendant`، إنستجرام ← `Instagram`، «سلة (عبر دليل «محلي»)» ← `Salla (via l’annuaire « Mahally »)` (رسم Mahally من الإنجليزية: مرجّح).

## (ب) «الحساوي» خارج الأعلام المعتمدة ← `d’Al-Ahsa` (علّة مصدر، rulings §8)
| المفتاح | العربي | الفرنسي |
|---|---|---|
| store-03 | تمر الرزيز الحساوي / الحلويات الحساوية | la datte Razeez d’Al-Ahsa / les douceurs d’Al-Ahsa |
| store-04 | كيكة التمر الحساوية | gâteau aux dattes d’Al-Ahsa |
| store-06 | «قلة» و«شنة» ابن زيد الحساويتين | la « Qulla » et la « Shanna » Ibn Zaid d’Al-Ahsa |
| store-11 | السمسم الحساوي | sésame d’Al-Ahsa |
| store-24 | الحلوى الحساوية | douceurs d’Al-Ahsa |

أبقيتُ `Hasawi` في المعتمد بالمسرد: riz Hasawi، bisht Hasawi، iqal Hasawi (مدخل `iqal`)، citron vert Hasawi. واسم العلامة `Lomi Hasawi` كما هو.

## (ج) اختيارات تحتاج نظراً
- **اللومي الحساوي** ← `le citron vert Hasawi séché` (store-04، store-26، faq.6). الحكم §2 يجعل «اللومي/الليمون الحساوي» `citron vert Hasawi`، وأضفتُ `séché` لأن «اللومي» هو الليمون المجفف بگلوس المسرد نفسه (`lomi` = citron vert séché)؛ بدونها يُفهم بيع ليمون طازج. اللومي المجرد ← `le lomi`، وگلوسه `(citron vert séché)` عند أول ورود (store-08). «اللومي المجفف» (store-23) ← `lomi séché`.
- **الگلوسات عند أول ورود:** maamoul (petit gâteau fourré)، riz Hasawi (riz local cultivé à Al-Ahsa)، bishts (manteaux d’apparat traditionnels)، iqal (cordon noir qui maintient le keffieh)، majboos (riz épicé à la viande)، faturan (résine)، yusr (corail noir). الأخيران من الإنجليزية: الأصل العربي بلا شرح.
- **faq.0:** «الأرز الحساوي الأحمر» ← `le riz Hasawi rouge`: الأصل يذكر اللون صراحةً، فلم أطبّق منع `riz rouge` في حكم العينة 8 (ذاك عن الگلوس).
- **«authentique/véritable» (مقيّدتان بمرة):** `authentiques` في الوصف التعريفي وحده، `véritables` في السؤال faq.1.q وحده؛ «الأصلية» في faq.1.a ← `d’origine`، و«أصيل» في faq.6/faq.8 ← `fidèle à la tradition` / `originales`.
- **faq.4 «الاتفاقية الاقتصادية الخليجية»** ← `l’accord économique entre les pays du golfe Arabique` (تجنّباً لـ«le Golfe» مجرداً؛ الاسم الرسمي «Accord économique unifié» للمجلس لم يذكره الأصل).
- **«يُنصح»** في faq.4 وfaq.7 ← أمر بـvous (`Consultez…`، `Gardez-les de préférence…`) بدل السجل الإداري (STYLE §8.18).

## (د) glossary-requests
| العربي | الفرنسي المستعمل | الثقة | المصدر |
|---|---|---|---|
| المعمول | le maamoul (petit gâteau fourré) | مرجّح | اللفظ الشائع في الفرنسية (pâtisserie levantine) |
| حلقوم التمر | le loukoum aux dattes | مرجّح | Larousse: loukoum |
| الصقعي / السكري / العجوة / الحليبي / الغر | les dattes Saqai / Sukkari / Ajwa / Halibi / Ghar | مرجّح (الغر: غير مؤكد) | رسم الإنجليزية في context، على قاعدة أسماء الأصناف (مدخل `khalas`) |
| المشالح (المشلح) | les mashalih (autre nom de ces manteaux) | مرجّح | رسم الإنجليزية + الأصل يقرن «بشوتاً ومشالح» |
| الزري | le fil « zari » | مرجّح | سابقة المتن الفرنسي المعتمد («fils « zari » recouverts d’or ou d’argent») |
| السبح / المسابيح | le chapelet (de prière) | مرجّح | لا مقابل فرنسي آخر شائع؛ «misbaha» مرشّح بديل |
| المرعز | le poil de chèvre | غير مؤكد | الإنجليزية goat hair؛ المرعز صوف الماعز الناعم |
| الوبر | le poil de chameau | مرجّح | الإنجليزية camel hair |
| دهن العود | l’huile de oud | مرجّح | |
| عطارة | une boutique d’épices et d’herbes | مرجّح | الإنجليزية spice and herb shop |
| محمصة | une brûlerie | مؤكد | Larousse |
| معبوج | maaboj | غير مؤكد | رسم الإنجليزية؛ لم أعرف مدلوله فلم أشرحه |
| شعبيات | « shaabiyat » | غير مؤكد | رسم الإنجليزية؛ المدلول غامض (أصناف شعبية؟) |
| قلة / شنة (منتجا ابن زيد) | « Qulla » / « Shanna » | غير مؤكد | رسم الإنجليزية؛ الأصل يضعهما بين «» |
| دليل «محلي» | l’annuaire « Mahally » | مرجّح | رسم الإنجليزية |
| المركز الوطني للنخيل والتمور | le Centre national des palmiers et des dattes | غير مؤكد | ترجمة بالقاعدة؛ لم أجد صيغة فرنسية رسمية |
| قائمة اليونسكو للتراث الثقافي غير المادي | la liste du patrimoine culturel immatériel de l’UNESCO | مرجّح | الاسم الرسمي الكامل «Liste représentative du patrimoine culturel immatériel de l’humanité» ولم يذكره الأصل |
| التوزيعات | petits cadeaux pour les invités | مرجّح | الإنجليزية party favours |

## (هـ) مواضع الغموض (استُشيرت الإنجليزية)
- **store-09 «منتجات الليمون»:** ليمون مطلق بلا «حساوي» ← `citron` (الإنجليزية lemon). في الأحساء «الليمون» غالباً الليمون الأخضر؛ لم أفترض.
- **store-24 «مندوب خاص»:** الإنجليزية representative؛ ترجمتُ `un livreur attitré` لأن السياق توصيل داخل الأحساء. غير مؤكد.
- **store-30 «مستلزمات استقبال المواليد والطباعة الحرارية»:** لا يتضح أهي مستلزمات للطباعة أم خدمة طباعة؛ أبقيتُ الالتباس (`des fournitures pour l’accueil des nouveau-nés et l’impression thermique`).
- **store-34 «مفارش طاولات»:** الإنجليزية table runners؛ اخترتُ `nappes` (المعنى الأعم للمفرش). تعارض طفيف يُسجَّل.
- **store-11 «ورزيز يدوي»:** نطاق «يدوي» (الرزيز وحده أم الثلاثة) غامض في الأصل، وبقي غامضاً بالفرنسية.
- **store-18 «الوبر والصوف الطبيعي»:** جعلتُ «الطبيعي» للاثنين (`naturels`) كالإنجليزية.
- **faq.2 «يُحاك يدوياً… خيوط الزري»:** الإنجليزية hand-embroidered؛ ترجمتُ `cousu à la main` (يُحاك = يُخاط/يُنسج) والجملة التالية تذكر التطريز كما في الأصل.

## (و) أخطاء أو علل محتملة في الأصل (تُرجمت كما هي)
- علل «الحساوي» الخمس في (ب).
- **faq.2:** «البشت عموماً مدرج في قائمة اليونسكو للتراث الثقافي غير المادي منذ عام 2025» واقعة لم أتحقق منها؛ تستحق مراجعة الحقائق.
- **faq.4:** «تستفيد هذه المتاجر من الاتفاقية الاقتصادية الخليجية» و**faq.9:** «تُعبأ المنتجات وفق معايير المركز الوطني للنخيل والتمور» دعويان عامتان على كل المتاجر بلا سند ظاهر.
- **faq.0 وfaq.1:** «المتاجر الموثقة… أصالة مضمونة» و«منصات معتمدة» تتعارض في الدلالة مع إخلاء المسؤولية `ui:stores.disclaimer` («هذا الدليل تعريفي…»).
- **faq.6:** «يُجفف الليمون تحت أشعة الشمس» (اللومي يُسلق عادةً قبل التجفيف) — لا أصلحه.
- رسم الأسماء العربية: «مشالح محمد الامير» (بلا همزة)، «التاجره» و«أسواق الجباره» (هاء بدل تاء مربوطة)، «خرز و فرز» (مسافة) — لا أثر له في الفرنسية لأن الأسماء من الإنجليزية.
