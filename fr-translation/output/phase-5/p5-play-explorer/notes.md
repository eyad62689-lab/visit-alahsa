# ملاحظات — p5-play-explorer (80 مفتاحاً)

## القرارات
- اسم اللعبة `Le Petit Explorateur d’Al-Ahsa`، و«جواز المستكشف» `passeport de l’explorateur`، و«ختم/أختام» `tampon/tampons` (أحكام المرحلة 5).
- عناوين البطاقات تسميات منفردة بلا أداة (حكم 2): `Souk Al-Qaisariyah`، `Lac Al-Asfar`، `Mosquée Jawatha`، `Dattes Khalas`؛ وفي المتن بأداة المسرد (`le lac Al-Asfar`، `la mosquée Jawatha`، `le Jabal Al-Qarah`).
- «الرطب» `dattes fraîches` (مدخل p3g-dattes-fraiches)، و«تمره» `dattes mûres`. «الخلاص من أصناف النخيل» ← `Khalas est l’une des variétés de palmiers dattiers` (اسم الصنف بلا أداة).
- «معلم/المعالم» `site/sites` (المسرد attraction-generic، وبه يكتب مركز الألعاب).
- «سوق تراثي» `souk patrimonial` (على مدخل p3-site-patrimonial). «في الإسلام» `de l’islam`.
- «المكتشفة / المحاولات» ← `Découvertes / Essais`؛ «أفضل نتيجة» في سطر التشغيل ← `Record` (كما في لعبة الدمج، وللطول).
- «جولة جديدة» `Nouvelle partie`، «اكتملت جولتك» `Vous avez terminé votre partie`.
- «اجمع أختام جوازك» ← `Tamponnez votre passeport` (بدل «Collectez les tampons de votre passeport» للطول؛ المعنى قائم).
- «على مهلك، لا يوجد وقت محدد» ← `Prenez votre temps, la partie n’a pas de durée limite`.
- «تنتظرك حكاية أخرى» ← `une autre histoire vous attend` (في الأصل «تنتظرك»، ليست خاتمة مضافة).
- النقطة الوسطى `·` في `eyebrow` و`runtime.bestLabel` فاصل بصري من الأصل لا كتابة شاملة؛ أُبقيت، والفحص لم يعترض.
- العلامة المائية `explorer:runtime.wmAr` ليست في هذه الحزمة (خارج العدّ) وتبقى عربية بحكم 10.

## الإنجليزية (استشارة)
- لم تُستشر إلا للطول. الإنجليزية تخالف العربية في `page.lead` و`page.playTitle` و`page.passportIntro` و`page.galleryTitle/galleryDesc` و`page.beyondTitle` و`runtime.galleryTag`: اتُّبعت العربية.

## الطول
- `page.seoTitle` (60 محرفاً): حُذف «بصور المعالم» ليبقى العنوان ≤ 60؛ الصيغة `Le Petit Explorateur d’Al-Ahsa : jeu de mémoire pour enfants`.
- `page.seoDesc` = 219 محرفاً (> 158): الأصل العربي يعدّ ست وقائع (مجانية، للأطفال، ثلاثة مستويات، ثلاثة معالم مسمّاة وغيرها، حكاية كل معلم، أختام الجواز)؛ لم يُحذف منها شيء. يُقرَّر في المراجعة: إما قبول الطول أو حذف «وغيرها» و«حكاية كل معلم».
- تتجاوز الإنجليزية بأكثر من 30 % (لا حلّ أقصر صحيح): `page.restart`/`runtime.restart` `Nouvelle partie` (15/9)، `page.passport` (26/17، صيغة الحكم)، `page.tipTitle` `Le conseil de Bulbul` (20/12)، `runtime.matched` `Paire trouvée` (13/7)، `runtime.cardBackHint` `Appuyez pour voir` (17/13)، `page.keepExploring` `Continuez à explorer` (20/14)، `runtime.stampAdded` (35/20). الرسائل الأطول (`pairFound`، `tryAgain`، `beyondTitle`، `galleryTitle`) نصوص حالة لا أزرار.

## غير مؤكد
- `Dattes Khalas` عنواناً منفرداً (المسرد `la datte Khalas`): ثقة متوسطة.
- `Mémoire d’Al-Ahsa` لـ«ذاكرة الأحساء» (فئة البطاقة): ثقة متوسطة.

## أخطاء الأصل
- لا شيء.
