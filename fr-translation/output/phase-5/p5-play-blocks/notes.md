# ملاحظات — p5-play-blocks (53 مفتاحاً)

## القرارات
- اسم اللعبة `Blocs de l’oasis`؛ «جواز الرحلة» `Passeport de voyage`؛ «نمط الرحلة/الكلاسيكي» `mode Voyage / mode Classique` (وزرّا الاختيار تحت «Mode de jeu»: `Voyage` و`Classique`)؛ «صينية القطع» `plateau de pièces` (أحكام المرحلة 5).
- «اللوحة» ← `grille` (لا `plateau`) حتى لا تلتبس بـ«صينية القطع» التي فرض الحكم لها `plateau`. «خلية» ← `case`.
- «الصفوف» `rangées` و«الخطوط» `lignes` تفريقاً بين الكلمتين العربيتين.
- «النتيجة» `Score`؛ «أفضل نتيجة» `Record` (كما في لعبة الدمج).
- «معلم» `site` (المسرد)، إلا زر `copy.visit` «اكتشف المعلم» ← `Découvrez le lieu`: «Découvrez le site» تُقرأ «اكتشف الموقع الإلكتروني» (ملاحظة مدخل attraction-generic).
- `copy.keyboard`: «Esc» ← `Échap` (اسم المفتاح على لوحات المفاتيح الفرنسية؛ لا إنجليزية في النص)، «الإدخال/المسافة» ← `Entrée / Espace`. المدى `1–3` كما في الأصل.
- أسماء الأشكال بحرف صغير لأنها تُدرج بعد النقطتين في `{shape}`.
- `copy.piece.0/1/tpl`: `Pièce d’une case / de deux cases / de {x1} cases : {shape}`؛ النائبان `{x1}` و`{shape}` حرفياً (`{x1}` من 3 إلى 10 فالجمع صحيح دائماً).
- `blocksManifest:*` تطابق `copy.title` و`copy.description`.

## الإنجليزية (استشارة)
- للطول فقط. الإنجليزية تقول «Both work offline» و«Visit this landmark's page»؛ اتُّبعت العربية («يمكنك اللعب دون اتصال»، «اكتشف المعلم»).

## الطول
- `blocksManifest:short_name` `Blocs de l’oasis` = 16 محرفاً؛ قد يُقتطع تحت الأيقونة على بعض الهواتف (التوصية ≤ 12). لا صيغة أقصر بلا إسقاط؛ يُقرَّر في التكامل.
- تتجاوز الإنجليزية بأكثر من 30 %: `copy.board` (نص aria، «8 صفوف و8 أعمدة» كاملة)، `copy.passport` (صيغة الحكم)، `copy.reset` `Réinitialiser la progression` (28/14)، `copy.tray` (صيغة الحكم)، `copy.over` `Partie terminée`، `copy.clearedBoard` `Tous les blocs effacés`، `copy.two` `Deux lignes`، `copy.shapes.zigzag` `ligne en zigzag` (aria). الأزرار الضيقة (`mode/journey/classic/sound/help`) ضمن الحد.
- `copy.seoTitle` 57 محرفاً (≤ 60): «لعبة ألغاز في رحلة عبر الأحساء» ← `casse-tête et voyage à travers Al-Ahsa`.
- `copy.description` 187 محرفاً (> 158) بلا حذف.

## غير مؤكد
- `grille` للوحة و`Record` لأفضل نتيجة: ثقة عالية لكنها خيار مترجم يُراجَع مع لعبة الدمج.
- `casse-tête` لـ«لعبة ألغاز»: ثقة متوسطة.

## أخطاء الأصل
- لا شيء.
