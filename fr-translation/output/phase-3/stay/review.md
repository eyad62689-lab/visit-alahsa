# مراجعة stay (المرحلة 3)

المراجع: مستقل (لم يترجم الدفعة). المقابلة بالعربية مفتاحاً مفتاحاً (82)، ثم قراءة عمياء للفرنسية وحدها.
فحص node بعد التعديل: المفاتيح وترتيبها مطابقان لـ`ar.json`، والنوائب `{x1}` `{x2}` محفوظة حرفياً، لا حرف عربي ولا شرطة طويلة ولا U+202F ولا ماركداون، و`normalizeFr` مطبَّق، و`lintFr` صفر خطأ وصفر تنبيه.
الأطوال: `StayView@pageTitle` 60 (بلا `{x1} {x2}`، الحد 30–60) · `StayView@description` 159 (الحد 110–160).

## التعديلات

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `stay:sunrise-chalets.blurb` | `Une cour avec pelouses et piscine, un coin salon ombragé et un foyer extérieur, assez spacieuse pour les sorties en famille.` | `Une cour assez spacieuse pour les sorties en famille, avec pelouses et piscine, un coin salon ombragé et un foyer extérieur.` | naturel · langue | «ساحة … تتسع للطلعات العائلية»: الصفة `spacieuse` بعيدة عن موصوفها بثلاثة بنود فتتعلّق قراءةً بـ`foyer`/`coin salon`. قرّبتها من `cour`؛ الوقائع الخمس باقية. |
| `stay:alkoot-heritage.body` (الفقرة 2، الجملة الأخيرة) | `De la porte de l’auberge, quelques pas mènent au Qasr Ibrahim, et environ un demi-kilomètre au souk Al-Qaisariyah et au souk Al-Fawaris` | `Depuis la porte de l’auberge, le Qasr Ibrahim est à quelques pas, et le souk Al-Qaisariyah et le souk Al-Fawaris à environ un demi-kilomètre` | naturel | «ومن باب النُزل خطواتٌ إلى قصر إبراهيم، ونحو نصف كيلومتر إلى سوق القيصرية وسوق الفوارس»: الفاعل المجازي «الخطوات تقود» ومسافة فاعلاً لفعل محذوف تحاكيان التركيب العربي (STYLE §9.2). المسافتان والمعالم الثلاثة كما هي. |

## ما أبقيته (بعد فحص)
- **گلوس «شاليه» `(villas de location privées)`** في `faqs.2.a`: مقبول بحكم المدير (الأصل «أغلبها بمسبح خاص»، ونبذة Lilas Chalets بلا مسبح)؛ لا مسبح مضاف.
- **أسماء المنشآت:** الثلاثة عشر بايتاً بايتاً كما في المسرد (`stay-*`) و`context.json`؛ لا نقحرة لشاليه بلا `name_en`.
- **`hôtel patrimonial`** لـ«نُزل تراثي» (المسرد `heritage-hotel`) و**`auberge`** لـ«نُزل» وحده: اتساق مقابل واحد (STYLE §9.8). مقبول.
- **`profil officiel`** (STYLE §8.15)، **`via la municipalité d’Al-Ahsa`** (عبر = قناة؛ المسرد `ahsa-municipality`)، و`Qasr Ibrahim, ou fort Ibrahim` (گلوس المسرد بـ`ou`، مرة في كل صفحة).
- **`coins salon en plein air` / `extérieur(s)`:** `en plein air` هي الصيغة الموحّدة لـ«جلسات خارجية»، و`extérieur` حيث يفرضها السياق: مقابلة `intérieurs` (Poinciana)، و«مظللة مكيّفة» (Lilas: `en plein air … climatisé` متناقضة)، والنص البديل. لا تنويع اعتباطي.
- **`tissages sadu (tissage bédouin traditionnel)`** في المتن، و`tissage sadu` بلا گلوس في النص البديل (sample-1 حكم 12). المسرد `sadu`.
- **`faqs.1.a` `en outre`:** تقابل واو الاستئناف التي تضيف واقعة ثانية؛ لا زيادة معنى.
- **`StayView@pageTitle`:** حذف «خاصة» وواو العطف موثّق في notes.md (حكم §7، والطول 60)؛ «المسبح الخاص» باقٍ في `faqs.2.*` والنبذات.
- **`StayDetailView.backLabel`** `Tous les hébergements` مطابق لـ`ui:det.allStays` (`Tous les hébergements →`) في دفعة ui-sections، و`indexName` `Où séjourner` على `nav-stay`.

## مرفوع لم يُحسم
- **علّة مصدر (اتساق، قائمة منذ الترجمة):** `pageTitle` العربي «شاليهات بمسابح خاصة» بإطلاق، و`faqs.2.a` «أغلبها»، ونبذة شاليهات ليلاس بلا مسبح. الفرنسية تتبع كل موضع.
- **للتكامل:** `faqs.1.linkText` يذكر `« Plage d’Al-Uqair »`؛ يطابَق مع `title_fr` النهائي لصفحة الشاطئ (المسرد `uqair-beach` = `la plage d’Al-Uqair`). و`StayView@stayAnswerAr` يلزمه `{x1}` اسم معدود فرنسي (`13 adresses`) و`{x2}` قائمة فرنسية بفاصل ` et ` أخير، إن فُتح الفرع للفرنسية.
- **طلبات المسرد:** أؤيدها كلها كما في notes.md. ملاحظة على `auberge`: في الفرنسية توحي بنُزل ريفي بسيط؛ مقبولة لأنها لا تقع إلا مقرونة بـ`hôtel patrimonial` في الصفحة نفسها، ولا بديل أدق بكلمة واحدة لا يصادم `hôtel patrimonial`.

## الحصيلة
2 تعديلان من 82 مفتاحاً: naturel 2 (أحدهما langue أيضاً).

## الدرجات (بعد التصحيح)
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9.5 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 9 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

لا ما يمنع 9؛ الحد الأدنى في المصطلحات لثقة «غير مؤكد» في نقحرة الأحياء (`Bani Ma’an`، `Al-Shira’ Sud`، `Suwaidrah`).
