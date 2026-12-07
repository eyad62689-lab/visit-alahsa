# p5-play-alwan-2 — ملاحظات المترجم

79 مفتاحاً. `fr-typo lint`: صفر خطأ، صفر تنبيه. المفردات نفسها في `p5-play-alwan-1` (dessin/tableau/photo d’origine/stylet/coloriage/nom).

## قرارات
- **`bookP`** تتبع العربية (حكم 7): لا جملة «Arabic edition with English titles». و«الثلاثون» بالحروف كالعربية ← `Les trente dessins`.
- **`bookMeta`**: `Fichier PDF · 37 pages · 5,8 Mo` — الفاصلة العشرية فرنسية و«ميغابايت» ← `Mo`؛ النقطة الوسطى هنا فاصل واجهة كالأصل لا كتابة شاملة.
- **الشرطة الطويلة** في `runtime.originalAlt` و`runtime.originalTitle` العربيتين (`{n} — …`) ممنوعة في الفرنسية ← `{n} : photo d’origine du site` / `{n} : photo d’origine`.
- **`runtime.by`** «تلوين: » ← `Coloriage : ` مع إبقاء المسافة الختامية (يُلحق بها اسم الطفل في الكود).
- **`clearH`** «نبدأ بألوان جديدة؟» بضمير المتكلم الجمع ← `Recommencer avec de nouvelles couleurs ?` (مصدر، تجنباً لـ`on`).
- **`exportReady`** «هوية زوروا الأحساء» ← `l’identité visuelle de Visit Al-Ahsa` (الإطار المرسوم على الصورة).
- **ألوان اللوحة:** ذهبي `Doré`، فستقي `Pistache`، رملي `Sable`، بني `Marron`، فحمي `Anthracite` (الاسم الفرنسي المألوف للون الفحمي؛ ثقة متوسطة).
- **`sourceLink`** «اكتشفها» ← `Découvrez-la` (الضمير يعود على ما في الصورة كما في العربية).
- **`welcomeBack`** «أهلًا بعودتك، أكمل ألوانك» ← `Bon retour, poursuivez votre coloriage`.
- النوائب `{c}` و`{n}` ورمز `#006e61` والرموز `✓` `×` `•` محفوظة حرفياً.

## الطول (حكم 9)
- يتجاوز الإنجليزية بأكثر من 30 %: `page.compare` (51/23، نص aria)، `page.clearH` (40/25)، `runtime.saveFailed` (59/34)، `runtime.changed` (41/26)، `runtime.start` (50/34)، `runtime.toolDesc.crayon` (44/31)، `runtime.toolDesc.fill` (44/34)، `page.childPlaceholder` (40/34 بعد الاختصار). وأحجام الأدوات (`Taille de la gomme`…) وأسماء ألوان قصيرة أطول بحكم اللغة. لم يُقس في الواجهة.

## الأصل
- لا خطأ ظاهر في العربية. (ملاحظة فقط: الإنجليزية `bookP` تزيد جملة لا أصل لها، و`page.optional` الإنجليزية بحرف صغير؛ تُبع ذلك بـ`facultatif`.)
