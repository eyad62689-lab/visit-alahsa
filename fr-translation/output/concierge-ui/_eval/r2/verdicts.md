# أحكام التقييم الأعمى r2 — concierge-ui

المقيّم: وكيل أعمى جديد (قرأ `pack.md` وحده؛ الحزمة بلا قائمة «choix imposés»). الدرجة: advisor 8.8 · trip 8.7 · المتوسط **8.75/10** (العتبة 8.5). لا خطأ كبير. الرد كاملاً في `evaluator.md`. التطبيق بـ`apply-r2.mjs`، وما طُبّق هنا لم يُقيَّم ثانية.

| # | المفتاح | المقترح | الحكم | السبب |
|---|---|---|---|---|
| A1 | advisor.stPlace | dans les cartes ← sur la carte | مرفوض | يقلب حكم r1 بلا دليل جديد (STYLE §9.1)؛ مرفوع علّة مصدر |
| A2 | advisor.notice | العودة إلى signalé avec sa source | مرفوض | يقلب حكم r1 |
| A3 | صيغ «خارج الموقع» | صيغتان على الأكثر | مرفوض | الوسم والحالة `hors du site`، و`externe` لـ«خارجي»؛ الباقي نثر جملة |
| A4 | advisor.extLink | كبيرة | مرفوض | كما في r1 |
| A5 | advisor.chip4 | séjour | مرفوض | كما في r1 |
| A6 | advisor.notice | تصريح الفاعل | لا إجراء | غير معدود خطأً |
| T1 | trip.empty | votre programme s’affichera | مرفوض | `il` بعد `un voyage :` واضح، وتكرار `programme` اعترض عليه r1 |
| T2 | trip.up / down | Avancer / Reculer l’étape | مقبول | الأقصر، وصيغة أقرّها المراجع |
| T3 | trip.verify | organisme concerné | مرفوع | علّة مصدر («الجهة») |
| T4 | trip.verify | tarifs / avant de partir | مرفوض | `tarifs` = «رسوم» في الموقع؛ «قبل الذهاب» = `avant de vous y rendre` |
| T5 | trip.save / saved | تنصيص | مرفوض | كما في r1 |
| T6 | trip.card | Vous avez un programme de voyage préparé par Bulbul. | مقبول | يحفظ «لديك» ويتفادى `voyage organisé` |
| T7 | «رتّب» | فعل واحد | مقبول | `préparer` في `chip4` و`trip.empty` أيضاً |
| T8 | trip.clearAsk / stored | Le programme | مرفوض | كما في r1 |
