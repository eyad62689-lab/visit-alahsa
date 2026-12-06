# سجل المرفوعات — الخط الفرنسي

## تعارضات عربي/إنجليزي (العربية حاكمة)

| التاريخ | الموضع | العربية | الإنجليزية | ما اتُّبع |
|---|---|---|---|---|
| 2026-12-06 | `ui:home.hero.lead` | تزيد جملة «وجهات سياحية في الأحساء تنتظر زيارتك» | غائبة | العربية |
| 2026-12-06 | `HOME_COPY.qarah.title` | «حرّك اليوم بيدك» | «from dawn to sunset» | العربية |
| 2026-12-06 | أطباق الأحساء، بطاقة الهريس | بلا «ساعات طوال» | «blend for long hours» | العربية |
| 2026-12-06 | أطباق الأحساء، المقدمة والأوصاف | «الأحسائي» | «Hasawi» | العربية (`d’Al-Ahsa`)، إلا اسم الأرز بحكم المسرد |
| 2026-12-06 | جبل القارة | «الهفوف» | «Hofuf» | المسرد `Al-Hofuf` (الصيغة الفرنسية لليونسكو) |
| 2026-12-06 | `lang.suggest.close` | «إغلاق» | «Dismiss» | العربية (`Fermer`) |

## أخطاء أو مواضع ملتبسة في الأصل العربي (تُسجَّل ولا تُصلَح)

| التاريخ | الموضع | الملاحظة |
|---|---|---|
| 2026-12-06 | `home-chapters.ts` · `TEMPLATES.heritage-1.title` | «أقدم مساجد الشرق»: أي شرق؟ (شرق المملكة؟) نُقلت ملتبسة |
| 2026-12-06 | مقال «هل تستحق الزيارة» | نص الرابط «دوقة» وعنوان الصفحة «دوغة» |
| 2026-12-06 | `FoodView.astro` | «عاصمة النخيل» دعوى بلا مصدر في الصفحة |
| 2026-12-06 | `jabal-al-qarah.md` · `faq.2.a` | «طوال العام» ليست في المتن (المتن: حتى حين يتجاوز الخارج 40°م) |
| 2026-12-06 | `jabal-al-qarah.md` | «28 ممراً… تمتد لمسافة 1.5 كيلومتر»: كلية أم لكل ممر؟ |
| 2026-12-06 | مقال «هل تستحق الزيارة» | جواب السؤال الثاني 47 كلمة (فوق عتبة 45 إن طُبّقت على المقالات) |
| 2026-12-06 | `404.astro` | السكربت يكشف البادئات `en|zh|de|ru|ur` فقط (تقنية، للتكامل) |

## صيغ أسماء غير مؤكدة تنتظر قرار المالك

- `le parc environnemental Roi-Abdullah` · `la couture Hasawi` · `le bambar d’Al-Ahsa` · `le kanar d’Al-Ahsa` · `Festival des produits à base de dattes` · `Festival Al-Ahsa créative` · `l’Autorité saoudienne du tourisme` (من التقرير الأولي للمسرد).
- `le ministère de l’Environnement, de l’Eau et de l’Agriculture` (لا اسم فرنسي رسمي معثور عليه).
- أسماء مكوّنات موقع اليونسكو بالفرنسية: صفحة اليونسكو الفرنسية لا تسرد المكوّنات؛ كلها «مرجّح».
- `le golfe Arabique`: قرار المالك قائم؛ يُنبَّه أن العبارة في الفرنسية تاريخياً قد تعني البحر الأحمر عند بعض القراء.
- صيغة التصلية بعد اسم النبي غير منقولة في النثر السياحي (`le Prophète`).

## صور ومقاطع بنص عربي مدموج

