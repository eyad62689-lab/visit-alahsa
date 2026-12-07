# concierge-ui — سجل الدفعة والقرارات (2026-12-07)

42 مفتاح واجهة (`advisor.*` تسعة، `trip.*` ثلاثة وثلاثون) من `docs/concierge/ui-strings.source.json`، من العربية مباشرة.
المخرج: `strings.json` (42 مفتاحاً بلا بادئة) = `final.json` (بالبادئة `ui:`). لم يُمسّ `src/` ولا `tools/` ولا `netlify/`، ولا التزام ولا بناء.

## المراحل المنفَّذة
| # | المرحلة | الملفات | النتيجة |
|---|---|---|---|
| 1 | المترجم (`prompts/01-traducteur.md`) | `ar.json` · `fr.json` · `context.json` · `notes.md` | 42 مفتاحاً |
| 2 | مراجع مستقل (وكيل آخر، `prompts/02-reviseur.md`) | `fr.rev.json` · `review.md` | 3 تصحيحات (naturel)؛ درجاته 9.5/9/9/9/9.5/9.5 |
| 3 | `fr-typo fix` ثم `lint` | `final.json` | 0 خطأ، 0 تنبيه |
| 4 | تقييم أعمى r1 (وكيل لا يرى إلا الأزواج وموجّه `eval-externe.md`) | `_eval/r1/` | 8.5/10 |
| 5 | أحكام r1 وتطبيقها | `_eval/r1/verdicts.md` · `apply-r1.mjs` | 12 تعديلاً + مسافة غير منقسمة قبل الوحدة |
| 6 | تقييم أعمى r2 (وكيل جديد، الحزمة نفسها بلا أي قائمة «choix imposés») | `_eval/r2/` | 8.75/10 |
| 7 | أحكام r2 وتطبيقها | `_eval/r2/verdicts.md` · `apply-r2.mjs` | 5 مفاتيح؛ `lint` 0 خطأ |

## حدّ هذه الدفعة (يُقرأ قبل الاعتماد)
- المقيّمان الأعميان **وكيلان داخليان** بموجّه `eval-externe.md`، لا المقيّمون الخارجيون الثلاثة (ChatGPT · Gemini · Le Chat) الذين تُشترط درجتهم عند **بوابة مرحلة أو عينة** (PLAN §3 خطوة 6). لذلك لم تُكتب الدرجات في `memory/scores.csv`؛ هي في `scores.csv` هنا.
- حزمة r2 بلا قائمة «choix imposés»: محاولة إضافتها رُفضت آلياً، فقُيِّم النص بلا توجيه.
- تعديلات r2 الخمسة طُبّقت **بعد** آخر تقييم ولم تُقيَّم ثانية؛ كل منها مقترح المقيّم نفسه أو عودة إلى صيغة أقرّها المراجع.
- لم يُقَس عرض الأزرار في اللوحة (400 بكسل) لأن البناء خارج المهمة: الأطول `trip.save` (54 محرفاً)، `trip.saved` (56)، `advisor.chip4` (36)، `advisor.stPlan` (35).

## قرارات المسرد (طلبان، أقرّهما المراجع؛ يُدخلان `termbase.json` عند التكامل)
| العربية | الفرنسية | الثقة |
|---|---|---|
| لوحة الرحلة | Feuille de route (وحدها، بلا «de voyage») | متوسطة |
| الخطة (داخل اللوحة) | programme / programme de voyage؛ وبجوار «navigateur»: `votre programme` | متوسطة |

المقيّم r1 اقترح `Carnet de voyage` (يُقرأ يوميات سفر) فرُفض؛ r2 لم يعترض على `Feuille de route`.

## قرارات أخرى
- «رتّب» ← `préparer` في المفاتيح كلها (`chip4`، `stPlan`، `trip.empty`، `trip.card`) بعد r2؛ `voyage organisé` تُقرأ رحلة منظَّمة (ملاحظة r1 الكبرى الوحيدة).
- «رحلة» ← `voyage` (المسرد: `Mon voyage`، `Préparer votre voyage`)؛ `séjour` (اقتراح المقيّمَين) مرفوض للاتساق.
- «محفوظاتي» ← `mes lieux enregistrés` اسماً عاماً بلا تنصيص، كما في `plan.shared.import` المنشور.
- `advisor.extLink` بحرف صغير: نص لقارئ الشاشة يلي رابطاً.
- `{km} km` و`{min} min` و`{n} min` بمسافة غير منقسمة (STYLE §4)؛ الأداة لا تضعها بعد نائبة فوُضعت في `apply-r1.mjs`.

## مرفوع بلا حسم (علل مصدر، لا تُرقَّع)
- `advisor.stPlace` «يبحث في الخرائط…»: الجمع يحتمل خدمة الخرائط أو الخريطة. المنشور `Recherche dans les cartes…` على لفظ العربية؛ البديل `Recherche sur la carte…` (الإنجليزية، ورأي r2). المقيّمان تعاكسا.
- `trip.verify` «الجهة»: نُقلت `l’établissement concerné` (الإنجليزية «venue»)، وهي لفظ «المنشأة» في `trip.book`. البديل `l’organisme concerné`.
- تعارضات عربي/إنجليزي (العربية حاكمة) في `trip.card` و`trip.saved` و`trip.verify`: في `notes.md`.
