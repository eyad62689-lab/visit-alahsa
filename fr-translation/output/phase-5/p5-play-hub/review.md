# مراجعة p5-play-hub (15 مفتاحاً) — المراجع اللغوي المستقل

المرجع: `prompts/02-reviseur.md`، STYLE.md، المسرد، `style/markers.json`، `phase-5/RULINGS.md`، وتوجيه مدير المشروع (`lieu(x)` للمعلم؛ مفردات أدوات التلوين على لعبة «ألوان الأحساء»).

## التصحيحات (5 مفاتيح)

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `play:page.seoDesc` | Quatre jeux gratuits sur navigateur font découvrir Al-Ahsa aux enfants : coloriage, paires de photos de sites, fusion de nombres et blocs, sans inscription. (156) | Quatre jeux gratuits en ligne, sans inscription, font découvrir Al-Ahsa aux enfants : coloriage, paires de photos de lieux, fusion de nombres et blocs. (151) | localisation (SEO) · terminologie | كان 156 > 155 (الحد صلب). «sur navigateur» ← «en ligne» (ألعاب الموقع تعمل في المتصفح، فالعبارة صادقة)، و«sites» ← «lieux». الوقائع الباقية: أربع، مجانية، بلا تسجيل، للأطفال، تلوين، مطابقة صور المعالم، دمج الأرقام، الكتل. أُسقط «ترتيب» من «ترتيب الكتل» كما في نسخة المترجم |
| `play:page.lead` | La progression est enregistrée sur votre appareil uniquement. | La progression n’est enregistrée que sur votre appareil. | naturel | «uniquement» في آخر الجملة ترتيب إنجليزي؛ «ne… que» هي الصيغة الفرنسية لـ«وحده» |
| `play:page.games.alwan.1` | …sur les sites, la nature…, avec crayon de couleur, crayon de cire et aquarelle, et le dessin enregistré au nom de l’enfant. | …sur les lieux, la nature…, avec crayon de bois, craie grasse et aquarelle ; chaque dessin s’enregistre au nom de l’enfant. | terminologie (اتساق) · langue | (1) `lieux` بتوجيه المدير. (2) أسماء الأدوات على اللعبة (انظر أدناه). (3) «et le dessin enregistré au nom de l’enfant» عبارة معلّقة بلا فعل بعد تعداد؛ «وحفظ اللوحة باسم الطفل» ميزة، فصارت جملة بفعل |
| `play:page.games.explorer.1` | associez les photos des sites | associez les photos des lieux | terminologie | توجيه المدير |
| `play:page.games.blocks.1` | …et récolter les tampons de 12 sites… | …et collectionner les tampons de 12 lieux… | terminologie | (1) `lieux`. (2) «تجمع أختام» هنا و«اجمع أختام» في `explorer.1`: الفعل العربي واحد فالمقابل واحد (STYLE §9.8). «collectionner» لا «récolter» (الحصاد) |

## مفردات أدوات التلوين: إلى أي صيغة وحّدت

قرأت `p5-play-alwan-1/fr.rev.json` و`p5-play-alwan-2/fr.rev.json` (موجودان؛ مراجعتهما الموازية). الصيغ المعتمدة هناك:
- «خشبي»: الزر `Crayon`، والوصف `Crayon de bois · grain fin`.
- «شمعي»: الزر والوصف `Craie grasse` (غيّرها مراجع alwan من «Cire / Crayon de cire»).
- «مائي»: `Aquarelle`.

وحّدت الوصف على صيغ الوصف (`runtime.toolDesc.*`) لأنها أسماء كاملة تصلح في جملة: **crayon de bois, craie grasse et aquarelle**. لم أُدخل «feutre» (ماركر) لأن العربي هنا يعدّد ثلاث أدوات فقط.
تنبيه: مراجع alwan دوّن البديل `Crayon de cire` إن فضّله المدير. إن عُدل عن `Craie grasse` هناك فيلزم تعديل هذا المفتاح معه.

## ما فحصته وأبقيته

- `seoTitle` (56 ≤ 60): أُسقط «من معالم الواحة» (كما في الإنجليزية)، ولا يدّعي شيئاً كاذباً. الأنواع الثلاثة (تلوين، ذاكرة، 2048) مطابقة.
- أسماء الألعاب الأربع، و`Jeux de découverte` (المسرد `foot-play`)، و`tampons`، و`passeport de l’explorateur`، و`mode Classique`، و`étapes`: على الحكم.
- `play:page.play` «Jouez maintenant»: دعوة، فهي أمر vous (STYLE §1). يتجاوز حد حكم 9 (16/8) ولا أقصر يحمل «الآن». أبقيته وأرفعه.
- `play:page.lead` «chaque image provient de Visit Al-Ahsa»: «من «زوروا الأحساء»» = اسم الموقع على المسرد (`site-name`) بلا تنصيص. سليم.
- `merge.1`: «ست محطات… ثلاثة مستويات صعوبة… بلا مؤقّت» كلها حاضرة.
- `blocks.1` «jouez sans objectif précis en mode Classique»: على العربية «بلا هدف محدد» (لا «high score» الإنجليزية). سليم.
- الأرقام 30، 12، ثلاثة، ست، 2048: مطابقة.
- علامات النص المولَّد: لا شيء. التعداد الرباعي في `alwan.1` (معالم، طبيعة، حرف، ثمار) من الأصل.

## ما رفعته ولم أحسمه
1. «Craie grasse» مقابل «Crayon de cire»: تابع لقرار المدير في alwan (أعلاه).
2. `play:page.play` يتجاوز حد الطول (حكم 9)؛ يُقاس في التكامل.

## أخطاء الأصل العربي
لا شيء.

## الدرجات (بعد التصحيح)

| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 9 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

لا شيء يمنعه من 9. الهشاشة الوحيدة اعتماد مفردات الأدوات على مراجعة موازية لم تُعتمد بعد.

`fr-typo fix` ثم `lint`: 0 خطأ، 0 تنبيه.