- صور المشاركة الافتراضية `og-default*.png` (تُولَّد بـ`tools/gen-og-images.mjs`؛ الفرنسية غير مولَّدة بعد).
- ملصقات الفعاليات من الجهات المنظِّمة (نص عربي مدموج).
- غير مفحوصة بصرياً بعد: صور الأطباق (مقصوصة من لوحة المالك)، ملفات PDF، مقاطع الهيرو، ملصق الخريطة، صور الألعاب.

## مقترحات مقيّمين رُفضت وسببها

خلاصة مجمَّعة بالأنماط لجولتَي تقييم `sample-1` (2026-12-06): r1 = ChatGPT وGemini، r2 = ChatGPT وLe Chat وGemini. الصفوف كاملة في `output/sample-1/_eval/r1/verdicts.md` و`r2/verdicts.md`. المرفوض: r1 = 115، r2 = 164.

| النمط | أمثلة | سبب الرفض |
|---|---|---|
| حذف گلوس المسرد عند أول ورود، أو تغيير صيغته | `, ou montagne Al-Qarah,` ← `(mont Al-Qarah)` أو حذفه؛ `(en arabe, Ardh Al-Hadarat)`؛ گلوس Dougha Al-Gharash وbisht وtannour (`four traditionnel`) وsaj؛ `riz local cultivé à Al-Ahsa` | گلوسات المسرد ملزمة (STYLE §5)، وصيغة «ou» من §8.7. المقيّم لم يُبلَّغ بها ← قائمة «choix imposés» في حزمة التقييم. |
| طلب گلوس في تسمية أو نص بديل أو حيث تعرّف البطاقة الطبق | tannour في alt المندي؛ harees وasida وsagou؛ Guinness | حكم 12: الگلوس في متن الصفحة. وبطاقة الطبق تعرّفه بلفظ الأصل. |
| إعادة نقحرة علم مثبت في المسرد | `Al-Naqa, Al-Eid, Al-Mahyoub`؛ `Al-Shaaban / Al-Shibaan`؛ `haris, balalit`؛ `assida`؛ `riz hasawi` بحرف صغير | المسرد ملزم: `naqa-cave` ينصّ على التعداد بلا Al-، وقاعدة النقل بلا رمز العين، و`Hasawi` كبيرة ثابتة. |
| تغيير اسم جنس أو مصطلح مثبت | `jardins` ← `vergers/palmeraies`؛ `montagne Al-Arba` ← `mont`؛ `Province orientale` ← حرف صغير؛ `4x4` ← `4×4`؛ `élément constitutif` ← `composante`؛ `l’Oasis de l’Est` ← `l’oasis orientale`؛ `paysage culturel en évolution` ← `évolutif`؛ `souks` ← `marchés`؛ `La porte` ← `Porte d’entrée` | مداخل المسرد (`palm-grove`، `arbaa`، `eastern-province`، `four-wheel`، `component-part`، `comp-1563-001`، `unesco-property` المؤكَّد من اليونسكو الفرنسية، `souk-generic`، `chapters-gate-finale`). |
| أسماء علامات وأعلام مركّبة | `Livre Guinness des records`؛ `palais Ibrahim`؛ `Visitez Al-Ahsa`؛ `parc écologique du roi Abdullah`؛ `parc ornithologique Al-Sawsan`؛ `l’itinéraire historique` بحرف صغير | المسرد (`guinness`، `qasr-ibrahim`، `site-name`، `king-abdullah-park`، `sawsan-gardens`، `trail-historic-hofuf`). |
| `lieu` ← `site` في جملة تذكر الصفحة، و`Mes lieux enregistrés` ← `Mes sites` | `Page du lieu`، `nom du lieu`، `Mes lieux :`، `Créer mon itinéraire à partir de ces sites` | حكم 1 (اسم الأداة) وحكم 5 (lieu دفعاً لالتباس «page du site»). أكثر الاعتراضات تكراراً في الجولتين. |
| «الحساوي» / «الأحسائي» و`citron vert` | `citron Hasawi` بدل `citron vert d’Al-Ahsa`؛ حذف `vert` | قرار المالك: «الأحسائي» ← d’Al-Ahsa، و«الحساوي» للأعلام المستثناة وحدها؛ والمسرد: lime ← citron vert. |
| اختصار يكسر حداً مقيساً أو إطالة تتجاوزه | `votre guide complet` في العنوان (67 > 60)؛ `8 plats populaires`؛ `Guide du` في الوصف؛ `fait partie du site inscrit au patrimoine mondial` في الإجابة (> 45)؛ `Ouvert tous les jours de 8 h à 23 h`؛ لاحقة «Visit Al-Ahsa» محسوبة في طول العنوان | الحدود المقيسة (§8.16) وحكما 10 و11. الحذف المفروض موثّق في `notes.md`. |
| تفضيل أو صفة أو كليشيه مضافة | `Idéal pour`؛ `expérience unique`؛ `parenthèse… authentique`؛ `emblématique`؛ `luxuriante`؛ `conditions agréables`؛ `riches en découvertes`؛ `Là où le désert rencontre la mer`؛ `l’éclat des objets en cuivre` | §6 و§8.3: إن لم تقلها العربية فلا تقلها الفرنسية. |
| ملء فجوة في الأصل بواقعة مرجّحة | `farine de blé complet`؛ `ferme de culture du citron`؛ `au cœur de l’hiver` في متن لا يقولها؛ `salle d’information destinée aux visiteurs` | §8.2: الفجوة تُرفع للمالك ولا تُرقَّع («دقيق البرّ» مرفوع). |
| إسقاط تفضيل الحصر | `un moyen pratique` بدل `le moyen le plus pratique` | التعريف في «هي الوسيلة العملية» للحصر (STYLE §9.7). |
| قلب حكم جولة سابقة بلا دليل جديد | `Accès rapides` (بعد قبول `Accès rapide` من المقيّم نفسه)؛ `bat son plein` (بعد قبول `palpite`)؛ حذف `à vous`؛ `tièdes`؛ `rien n’en est publié` ← عودة | STYLE §9.1. المحسوم لا يُعاد فتحه. |
| مخاطبة مخترعة أو كتابة شاملة | `si vous souhaitez approfondir` لـ«لمن يريد»؛ `vous sera servi` لـ«للزائر»؛ `celles et ceux` | §9.6 و§4 (لا كتابة شاملة). |
| سجل إداري أو مصطلح ضيّق | `nous procéderons aux vérifications`؛ `a fait l’objet d’une ouverture partielle`؛ `VTC`؛ `applications de réservation de trajets`؛ `Aller directement au contenu` | §8.18 و§1 (لا تعابير بلد واحد)، و`Aller au contenu` تسمية RGAA. |
| طباعة يفرضها القالب أو الأداة | مائل `Al-Yaum` و`bishts`؛ المسافات غير المنقسمة في `fr.rev`؛ `Échap` قبل «pour fermer» | متن المعلم بلا ماركداون، والمائل غير مطلوب (§5)؛ `fr-typo fix` يضع المسافات؛ المفتاح يعرضه وسم `<kbd>`. |
| ادعاء خطأ لا يثبت على الأصل | «galeries traversent les ouvertures» ([30]، الأصل «عبر فتحات»)؛ «Deux sources» (تمييز بعد عدد لا مثنى)؛ «أكبر واحة» في وصف لا يحملها؛ `lang.suggest` «en arabe»؛ `L’érosion` لـ«التجوية» | §8.20: الملاحظة تُقاس على النص والأصل قبل العمل بها. |
| ذوق بلا خطأ | `le détour`؛ `Parcours gourmand`؛ `récits`؛ `cœur historique`؛ `proportions/appellations`؛ `sources officielles`؛ `effluves`؛ `ardent` | الصيغة الحالية سليمة وأمينة؛ لا تُبدَّل صيغة صحيحة بمرادفها. |
