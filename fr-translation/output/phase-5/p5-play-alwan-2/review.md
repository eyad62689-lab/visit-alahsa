# p5-play-alwan-2 — مراجعة لغوية (ar → fr)

79 مفتاحاً قوبلت بالعربية مفتاحاً مفتاحاً، ثم قُرئت الفرنسية وحدها. **7 تصحيحات.** `fr-typo fix` ثم `lint`: صفر خطأ، صفر تنبيه. المفردات موحّدة مع `p5-play-alwan-1` (بما فيها أسماء الأدوات المعدّلة هناك).

## التصحيحات

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `runtime.toolDesc.crayon` | Crayon de cire · texture rugueuse en couches | Craie grasse · texture rugueuse en couches | terminologie (اتساق) | تبع تسمية الزر الجديدة `Craie grasse` (الدفعة 1)؛ العربي يكرر «شمعي» في الزر والوصف. |
| `page.tips.1` | … et les couches du crayon de cire se superposent. | … et les couches de craie grasse se superposent. | terminologie (اتساق) | السبب نفسه. «الشمعي تتراكم طبقاته». |
| `runtime.toolDesc.fill` | Remplissage · coloriez une zone d’une touche | Remplir · coloriez une zone d’un appui | naturel · اتساق | الزر `Remplir` (العربي «تعبئة» في الاثنين). «d’une touche» تُقرأ «مفتاح لوحة»؛ «appui» متسق مع «Appuyez» في الدفعة 1. «بلمسة». 44 ← 38. |
| `runtime.toolDesc.pan` | Déplacement · rapprochez-vous des détails | Déplacer · rapprochez-vous des détails | اتساق | الزر `Déplacer` («تحريك» في الاثنين). |
| `runtime.welcomeBack` | Bon retour, poursuivez votre coloriage | Bon retour parmi nous, poursuivez votre coloriage | naturel | «Bon retour» وحده في الفرنسية تمنٍّ لسفر العودة («رحلة عودة موفقة»)؛ «أهلًا بعودتك» = «Bon retour parmi nous». |
| `page.sourceLink` | Découvrez-la sur le site | À découvrir sur le site | naturel | الرابط يأتي بعد تعليق عن «la photo»، فيعود «la» على الصورة لا على المعلم/الثمرة. «اكتشفها في الموقع»: الصيغة الجديدة تحفظ الدعوة بلا ضمير ملتبس، وتصلح للمعالم والثمار والحرف. |
| `page.useColor` | Utiliser la couleur | Utiliser cette couleur | naturel | زر تأكيد في منتقي الألوان؛ «cette» هي الصيغة الفرنسية المعتادة. «استخدم اللون». |

## ما فُحص وتُرك
- `bookP` يتبع العربية بلا الجملة الإنجليزية الزائدة (حكم 7) ✓؛ `bookMeta` «5,8 Mo» ✓؛ «Les trente dessins» بالحروف كالعربية ✓.
- النوائب `{c}` و`{n}` والرمز `#006e61` و`✓` `×` `•` سليمة؛ الشرطة الطويلة استُبدلت بنقطتين في `originalAlt`/`originalTitle` ✓.
- `runtime.by` «Coloriage : » بالمسافة الختامية: يطابق «تلوين: » الاسمي؛ «Colorié par » بديل ممكن ولم يُبدَّل ذوقاً.
- `clearH` «Recommencer avec de nouvelles couleurs ?» تجنّب `on` صحيح.
- `exportReady` «l’identité visuelle de Visit Al-Ahsa» أمين لـ«هوية».
- ألوان اللوحة (`Doré`، `Pistache`، `Sable`، `Marron`، `Anthracite`…) مألوفة؛ مطابقة التأنيث في `Petite/Moyenne/Grande` (للممحاة) ✓.
- `pickerClose` «palette de couleurs» و`paletteH` «Votre palette»: العربية «لوحة الألوان» في الموضعين، فالتوحيد سليم.

### أطول من الإنجليزية بأكثر من 30 % ولم يُختصر
- `page.compare` (51/23): نص aria بلا قيد مساحة؛ الاختصار يُسقط «مقارنة».
- `page.clearH` (40/25): عنوان نافذة تأكيد؛ بلا بديل أقصر بـ`vous`/مصدر لا يُسقط «ألوان جديدة».
- `runtime.saveFailed` (59/34): «Enregistrement automatique impossible» يكسب محرفاً واحداً فقط؛ «Sauvegarde auto» عامية واجهة وتُدخل مصطلحاً ثانياً للحفظ.
- `runtime.changed` (41/26): «continuez !» وحدها تُسقط «إبداعك».
- `runtime.start` (50/34): مثل `page.statusStart` في الدفعة 1.
- `runtime.welcomeBack` صار 49/32 بعد التصحيح (الطبيعية مقدَّمة على الطول؛ سطر حالة لا زر).
- `page.childPlaceholder` (40/34) و`runtime.toolDesc.crayon` (42/31): أقصر صيغة أمينة.

## مرفوع ولم يُحسم
- «Craie grasse» لـ«شمعي»: انظر review.md الدفعة 1 (البديل `Crayon de cire` في المواضع الثلاثة معاً).
- لم يُقس شيء في الواجهة الحية؛ الأطوال مقابل `context.json` فقط.
- **علّة مصدر:** لا خطأ في العربية.

## الدرجات (بعد التصحيح)
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9.5 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 9.5 |
| الملاءمة الثقافية والأسلوب | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

ما يمنع أكثر من 9 في الطبيعية والتوطين: سطور حالة بقيت أطول من الإنجليزية بلا قياس في الواجهة.
