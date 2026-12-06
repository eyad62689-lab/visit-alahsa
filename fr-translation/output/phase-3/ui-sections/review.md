# مراجعة ui-sections (المرحلة 3)

المراجع: مستقل (لم يترجم الدفعة). المقابلة بالعربية مفتاحاً مفتاحاً (48)، ثم قراءة عمياء للفرنسية وحدها.
فحص node بعد التعديل: المفاتيح وترتيبها مطابقان لـ`ar.json`، والنوائب `{n}` `{op}` `{x1}` `{x2}` محفوظة حرفياً، لا حرف عربي ولا شرطة طويلة ولا U+202F، و`normalizeFr` مطبَّق، و`lintFr` صفر خطأ وصفر تنبيه.
الأطوال (نقاط ترميز، `{n}` ثلاثة محارف): `meta.attractions.title` 57 · `meta.leisure.title` 58 · `meta.attractions.desc` 157 · `meta.leisure.desc` 154. كلها في حدودها.

## التعديلات

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `ui:det.fromPlace` | `Sur place` | `Photos du lieu` | fidélité · localisation | المفتاح عنوان `h2` لمعرض الصور في صفحة المعلم حين لا يحمل المعلم `galleryTitle_fr` (`src/components/views/DetailView.astro` س 61 و370). «من المكان» = صور من المكان نفسه؛ `Sur place` عنواناً فوق معرض تُقرأ «معلومات في الموقع» لا «صور». السوابق كلها تصرّح بالصور: de `Fotos vom Ort`، ru `Фотографии этого места`، tr `Mekândan fotoğraflar`، ur، zh `实地照片`. «المكان» ← `lieu` لا `site` (sample-1 حكم 5 يحجز `site` لـ«معلم»). |
| `ui:det.verifyNote` | `○ Information provisoire, à confirmer avant validation.` | `○ Information provisoire, à vérifier avant de vous y fier.` | fidélité | حكم المدير: «قبل الاعتماد» = اعتماد الزائر على المعلومة (الإنجليزية «before relying on it»، والروسية على المعنى نفسه). `avant validation` تُقرأ إجراءً تحريرياً داخلياً موجّهاً للزائر. المخاطبة بـvous على STYLE §1. |
| `ui:meta.attractions.desc` | `… des grottes du Jabal Al-Qarah et du Qasr Ibrahim à la mosquée Jawatha et Al-Uqair : …` | `… du Qasr Ibrahim et des grottes du Jabal Al-Qarah à la mosquée Jawatha et à Al-Uqair : …` | langue · fidélité | «من كهوف جبل القارة وقصر إبراهيم»: الصيغة الأولى تُقرأ «grottes … du Qasr Ibrahim» (كهوف لقصر إبراهيم) لاشتراك المضاف. قدّمت القصر لرفع اللبس بلا زيادة ولا حذف، وكرّرت `à` قبل العلم الثاني في طرف الغاية (`à la mosquée Jawatha et à Al-Uqair`). الطول 157. |

## ما أبقيته (بعد فحص)
- **تسميات البطاقة §1:** `det.visitInfo` = `Fiche de visite`، `det.openMaps` = `Ouvrir dans Google Maps ↗`، و«المواعيد والرسوم» = `horaires et tarifs` في `det.hoursNotice` و`seoBenefits:hours-fees`. مطابقة لـ§1 حرفياً، ولما في attr-01…06/fr.rev.json (`Horaires`، `Tarifs`، `« Ouvrir dans Google Maps »`، `la fiche de visite`)، ولا تعارض في كتلة `fr` بـ`src/i18n/ui.ts` (لا مفاتيح `det.*` فيها بعد).
- **`det.hoursNotice` + `.op`:** القالب يقسم عند `{op}` ويضع `l’exploitant` نصاً أو رابطاً (`DetailView.astro` س 211–212)؛ `auprès de l’exploitant` سليمة في الحالتين. وشرط ظهور السطر يقرأ `p.label` العربي (س 210) فيعمل في الفرنسية بلا تغيير.
- **`det.photo` = `photo`:** القالب الفرنسي يركّب `${title} : photo 1` (فرع `fr ? ' :'` موجود في س 373)؛ الحرف الصغير صحيح.
- **`det.area` = `Secteur`**، **`det.bestTime` = `Meilleur moment`**: مقبولان (`Emplacement` محجوزة لـ«الموقع» في stay/dining).
- **`det.report`:** `Signalez-la-nous` صيغة أمر صحيحة، والمخاطبة في «لاحظتَ» باقية. لا يعارض مدخل `report-error` (عبارة أخرى).
- **`list.countLead` / `list.top` / `topSep`:** `{n} sites` بالجمع آمن (العدد أكثر من مئة)، و`Les principaux :` يتبعه أسماء بلا أداة: سليم. الفاصل الأخير `' et '` يحتاج فرعاً في الكود (انظر «للتكامل»).
- **`list2.lead`:** `chargé d’histoire` لـ«العريقة» مقبولة؛ الأفعال الثلاثة باقية ثلاثة.
- **`meta.leisure.title`:** `guide achats et balades` مختصرة لكنها عرف عناوين فرنسي (حذف §7 موثّق في notes.md)؛ البديل الكامل يتجاوز 60.
- **`meta.leisure.desc`:** `goûtez à ses richesses`: الضمير يعود إلى `l’oasis` (= الأحساء هنا)، وصيغة `aux richesses d’Al-Ahsa` تبلغ 162 > 160. أبقيتها.
- **`distance:under` = `moins de 1 km`:** مقبولة (لا إدغام قبل رقم).
- **`det.nearby.d`:** `Des sites proches d’ici` سليمة؛ لا تعديل تفضيلي.

## مرفوع لم يُحسم
- لا علّة مصدر عربي جديدة في هذه الدفعة.
- **طلبات المسرد:** أؤيد `Fiche de visite`، `l’exploitant`، `Secteur`، `Meilleur moment`، `Poursuivez votre journée`، `à vol d’oiseau`، `Souks et parcs`، `Marchés de producteurs et marchés quotidiens`. **أعترض على `Sur place`** لـ«من المكان» وأقترح `Photos du lieu` (السبب أعلاه، الثقة «مرجّح»).

## للتكامل
- `AttractionsView.astro` س 86 (`topSep`): لا فرع `fr`؛ الفرنسية الآن تقع في `n > 2 ? ', and ' : ' and '`. يلزم `fr ? ' et '` للبند الأخير بلا فاصلة تسلسلية.
- `AttractionsView@heroLead`: `{x1}` يلزمه اسم معدود فرنسي (`12 lieux`)، و`{x2}` قائمة فرنسية بفاصل ` et ` أخير (كما في notes.md).
- `seoBenefits`: توسيع `BenefitLang` بـ`fr` وشروط الدليل (`label_fr`/`value_fr`). القيم بحرف صغير بعد النقطتين؛ إن كان القالب يكبّر أول حرف فلا أثر.
- `det.nearDining.*`: الكتلة ar/en فقط في القالب اليوم (تعليق س 218–220)؛ الترجمة جاهزة إن فُتحت.

## الحصيلة
3 تعديلات من 48 مفتاحاً: fidélité 2 · langue 1 · localisation 1 (متداخلة في مفتاح واحد).

## الدرجات (بعد التصحيح)
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 8.5 |
| المصطلحات واتساقها | 9 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

ما يمنع 9 في الطبيعية: عنوانا SEO وأوصافهما مضغوطة بالحد (`guide achats et balades`، `avec carte`)، وهو ثمن الطول المقيس لا خطأ.
