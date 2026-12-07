# مراجعة p5-maps-mytrip (54 مفتاحاً) — المراجع اللغوي المستقل

المرجع: `prompts/02-reviseur.md`، STYLE.md، المسرد، `style/markers.json`، `phase-5/RULINGS.md`، وتوجيه مدير المشروع: المعلم السياحي `lieu(x)` حيث تُقرأ `site` موقعاً إلكترونياً، و`site` للموقع الإلكتروني أو «site du patrimoine mondial» وحدهما.

## التصحيحات (15 مفتاحاً)

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `ui:map.lead.a` | sites touristiques… sélectionnez un site… | lieux touristiques… sélectionnez un lieu… | terminologie | توجيه المدير (حكم المرحلة 4). الجملة يسبقها العدد في القالب («142 sites touristiques» تُقرأ «142 موقعاً إلكترونياً سياحياً»). وتعليق الكود نفسه في `MapView.astro`: الخريطة تعدّ أماكن (أسواق ومنتزهات ومزارع) لا معالم بالمعنى الضيّق |
| `ui:map.search.ph` | Rechercher un site… | Rechercher un lieu… | terminologie | توجيه المدير. انظر «ما رفعته» أدناه، فهو يخالف سابقة المرحلة 2 المدوّنة في مدخل `attraction-generic` |
| `ui:map.filter.aria` | Filtrer les sites par catégorie | Filtrer les lieux par catégorie | terminologie | اتساق |
| `ui:map.count` | Sites affichés | Lieux affichés | terminologie | اتساق (الطول نفسه) |
| `ui:map.list.aria` | Liste des sites affichés sur la carte | Liste des lieux affichés sur la carte | terminologie | اتساق |
| `ui:meta.map.title` | … : sites, musées et fermes | … : lieux, musées et fermes | terminologie | اتساق. الطول 53 ≤ 60 |
| `ui:meta.map.desc` | et ses {n} sites sur une carte interactive | et ses {n} lieux sur une carte interactive | terminologie | اتساق. 155 محرفاً بعدد ثلاثي الخانات (عند الحد تماماً) |
| `ui:tmap.lead` | l’étendue des palmiers… chaque site à sa place | l’étendue de la palmeraie… chaque lieu à sa place | naturel · terminologie | «امتداد النخيل»: «l’étendue des palmiers» تتعثّر؛ المتلازمة «l’étendue de la palmeraie» (palmeraie مباحة خارج ادعاء «أكبر واحة»). وهذا المفتاح وصف SEO للصفحة (`TerrainMapView.astro`): 149 محرفاً |
| `ui:tmap.howto` | à côté d’un site | à côté d’un lieu | terminologie | اتساق |
| `ui:tmap.list.title` | Tous les sites sur la carte | Tous les lieux sur la carte | terminologie | اتساق |
| `TerrainMapView@seoCore` | Carte du relief d’Al-Ahsa : Jabal Al-Qarah, palmiers et sables (62) | Carte du relief d’Al-Ahsa : Jabal Al-Qarah, palmiers, sables (60) | localisation (SEO) | المفتاح نواة عنوان التبويب (`seoCore` + الفاصل + اسم الموقع) فحدّه 60؛ المترجم لم يقسه. أسقطت «et» وحدها، والعناصر الثلاثة «جبل القارة والنخيل والرمال» باقية. لم أختصر «Jabal Al-Qarah» إلى «Al-Qarah» لأنها اسم القرية أيضاً |
| `ui:plan.lead` | Les sites… Classez-les, et obtenez… | Les lieux… Ordonnez-les et obtenez… | terminologie · langue · naturel | «رتّبها» = ترتيب التسلسل (الصفحة تعيد ترتيب المحطات)؛ «classer» تحتمل التصنيف. والفاصلة قبل «et» في فعلين قصيرين غير فرنسية |
| `ui:plan.routeLimit` | les 10 premiers sites de votre liste | les 10 premiers lieux de votre liste | terminologie | اتساق |
| `ui:plan.empty.d` | Parcourez les sites | Parcourez les lieux | terminologie | اتساق |
| `ui:plan.empty.browse` | Parcourir les sites | Parcourir les lieux | terminologie | اتساق |

## نقاط المدير: ما حسمته

- **`lieu(x)`**: لم يبقَ `site` للمعلم في الدفعة. لا ورود لـ`site` بمعنى الموقع الإلكتروني ولا لـ«site du patrimoine mondial» فيها.
- **الاختصار في SEO**: `meta.map.title` يسقط «السياحية» (الصيغة الكاملة 63 > 60)، ولا يدّعي شيئاً كاذباً. `meta.map.desc` يسقط «موقع الأحساء على الخريطة» صدراً، ويبقى أن الأحساء واحة في المنطقة الشرقية من السعودية، وعدد المعالم، والخريطة التفاعلية، والبحث بالاسم أو الفئة، وفتح البطاقة. لا واقعة زائدة ولا كاذبة. ملاحظة: الحد 155 يُبلغ بالضبط حين يكون العدد ثلاثي الخانات (142 حالياً)؛ عدد رباعي الخانات سيتجاوزه بمحرف.
- **الاختصار في غير SEO**:
  - `tmap.gest.*`: إسقاط «استخدم» لا يُسقط معلومة: المفتاح (Ctrl / ⌘ / إصبعان) والفعل (تكبير / تحريك) والهدف (الخريطة) باقية، والتلميح يظهر فوق الخريطة عند المحاولة فيُفهم أمراً. الصيغة الكاملة «Utilisez…» تتجاوز حدّ حكم 9 (+39 % إلى +45 %). أبقيتها.
  - `tmap.3d.on/off`: «Vue 3D» و«Vue 2D»: «ثلاثي الأبعاد/المسطّح» محمولة في 3D/2D، وهما زرّا تبديل متقابلان. أبقيتهما.
