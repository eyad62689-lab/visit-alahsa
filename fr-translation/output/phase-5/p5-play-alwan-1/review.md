# p5-play-alwan-1 — مراجعة لغوية (ar → fr)

79 مفتاحاً قوبلت بالعربية مفتاحاً مفتاحاً، ثم قُرئت الفرنسية وحدها بعين والد فرنكوفوني. **11 تصحيحاً.** `fr-typo fix` ثم `lint`: صفر خطأ، صفر تنبيه.

## التصحيحات

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `art.pomegranate` | Grenade Sawari | Grenade Suwari | terminologie | المسرد `ahsa-pomegranate` (منشور في المرحلة 3: «Grenade d’Al-Ahsa (Suwari)») يعلو؛ حكم 3 المحدَّث. |
| `art.raziz` | Datte Razeez « safsif » | Safsif de Razeez | fidélité · longueur | «سفسيف الرزيز» = السفسيف (حلوى من تمر الرزيز، كما في `data-fruits` المنشور: «Boules de safsif… à base de dattes Razeez») لا التمرة نفسها؛ والصيغة السابقة جعلت «safsif» وصفاً للتمر. 23 ← 16 محرفاً (الإنجليزية 13). |
| `art.baskets` | Vannerie en feuilles de palmier d’Al-Ahsa | Vannerie en palmes d’Al-Ahsa | longueur | «خوص الأحساء»: النواة `vannerie` باقية، و«palmes» صيغة المسرد للسعف (`p3-les-palmes`). 41 ← 28 (الإنجليزية 18). لم يُحذف «d’Al-Ahsa» لأن العربية تذكره. |
| `art.mulberry` | Mûre d’Al-Ahsa (fruit du mûrier) | Mûre d’Al-Ahsa | style (تسمية) | تعليمات المدير وSTYLE §5: لا گلوس في التسميات القصيرة. 32 ← 14. |
| `art.atranj` | Cédrat (atranj) | Cédrat | style (تسمية) | لا گلوس بين قوسين في عناوين الرسوم؛ نواة المسرد `cédrat` باقية. |
| `art.kanar` | Kanar (nabk) | Kanar | style (تسمية) | العربية «الكنار» وحده؛ القوسان گلوس. نواة المسرد باقية. |
| `page.seoTitle` | Couleurs d’Al-Ahsa : lieux de l’oasis à colorier pour enfants (61) | Couleurs d’Al-Ahsa : l’oasis à colorier pour enfants (52) | localisation (SEO) | الحد 60. سقط «معالم» تكثيفاً؛ كل ما بقي صحيح. |
| `page.seoDesc` | (240 محرفاً) | 30 coloriages gratuits pour enfants tirés de photos d’Al-Ahsa : lieux, nature, artisanat et fruits. Au doigt ou au stylet, enregistrés au nom de l’enfant. (154) | localisation (SEO) | الحد 155. سقط «مع الصورة الأصلية لكل رسمة» (وأسقطته الإنجليزية أيضاً)؛ متن الصفحة (`page.lead`) يحمله. الرقم 30 وارد في الصفحة. |
| `page.pinch` | À deux doigts : zoomer et déplacer | Deux doigts : zoomer et déplacer | naturel | «à deux doigts» تُقرأ أولاً على التعبير «être à deux doigts de» (على وشك). «بإصبعين». |
| `page.tools.pencil` | Bois | Crayon | naturel (UI) | «Bois» وحده زرّاً لا يُفهم أداةً (خشب، أو فعل «اشرب»). «خشبي» = قلم الرصاص/الخشب؛ الوصف في الدفعة 2 يبقى «Crayon de bois». |
| `page.tools.crayon` | Cire | Craie grasse | naturel (UI) | «Cire» (شمع) لا يدل على أداة رسم. «شمعي» = أقلام الشمع التي يسميها الفرنسيون للأطفال «craies grasses» (craies à la cire). وُحّد معها `toolDesc.crayon` و`tips.1` في الدفعة 2. |

