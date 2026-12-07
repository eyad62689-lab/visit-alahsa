# p5-play-alwan-1 — ملاحظات المترجم

79 مفتاحاً. `fr-typo lint`: صفر خطأ، صفر تنبيه. مفردات موحّدة مع `p5-play-alwan-2`.

## قرارات
- **المفردات الثابتة للعبة:** رسمة = `dessin`، لوحة (عمل الطفل) = `tableau`، الصورة الأصلية = `la photo d’origine`، القلم = `stylet`، تلوين = `coloriage`، معالم = `lieux` (حكم المرحلة 4)، حرف = `artisanat`، اسم الطفل = `nom` (لا `prénom`).
- **عناوين الرسوم** تسميات منفردة بلا أداة (حكم 2): `Souk Al-Qaisariyah`، `Mosquée Jawatha`، `École Amiriah`، `Palais Sahood`، `Lac Al-Asfar`، `Datte Khalas/Shishi/Barhi` بحرف كبير أول.
- **مترجمة بالمعنى بلا مدخل (حكم 2):** `Palmiers de l’oasis`، `Canaux de l’oasis`، `Fruits du lomi`، `Premières dattes fraîches`، و«تضاريس جبل القارة» ← `Reliefs du Jabal Al-Qarah` (ثقة متوسطة).
- **خوص الأحساء** ← `Vannerie en feuilles de palmier d’Al-Ahsa` (مدخل `khoos`). الإنجليزية «Palm-frond baskets» تقول «سلال» والعربية «خوص»؛ اتُّبعت العربية.
- **اللومي الأحسائي** ← `Lomi d’Al-Ahsa` بلا «(Bin Zuhairi)» لأن العربية لا تذكره، وبلا گلوس لأنه تسمية قصيرة (STYLE §5).
- **الأترنج** و**التوت الأحسائي** و**الكنار** بصيغ المسرد كاملة بأقواسها: `Cédrat (atranj)`، `Mûre d’Al-Ahsa (fruit du mûrier)`، `Kanar (nabk)`. «الكنار» و«البمبر» في العربية بلا «الأحسائي» فلم تُضف `d’Al-Ahsa` (الإنجليزية تضيف Hasawi لـbambar).
- **أدوات الرسم** تسميات قصيرة على صفة المادة كالعربية: خشبي `Bois`، شمعي `Cire`، ماركر `Feutre`، مائي `Aquarelle`، تعبئة `Remplir`، ممحاة `Gomme`، تحريك `Déplacer`؛ والوصف الكامل (`Crayon de bois`، `Crayon de cire`…) في `toolDesc` بالدفعة 2.
- أزرار الإجراء بالمصدر (`Voir l’original`، `Enregistrer mon tableau ↓`، `Annuler`، `Rétablir`)، والدعوة بالأمر (`Choisissez votre histoire`، `Coloriez et découvrez`).

## أسماء غير مؤكدة
- **سفسيف الرزيز** ← `Datte Razeez « safsif »` — ثقة منخفضة (حكم 3). بُني على مدخلَي `razeez` و`p3g-le-safsif` (غير مؤكد). يُرفع للمالك.
- **الرمان السواري** ← `Grenade Sawari` — ثقة منخفضة (حكم 3). تنبيه: المسرد `ahsa-pomegranate` يكتب «Suwari» والحكم «Sawari»؛ اتُّبع الحكم. يُرفع للمالك.
- **البمبر** ← `Bambar` — المسرد «غير مؤكد».
- **الكنار** ← `Kanar (nabk)` — المسرد «غير مؤكد».

## الطول (حكم 9 وSTYLE §7)
- `alwan:page.seoTitle` = 61 محرفاً (الحد 60 للنواة): `Couleurs d’Al-Ahsa : lieux de l’oasis à colorier pour enfants`. لم يُختصر لأن الاختصار يُسقط «للأطفال» أو «معالم».
- `alwan:page.seoDesc` = 240 محرفاً (الحد 155): العربية نفسها طويلة (نحو 150 محرفاً عربياً بعناصر كثيرة)، والإنجليزية أسقطت «مع الصورة الأصلية». لم يُحذف شيء؛ يحتاج قرار اختصار.
- يتجاوز الإنجليزية بأكثر من 30 %: `art.baskets` (41/18)، `art.mulberry` (32/15)، `art.raziz` (23/13)، `page.save` (25/17)، و`page.statusStart` (50/34). وأسماء الرسوم الطويلة تُضغط أفقياً عند التصدير على canvas (INVENTORY) — لم تُقس. الكلمات القصيرة (`Annuler`، `Remplir`، `Ajuster`) أطول من نظيرها الإنجليزي بحكم اللغة.

## الأصل
- لا خطأ ظاهر في العربية.