- **`les canaux officiels`** (`plan.printNote`، «القنوات الرسمية»): أبقيته. مدخل المسرد `official-channels` لـ«قنوات التواصل/الاتصال الرسمية»، والأصل هنا بلا «التواصل»؛ فـ`canaux de contact officiels` تضيف ما ليس في العربية. و«vérifiez-les auprès des canaux officiels» سليمة.
- **`Carte classique`** (`tmap.classic`، «الخريطة التقليدية»): أبقيته. الزر يعيد إلى الخريطة المسطحة العادية مقابل التضاريسية؛ «traditionnelle» كانت ستوحي بخرائط تراثية.
- **`Localiser`** (`tmap.locate`، «أظهر على الخريطة»): أبقيته. فعل واجهة بالمصدر (STYLE §1)، ومعناه «تحديد موضع الشيء على الخريطة»، وزرّه بجانب اسم المعلم فلا يلتبس بتحديد موقع المستخدم (زر ذلك «Ma position sur la carte» في الصفحة الأخرى). و`tmap.howto` يشرح الزر صراحةً («pour l’afficher sur la carte»). البديل «Voir sur la carte» أوضح لكنه يتجاوز حد حكم 9 (+55 %).
- **الأسهم**: `map.pop.view` «←» قُلب إلى «→» للقراءة من اليسار: صحيح. و`plan.location` «↗» (رابط خارجي) لا يُقلب: صحيح.
- **صيغ العدّ (حكم 5)**: `savedOne` مفرد «lieu enregistré»، و`savedTwo`/`savedFew`/`savedSuffix` جمع واحد «lieux enregistrés»: مطابقة. ملاحظة المترجم عن الصفر صحيحة: `PlanView.astro` يعرض `savedSuffix` افتراضياً بجانب `0`، فيظهر «0 lieux enregistrés»، والفرنسية المعيارية «0 lieu enregistré». هذا منطق كود (`Intl.PluralRules('fr')` يعيد `one` للصفر إن مُرّر)، لا ترجمة. أرفعه للتكامل.

## ما فحصته وأبقيته

- الأرقام (10 محطات، 10 معالم) والنوائب `{n}` سليمة. `MapView@loc.pre` يصح بعد «{n} lieu/lieux» وينتهي بمسافة قبل الرابط «les moyens d’accès».
- `map.title` و`plan.title` و`plan.shared.*` و`plan.waText` على المسرد/الحكم (`Carte des lieux d’Al-Ahsa`، `Mes lieux enregistrés`، `Enregistrer ce lieu`). و`carte du relief` على الحكم.
- `la Province orientale` و`l’Arabie saoudite` على المسرد. ويرد «d’Arabie saoudite» في `meta.map.desc` و«de l’Arabie saoudite» في `loc.pre`، وكلاهما صحيح، ولم أوحّدهما لأن الوصف عند حدّه.
- الأزرار: إجراء واجهة بالمصدر (`Vider la liste`، `Retirer`، `Imprimer la liste`، `Voir la carte`)؛ والدعوات في المتن بأمر vous. متسقة.
- `plan.eyebrow` «Votre propre liste»: سليمة؛ «Votre liste personnelle» أطبع قليلاً، لكنه ذوق ويطيل الشارة، فلم أغيّرها.
- `plan.routeLimit` «accepte 10 étapes par itinéraire»: كما في العربية «تقبل 10 محطات» (لم أضف «jusqu’à»).
- علامات النص المولَّد: لا شيء. `tmap.lead` يعدّد أربعة كما في الأصل.

## ما رفعته ولم أحسمه

1. **تعارض بين توجيه المدير والمسرد في `map.search.ph`**: مدخل `attraction-generic` يدوّن سابقة المرحلة 2 (r2): «Rechercher un site…» تبقى `site` ورُفض اعتراض المقيّمين بـ«lieu». طبّقت توجيه المدير الصريح لهذه الدفعات. يلزم تحديث ملاحظة المدخل، أو التنبيه على أن صندوق بحث الموقع العام (search.placeholder) يبقى على «site» بخلاف بحث الخريطة.
2. **الصفر في عدّاد المحفوظات** (أعلاه): للتكامل.
3. **`meta.map.desc` عند الحد**: 155 بعدد ثلاثي الخانات. إن جاوز عدد المعالم 999 يلزم اختصار.

## أخطاء الأصل العربي
لا شيء.

## الدرجات (بعد التصحيح)

| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 8.5 |
| المصطلحات واتساقها | 9 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

ما يمنع 9 في الطبيعية: تلميحات الإيماءات بلا فعل (`Ctrl + molette pour…`) وهي اقتصاد واجهة مقبول لا أسلوب جملة، و«Votre propre liste» أقرب إلى الترجمة من الصياغة الأصيلة.

`fr-typo fix` ثم `lint`: 0 خطأ، 0 تنبيه.
