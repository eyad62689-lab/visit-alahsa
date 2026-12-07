# ملاحظات المترجم — p5-maps-mytrip (54 مفتاحاً)

## قرارات
- «معلم» ← `site` (المسرد attraction-generic)، و«lieu» حيث يلتبس بالموقع الإلكتروني: عدّاد المحفوظات `lieu(x) enregistré(s)`، و«قائمة معالم مُشارَكة» `Liste de lieux partagée`، اتساقاً مع `Mes lieux enregistrés` و`fav-add`. عنوان الخريطة `Carte des lieux d’Al-Ahsa` بحكم RULINGS.
- «الخريطة التضاريسية» ← `carte du relief` (حكم). «محطات» في `plan.routeLimit` ← `étapes` (حكم).
- `map.lead.a`: الكود يسبقه بالعدد («142 sites touristiques…»)؛ الجمع يصح لأن العدد كبير دائماً. الشرطة الطويلة في الأصل أُزيلت، والجملة أعيد بناؤها بلا نقطتين.
- `MapView@loc.pre`/`loc.link`: إن أُنشئت كتلة `loc.fr` فالكلمة `word` تُملأ من الكود بـ`lieu`/`lieux`؛ الجملة مبنية لتصح بعدها. «طرق الوصول» ← `les moyens d’accès` (الرابط إلى صفحة «Accès et déplacements»).
- السهم في `map.pop.view` قُلب إلى `→` لأن الفرنسية من اليسار (كما في الإنجليزية).
- صيغ العدّ الأربع (حكم 5): `savedOne` مفرد، والثلاث الأخرى `lieux enregistrés`. تنبيه: إن كان العدد 0 يأخذ خانة `savedSuffix` فسيظهر «0 lieux enregistrés» والفرنسية المعيارية «0 lieu enregistré» (منطق كود، لا ترجمة).
- «اضغط» ← `appuyez sur` / `sélectionnez` (يصلح للمس والنقر).
- «السعودية» ← `l’Arabie saoudite`؛ «المنطقة الشرقية» ← `la Province orientale` (المسرد) بلا الگلوس لأن الحقول قصيرة.
- `tmap.lead`: جبل القارة بلا گلوس «ou montagne Al-Qarah» لأنه وصف قصير يُستعمل أيضاً وصفاً للصفحة (لا متن).

## الطول (حكم 9 وقيود SEO)
- `meta.map.title` (53 محرفاً): أُسقطت «السياحية» ليبقى ≤ 60 (الصيغة الكاملة 63).
- `meta.map.desc` (155 بعدد ثلاثي الخانات): أُعيدت صياغة «موقع الأحساء على الخريطة: …» إلى «Al-Ahsa, oasis de la Province orientale…, et ses {n} sites sur une carte interactive»، و«ابحث بالاسم أو اختر فئة» ← «Cherchez par nom ou catégorie».
- `tmap.3d.on/off`: «العرض ثلاثي الأبعاد (3D)» ← `Vue 3D` / `Vue 2D` (الصيغة الكاملة تتجاوز الحد كثيراً؛ المعنى باقٍ).
- `tmap.gest.*`: أُسقط «استخدم» (التلميح فوق اللوحة)؛ المعنى باقٍ.
- تجاوزت الحد ولم أجد أقصر صحيحاً: `map.count` «Sites affichés» (14/7)، `map.empty` (رسالة لا زر)، `plan.eyebrow` «Votre propre liste»، `plan.clear` «Vider la liste»، `plan.shared.import` «Ajouter à mes lieux enregistrés» (الاسم المسردي يفرض الطول)، `plan.empty.h`، `map.title` (صيغة الحكم).

## أخطاء محتملة في الأصل
- لا شيء. (`TerrainMapView@seoCore` الإنجليزي في context.json مفتاح لا نص؛ ترجمتُ من العربية.)

## مصطلحات بلا مدخل في المسرد (ثقة)
- `carte classique` «الخريطة التقليدية» (مرجّح)، `Localiser` «أظهر على الخريطة» (مرجّح)، `les canaux officiels` «القنوات الرسمية» (مرجّح؛ مدخل official-channels خاص بـ«قنوات التواصل»).
