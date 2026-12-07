# أحكام التقييم الأعمى r1 — concierge-ui

المقيّم: وكيل أعمى (قرأ `pack.md` وحده). الدرجة: advisor 8.5 · trip 8.5 · المتوسط **8.5/10**. الرد كاملاً في `evaluator.md`. كل مقترح قوبل بالعربية قبل الحكم؛ التطبيق بـ`apply-r1.mjs`.

| # | المفتاح | المقترح | الحكم | السبب |
|---|---|---|---|---|
| A1 | advisor.stPlace | sur la carte ← dans les cartes | مقبول | «الخرائط» جمع، و`la carte` تلتبس بخريطة اللوحة |
| A2 | advisor.chip4 | voyage ← séjour | مرفوض | «رحلة» = `voyage` في المسرد والموقع كله |
| A3 | advisor.reduced | ni distances ← ni calcul des distances | مقبول | تصريح بلا واقعة زائدة («يحسب المسافة») |
| A4 | advisor.reduced | pour le moment ← actuellement | مقبول | «الآن» |
| A5 | advisor.notice | signalé avec sa source ← accompagné de la mention de sa source | مقبول | «موسوماً بمصدره» |
| A6 | advisor.stPlan | Organisation ← Préparation | مقبول | أخف وأقصر |
| A7 | advisor.extLink | Lien externe بكبيرة | مرفوض | نص لقارئ الشاشة يلي رابطاً |
| T1 | trip.card (كبرى) | organisé par Bulbul ← Bulbul vous a préparé… | مقبول | `voyage organisé` عبارة جامدة |
| T2 | trip.title / cardOpen | Carnet de voyage | مرفوض | يوميات سفر؛ العربية نفسها تفرّق «اللوحة» من «الخطة» |
| T3 | trip.empty | : il s’affichera ici | مقبول | |
| T4 | trip.up / down | Déplacer l’étape plus tôt / plus tard | مقبول | (أُعيد عنه في r2) |
| T5 | trip.google | hors circulation en temps réel | مقبول | |
| T6 | trip.verify | provenant de… / organisme | مقبول جزئياً | الصياغة نعم؛ `établissement` باقية ومرفوعة علّة مصدر |
| T7 | trip.save / saved | « Mes lieux enregistrés » بتنصيص | مرفوض | العربية بلا تنصيص، و`saved` بضمير `vos`؛ سابقة `plan.shared.import` |
| T8 | trip.clearAsk | Le programme | مرفوض | حكم المراجع: `le programme` بجوار `navigateur` يُقرأ برنامجاً حاسوبياً |
| T9 | trip.book | Réservation : page de l’établissement | مقبول | أقصر |
| T10 | trip.drive / leg / mins | مسافة غير منقسمة قبل الوحدة | مقبول | STYLE §4 |
