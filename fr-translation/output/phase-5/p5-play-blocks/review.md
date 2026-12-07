# مراجعة — p5-play-blocks (53 مفتاحاً)

المراجع مستقل عن المترجم. المرجع: `02-reviseur.md`، `STYLE.md`، المسرد، `markers.json`، `RULINGS.md` (المرحلة 5).

## التصحيحات (6)

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `copy.description` | Disposez les blocs pour effacer rangées et colonnes et collecter les tampons de 12 sites en mode Voyage, ou tentez d’améliorer votre score en mode Classique. Vous pouvez jouer hors ligne. (187) | Effacez rangées et colonnes avec les blocs, gagnez les tampons de 12 lieux en mode Voyage ou améliorez votre score en mode Classique. Jouable hors ligne. (153) | localisation · terminologie | حدّ الوصف ≤ 155. بقيت الوقائع كلها (المحو، 12 ختماً، النمطان، اللعب دون اتصال)؛ سقط «حاول» (تخفيف لا واقعة) و«رتّب» دخل في «avec les blocs». `sites` ← `lieux`: الوصف يُقرأ في نتائج البحث فـ«12 sites» تُفهم مواقع إلكترونية (حكم المرحلة 4، مدخل `attraction-generic`). |
| `blocksManifest:description` | (نص الوصف القديم، 187) | النص نفسه المعدَّل أعلاه (153) | localisation | يبقى مطابقاً لـ`copy.description` كما في الأصل العربي. |
| `blocksManifest:short_name` | Blocs de l’oasis (16) | Blocs oasis (11) | localisation | توصية ≤ 12 محرفاً تحت أيقونة الهاتف؛ الصيغة بقرار مدير المشروع. `name` يبقى `Blocs de l’oasis`. |
| `copy.complete` | Site découvert | Lieu découvert | terminologie | «اكتشفت المعلم»؛ مواءمة مع الزر المجاور `Découvrez le lieu` (`copy.visit`) داخل اللعبة. |
| `copy.restart` | … Le niveau a recommencé. | … Le niveau recommence. | naturel | «بدأ المستوى من جديد» إشعار لحظي؛ الماضي المركّب ثقيل ويوحي بأن الإعادة سابقة. |
| `copy.clearedBoard` | Tous les blocs effacés (22) | Grille vidée (12) | localisation | «مُحيت كل الكتل» = خلت اللوحة؛ المعنى قائم والطول ضمن الإنجليزية («Board cleared»، 13). و`grille` مقابل «اللوحة» في الدفعة كلها. |

بعد التصحيح: `fr-typo fix` ثم `lint` ← 0 خطأ، 0 تنبيه (5 حقول طُبِّعت).

## «site» في الدفعة
لم يبقَ `site` في الدفعة: `copy.description` و`manifest:description` و`copy.complete` صارت `lieux/Lieu`، و`copy.visit` كان `lieu` أصلاً. اللعبة متسقة على `lieu`.

## ما فحصته وأبقيته
- `Record` لـ«أفضل نتيجة» (حكم المدير، كما في الدمج 2048)، و`Score` لـ«النتيجة».
- `grille` لـ«اللوحة» و`plateau de pièces` لـ«صينية القطع» (حكم)، و`case` لـ«خلية»، و`rangées`/`lignes` تفريقاً بين «الصفوف» و«الخطوط»: اختيار المترجم سليم ومتسق.
- `copy.seoTitle` (57) «casse-tête et voyage à travers Al-Ahsa» لـ«لعبة ألغاز في رحلة عبر الأحساء»: العطف بـ«et» يبسّط العلاقة لكنه لا يقول باطلاً؛ البدائل الأدق تتجاوز 60. أبقيته.
- النائبان `{shape}` و`{x1}` حرفياً؛ `{x1}` بين 3 و10 فالجمع `cases` صحيح دائماً. أسماء الأشكال بحرف صغير لأنها تُدرج بعد النقطتين.
- `copy.keyboard`: `Entrée`/`Espace`/`Échap` أسماء المفاتيح على لوحات المفاتيح الفرنسية؛ المدى `1–3` كما في الأصل.
- `Remplie`/`Vide` مؤنثان مطابقان لـ`case`؛ `Verrouillé` مذكر يصحّ للختم والمستوى.
- `Rejouez` أمر بـvous لدعوة الزائر (STYLE §1).
- الرقم 12 والـ3 قطع و8×8 مطابقة.

## الطول
- `seoTitle` = 57 (≤ 60)، `description` = 153 (≤ 155)، `manifest:description` = 153، `short_name` = 11 (≤ 12).
- **لم يُختصر** (يتجاوز الإنجليزية بأكثر من 30 % ولا أقصر طبيعياً بلا إسقاط):
  - `copy.reset` `Réinitialiser la progression` (28/14): `Remettre à zéro` يُسقط «التقدم»، و`Effacer la progression` لا يوفّر ما يُذكر.
  - `copy.over` `Partie terminée` (15/9): `Fin de partie` (13) لا يكسب إلا محرفين، فأبقيت اختيار المترجم.
  - `copy.board` (نص aria، «8 صفوف و8 أعمدة» كاملة)، `copy.passport` (صيغة الحكم)، `copy.tray` (صيغة الحكم)، `copy.two` `Deux lignes`، `copy.shapes.zigzag` `ligne en zigzag` (aria).

## مرفوع بلا حسم
- `p5-play-hub` (خارج هذه الدفعة) يقول `récolter les tampons de 12 sites`؛ أوصي بمواءمته مع `lieux` في التكامل.
- لا أخطاء في الأصل العربي.

## الدرجات (بعد التصحيح)
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 9 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

ما يمنع أكثر من 9: عنوان SEO يعطف «casse-tête et voyage» بدل علاقة «لعبة في رحلة»، وتسميات قليلة أطول من حيّزها.