أسماء الأدوات الأخرى فُحصت زرّاً منفرداً وبقيت: `Feutre`، `Aquarelle`، `Remplir`، `Gomme`، `Déplacer` (مألوفة في تطبيقات الرسم الفرنسية)، ووُحّد معها وصفا `fill` و`pan` في الدفعة 2 (`Remplir · …`، `Déplacer · …`) كما يكرر العربي اللفظ نفسه في التسمية والوصف.

## ما فُحص وتُرك
- عناوين الرسوم الأخرى: بلا أداة وبنواة المسرد (`Qasr Ibrahim`، `Souk Al-Qaisariyah`، `Mosquée Jawatha`، `École Amiriah`، `Palais Sahood`، `Lac Al-Asfar`، `Dougha Al-Gharash`، `Datte Khalas/Shishi/Barhi`، `Melon jaune d’Al-Ahsa`، `Figue d’Al-Ahsa`، `Raisin d’Al-Ahsa`، `Papaye`)؛ والمترجمة بالمعنى بحكم 2 (`Palmiers de l’oasis`، `Canaux de l’oasis`، `Fruits du lomi`، `Premières dattes fraîches`). `Bambar` بلا «d’Al-Ahsa» لأن العربية «البمبر» بلا نسبة (الإنجليزية تزيد Hasawi). `Lomi d’Al-Ahsa` بلا «(Bin Zuhairi)» صحيح.
- `art.qarah-ridges` «Reliefs du Jabal Al-Qarah»: مقبول («تضاريس»).
- مفردات اللعبة (`dessin`/`tableau`/`photo d’origine`/`stylet`/`coloriage`/`lieux`) متسقة مع الدفعة 2. «tableau» للوحة الطفل مقبول («لوحة») ولم يُبدَّل ذوقاً.
- أفعال الدعوة بالأمر (`Choisissez`، `Coloriez`، `Appuyez`) والإجراءات بالمصدر (`Voir l’original`، `Annuler`، `Rétablir`، `Effacer`، `Agrandir`، `Réduire`، `Ajuster`). المخاطبة `vous` في كل مكان.
- `page.touchNote`: «voyiez» صيغة الشرط الصحيحة.

### أطول من الإنجليزية بأكثر من 30 % ولم يُختصر
- `page.statusStart` (50/34) «Choisissez une couleur et commencez votre histoire»: كل بديل أقصر يُسقط «حكايتك» أو يكسر اتساق «Choisissez» مع `page.library`. سطر حالة لا زر.
- `page.save` (25/17) «Enregistrer mon tableau ↓»: «Enregistrer» هو فعل الحفظ المعياري؛ حذف «mon tableau» يُسقط «لوحتي».
- `art.baskets` (28/18) بعد الاختصار، و`art.raziz` (16/13): أقصر صيغة أمينة.
- الكلمات القصيرة (`Annuler`، `Remplir`، `Ajuster`، `Craie grasse`) أطول بحكم اللغة.

## مرفوع ولم يُحسم
- **«Suwari» خارج الدفعة:** `output/phase-5/p5-plan-trip/final.json` (`PlanTripView.faq.13.a`) ما زال يكتب «la grenade Sawari» — يخالف المسرد؛ خارج نطاقي، يُرفع للمدير.
- **«Safsif de Razeez»**: مبني على مدخل `p3g-le-safsif` (غير مؤكد) وعلى معنى «السفسيف» في `data-fruits` المنشور. ثقة متوسطة؛ يُرفع للمالك مع «Suwari».
- **«Kanar» و«Bambar» منفردين** مبهمان لقارئ فرنسي بلا گلوس؛ هذا ثمن قاعدة التسمية المنفردة. مدخلاهما «غير مؤكد».
- **«Craie grasse»** لـ«شمعي»: اختيار المراجع لوضوح الزر؛ إن فضّل المدير الحرفية فالبديل `Crayon de cire` (14 محرفاً) في الأماكن الثلاثة معاً.
- **علّة مصدر:** لا خطأ في العربية.

## الدرجات (بعد التصحيح)
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 9 |
| الملاءمة الثقافية والأسلوب | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

ما يمنع أكثر من 9: أسماء الثمار غير المؤكدة (`Kanar`، `Bambar`، `Safsif de Razeez`) والتسميات التي بقيت أطول من الإنجليزية بلا قياس في الواجهة.
