# مراجعة — p5-play-explorer (80 مفتاحاً)

المراجع مستقل عن المترجم. المرجع: `02-reviseur.md`، `STYLE.md`، المسرد، `markers.json`، `RULINGS.md` (المرحلة 5).

## التصحيحات (7)

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `places.qasr-ibrahim.fact` | se dresse Qasr Ibrahim | se dresse **le** Qasr Ibrahim | terminologie | المسرد `qasr-ibrahim`: «في الجملة: le Qasr Ibrahim». العنوان المنفرد يبقى بلا أداة (حكم 2). |
| `page.seoDesc` | (219 محرفاً) … du Jabal Al-Qarah, de Qasr Ibrahim, du souk Al-Qaisariyah et d’autres sites, découvrez leur histoire et tamponnez le passeport de l’explorateur. | Jeu de mémoire gratuit en 3 niveaux pour enfants : associez les photos du Jabal Al-Qarah, du Qasr Ibrahim et d’autres lieux, et tamponnez votre passeport. (154) | localisation | حدّ الوصف ≤ 155. حُذف من الحقل المكثّف: «سوق القيصرية» (يدخل في «d’autres lieux»)، و«اكتشف حكاية كل معلم»، و«de l’explorateur»؛ كلها باقية في متن الصفحة. لا واقعة كاذبة. `du Qasr Ibrahim` بأداة المسرد، و`sites` ← `lieux` (حكم «lieu» حيث تُقرأ site موقعاً إلكترونياً). «trois» ← «3» للطول (الرقم وارد في الصفحة: `3 niveaux de découverte`). |
| `page.startHelp` | Au départ, les cartes seront mélangées puis retournées. | Dès que vous commencerez, les cartes seront mélangées puis retournées. | naturel | «عند البدء» = عند ضغطك البدء؛ «Au départ» تُقرأ «في الأصل/من البداية» فتلتبس. |
| `page.tipTitle` | Le conseil de Bulbul (20) | Conseil de Bulbul (17) | localisation | تسمية قصيرة (الإنجليزية 12): الأقصر الطبيعي بلا إسقاط معنى. |
| `page.beyondTitle` | … et continuez en explorant. | … et continuez en explorant | typo | عنوان: لا نقطة في آخره (STYLE §1). |
| `page.beyondDesc` | Découvrez les sites et préparez… | Découvrez les **lieux** et préparez… | terminologie | «تعرّف على المعالم» بجوار زر `Découvrez Visit Al-Ahsa`: `les sites` تُقرأ مواقع إلكترونية. حكم المرحلة 4 (`carte des lieux`) ومدخل `attraction-generic` («في جملة تذكر الموقع الإلكتروني يُستعمل lieu»). وبه تتسق اللعبة مع `seoDesc`. |
| `runtime.pairFound` | Excellent ! Nouvelle paire trouvée. | Excellent ! Vous avez trouvé une nouvelle paire. | fidélité | «اكتشفتَ زوجاً جديداً» مخاطبة؛ المخاطبة لا تسقط (STYLE §9.6). |

بعد التصحيح: `fr-typo fix` ثم `lint` ← 0 خطأ، 0 تنبيه (12 حقلاً طُبِّع: مسافات غير منقسمة).

## «site» في الدفعة
لم يبقَ في الدفعة أي `site` بمعنى المعلم (الموضعان كانا `seoDesc` و`beyondDesc`، وصارا `lieux`). اسم الجنس في البطاقات `souk`/`lac`/`mosquée` من المسرد.

## ما فحصته وأبقيته
- **عناوين البطاقات:** `Jabal Al-Qarah`، `Qasr Ibrahim`، `Souk Al-Qaisariyah`، `Lac Al-Asfar`، `Mosquée Jawatha` نواة المسرد بلا أداة (حكم 2). `Dattes Khalas` صحيح: الأصل جمع «تمور الخلاص»، والمسرد (`khalas`) ينصّ على «les dattes Khalas» جمعاً.
- **گلوس أول ورود** (`ou montagne Al-Qarah`، `ou fort Ibrahim`): لم يُضف في نصوص البطاقات؛ هي نصوص لعب قصيرة مقيّدة الطول (حكم 9 للمرحلة 5، وحكم 12 للمرحلة 3: لا گلوس في التسميات القصيرة). أرفعه لمدير المشروع إن رأى البطاقات متناً.
- **الأرقام والنوائب:** 3/4/6 أزواج، «أكثر من قرنين»، «الست» ← `six` مطابقة. لا نوائب في الدفعة.
- `Record · essais :` لـ«أفضل نتيجة · محاولات:» مقبول (كما في الدمج 2048). النقطة الوسطى فاصل بصري من الأصل لا كتابة شاملة.
- `lakeTeaser` «une autre histoire vous attend»: في الأصل «تنتظرك حكاية أخرى»، ليست خاتمة مضافة؛ الفحص لم يعترض.
- `souk patrimonial` لـ«سوق تراثي»: على مدخل `p3-site-patrimonial`؛ تركيب غير مألوف قليلاً لكنه صحيح، أبقيته.
- `Mémoire d’Al-Ahsa` لـ«ذاكرة الأحساء» (فئة التراث): حرفي وسليم ويُفهم.
- `collectStamps` «Tamponnez votre passeport» لـ«اجمع أختام جوازك»: المعنى قائم وأقصر.
- `Khalas est l’une des variétés de palmiers dattiers réputées d’Al-Ahsa`: «من أصناف النخيل المشهورة في الأحساء» بلا تفضيل مضاف.
- الإنجليزية تخالف العربية في `lead` و`playTitle` و`passportIntro` و`galleryTitle/Desc` و`beyondTitle` و`galleryTag`: الفرنسية تتبع العربية، صحيح.

## الطول
- `seoTitle` = 60 (≤ 60)، `seoDesc` = 154 (≤ 155).
- **لم يُختصر** (تتجاوز الإنجليزية بأكثر من 30 % ولا أقصر طبيعياً بلا إسقاط):
  - `page.restart`/`runtime.restart` `Nouvelle partie` (15/9): التسمية المعيارية في ألعاب الفرنسية.
  - `page.passport` `Passeport de l’explorateur` (26/17): صيغة الحكم.
  - `runtime.matched` `Paire trouvée` (13/7): `Associée` أقصر لكن لا أعرف موضع النص (حالة بطاقة أم إشعار)، فأبقيت الأوضح.
  - `runtime.cardBackHint` `Appuyez pour voir` (17/13).
  - `page.keepExploring`/`runtime.keepExploring` `Continuez à explorer` (20/14): `Explorez encore` تحوّل «واصل» إلى «أعد».
  - `runtime.stampAdded` `Nouveau tampon dans votre passeport` (35/20): أي اختصار يُسقط «جديد» أو «الجواز».
  - `page.levels.2.0` `Ambassadeur de l’oasis` (22/16): لا مقابل أقصر لـ«سفير الواحة».

## مرفوع بلا حسم
- `p5-play-hub` (خارج هذه الدفعة) يكتب `paires de photos de sites` و`tampons de 12 sites`؛ لا أمسّه، وأوصي بمواءمته مع `lieux` في التكامل.
- لا أخطاء في الأصل العربي.

## الدرجات (بعد التصحيح)
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 8.5 |
| المصطلحات واتساقها | 9 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

ما يمنع الطبيعية من 9: بضع تسميات أطول من حيّزها (أعلاه)، و«souk patrimonial» و«Pas identiques…» مقبولتان لا أكثر.
