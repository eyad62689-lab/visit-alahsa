# blog-b — مراجعة لغوية مستقلة (ar → fr)

المراجَع: `fr.json` (152 مفتاحاً = 148 + 4 مفاتيح SEO مأذونة). المخرج: `fr.rev.json` بالمفاتيح نفسها وترتيبها.
المنهج: مقابلة مفتاحاً مفتاحاً بالعربية، ثم المسرد والأحكام (ph-3 §1–§11، ph-4 §1–§8)، ثم قراءة عمياء للفرنسية، ثم حقول SEO، ثم الطباعة (`normalizeFr`/`lintFr` على الملف المسطّح).

## 1. جدول التصحيحات (35 تعديلاً في 31 مفتاحاً: jabal-qarah 7 · hasawi-lomi 13 · hasawi-lomi-history 15)

| # | clé | avant | après | catégorie | preuve |
|---|---|---|---|---|---|
| 1 | `jabal-qarah::fm.faq.2.a` | figurent sur la page du site | figurent sur la page du lieu | terminologie | «صفحة المعلم» ؛ المسرد `attraction-generic`: «lieu» في جملة تذكر الصفحة دفعاً لالتباس «page du site» (حكم 5 لتقييم العينة r1) |
| 2 | `jabal-qarah::body.04.p` | des passages étroits où la roche frôle presque vos épaules, avant de s’ouvrir soudain sur une salle haute | des passages étroits où la roche frôle presque vos épaules et qui s’ouvrent soudain sur une salle haute | langue | فاعل المصدر «s’ouvrir» كان «L’eau et le vent» (فاعل الجملة الرئيسة)؛ «ممرات… ثم تنفتح فجأة على قاعة» |
| 3 | `jabal-qarah::body.08.p` | et cette étendue forme une partie d’une oasis qui compte | et cette étendue fait partie d’une oasis qui compte | naturel | «وهو طرفٌ من واحةٍ تضمّ»؛ الصيغة الإيجابية المحروسة (C35) باقية |
| 4 | `jabal-qarah::body.09.p` | Au pied de la montagne, ce village traditionnel doublé d’une exposition (en arabe, Ardh Al-Hadarat) retrace | Ce village traditionnel (en arabe, Ardh Al-Hadarat), doublé d’une exposition au pied de la montagne, retrace | naturel | الگلوس بعد «exposition» يُقرأ اسماً للمعرض وحده (STYLE §8.7: الشرح يسمّي علاقته)؛ «قرية تراثية ومعرض عند سفح الجبل» |
| 5 | `jabal-qarah::body.14.li` | la [page du site] | la [page du lieu] | terminologie | كالبند 1 |
| 6 | `jabal-qarah::body.15.li` | sur la [page du site] | sur la [page du lieu] | terminologie | كالبند 1 |
| 7 | `jabal-qarah::body.18.p` | par la [page du site] | par la [page du lieu] | terminologie | كالبند 1 |
| 8 | `hasawi-lomi::fm.description` | votre guide de l’Exposition du lomi Hasawi, rendez-vous annuel. | votre guide de l’Exposition du lomi Hasawi, qui a lieu chaque année. | naturel | بدل «rendez-vous annuel» معلّق؛ «معرض اللومي الحساوي السنوي» |
| 9 | `hasawi-lomi::fm.faq.1.a` | pour le presser et le conserver en provision pour toute l’année | pour le presser et en faire provision pour toute l’année | naturel | «لعصره وتخزينه مؤونةً للعام كله»؛ متلازمة «faire provision» |
| 10 | `hasawi-lomi::fm.faq.3.a` | Chaque année à la fin de l’été, sous l’organisation de la Chambre d’Al-Ahsa, au Centre… à Al-Hofuf. | Chaque année à la fin de l’été, au Centre… à Al-Hofuf ; elle est organisée par la Chambre d’Al-Ahsa. | naturel | «بتنظيم من» محاكى بـ«sous l’organisation de» |
| 11 | `hasawi-lomi::fm.faq.3.a` | sur la page de l’exposition, sur ce site. | sur la page que ce site consacre à l’exposition. | naturel | «sur… sur» ؛ «في صفحة المعرض على الموقع» |
| 12 | `hasawi-lomi::fm.faq.4.a` | sur la page de l’exposition, sur ce site. | sur la page que ce site consacre à l’exposition. | naturel | كالبند 11 |
| 13 | `hasawi-lomi::body.04.p` | Comme le documente la page | Comme l’indique la page | naturel | «documenter» بفاعل صفحة محاكاة لـ«توثّق» |
| 14 | `hasawi-lomi::body.06.p` | au moment où les jardins de l’oasis sont aussi occupés par les dattes fraîches de l’été | au moment où, dans les jardins de l’oasis, on s’occupe aussi des dattes fraîches de l’été | naturel | الفاعل المجازي الجامد (STYLE §9.2)؛ «تكون فيه بساتين الواحة منشغلة أيضاً برطب الصيف» |
| 15 | `hasawi-lomi::body.08.p` | Une coutume estivale bien ancrée à Al-Ahsa est liée au lomi : | Le lomi est lié à une coutume estivale bien ancrée à Al-Ahsa : | naturel | فاعل ثقيل مقدَّم محاكاة لـ«ترتبط باللومي عادة…» |
| 16 | `hasawi-lomi::body.10.p` | l’un des plats les plus connus d’Al-Ahsa, | l’un des plats les plus connus de l’oasis, | naturel | «d’Al-Ahsa» ثلاث مرات في الجملة؛ المرجع واحد («من أشهر أطباق الأحساء») |
| 17 | `hasawi-lomi::body.12.p` | …Hasawi**, le principal événement agricole saisonnier d’Al-Ahsa, organisée par la **Chambre d’Al-Ahsa** en partenariat… | …Hasawi**, principal événement agricole saisonnier d’Al-Ahsa, que la **Chambre d’Al-Ahsa** organise en partenariat… | langue | اسم المفعول المؤنث بعد بدل مذكر («le principal événement… organisée») مطابقة ملتبسة |
| 18 | `hasawi-lomi::body.15.h2` | ## Achetez-en, avec ses compagnons | ## Le lomi et ses compagnons à rapporter | naturel | «اقتنِ منه ومعه»: العنوان المحاكى غير مفهوم وحده |
| 19 | `hasawi-lomi::body.16.p` | ainsi qu’à ses compagnons parmi les produits de l’oasis, un [guide | ainsi qu’aux autres richesses de l’oasis, un [guide | naturel | «ولرفاقه من خيرات الواحة»؛ «خيرات الواحة» = `Richesses de l’oasis` (حكم §8 للموضوع) |
| 20 | `hasawi-lomi::body.16.p` | [Planifiez votre voyage](/خطط/) | [Préparer votre voyage](/خطط/) | terminologie | المسرد `nav-plan` «خطّط لرحلتك» = `Préparer votre voyage` (و`ui.ts` nav.plan، وblog-a) |
| 21 | `hasawi-lomi-history::fm.faq.3.a` | sous la forme bezoar. | sous la forme bézoard. | terminologie | حكم §8: «bezoar» ← `bézoard` |
| 22 | `hasawi-lomi-history::body.02.p` | et ce qui n’est pas établi, nous disons qu’il n’est pas établi. | et quand un fait n’est pas établi, nous le disons. | naturel | «وما لم يثبت قلنا عنه إنه لم يثبت»: التكرار محاكى |
| 23 | `hasawi-lomi-history::body.06.p` | Le point le plus important de son identité est que cette « espèce » n’est pas une espèce sauvage d’origine, | Le point le plus important, pour son identité, est que cette « espèce » n’est pas une espèce sauvage originelle, | fidélité | «نوعاً بريّاً أصيلاً»: «d’origine» تُقرأ «أصلي المنشأ» لا «نوع حقيقي أوّلي»؛ توحيد مع body.41 «espèce originelle» |
| 24 | `hasawi-lomi-history::body.10.p` | la région himalayenne du Sud-Est | le sud-est de l’Himalaya | langue | الاتجاه بحرف صغير (STYLE §4)؛ «Sud-Est» بكبيرة اسم إقليم فقط (Asie du Sud-Est) |
| 25 | `hasawi-lomi-history::body.21.p` | à des époques concomitantes | à la même époque | naturel | «في حقب متزامنة»؛ «concomitantes» سجل إداري |
| 26 | `hasawi-lomi-history::body.27.ol` | si faible qu’on l’a jugée comme l’une des causes probables | si faible qu’elle a été retenue comme l’une des causes probables | langue | «juger comme» غير سليمة؛ درجة الإسناد «رُجّح» محفوظة (probables) |
| 27 | `hasawi-lomi-history::body.29.p` | c’est une hypothèse plausible sur le plan écologique ; mais aucune étude… ne les mesure, et elles restent… | elles relèvent d’une hypothèse plausible sur le plan écologique, mais aucune étude… ne les mesure ; elles restent… | langue | تبدّل الفاعل (c’est → elles) وفاصلة منقوطة قبل mais |
| 28 | `hasawi-lomi-history::body.31.p` | sous la forme bezoar, désignant la pierre de thériaque | sous la forme bézoard, qui désigne la pierre de thériaque | terminologie | حكم §8؛ و«désignant» اسم فاعل ثقيل |
| 29 | `hasawi-lomi-history::body.43.li` | son arrivée dans le golfe Arabique | son arrivée dans la région du golfe Arabique | terminologie | «ووصوله إلى الخليج» = الإقليم؛ المسرد `arabian-gulf-region`: لا «dans le golfe Arabique» بمعنى الإقليم |
| 30 | `hasawi-lomi-history::body.46.p` | comme le documente la page | comme l’indique la page | naturel | كالبند 13 |
| 31 | `hasawi-lomi-history::body.46.p` | vous guide vers ses caractéristiques | vous présente ses caractéristiques | naturel | «دليلك إلى صفاته»: «guider vers des caractéristiques» محاكى |
| 32 | `hasawi-lomi-history::body.46.p` | [Planifiez votre voyage](/خطط/) | [Préparer votre voyage](/خطط/) | terminologie | كالبند 20 |
| 33 | `hasawi-lomi-history::body.54.ol` | dans la région himalayenne du Sud-Est. | dans le sud-est de l’Himalaya. | langue | كالبند 24 |
| 34 | `hasawi-lomi-history::body.55.ol` | Revealed[U+00A0]: From | Revealed: From | typo | حكم §8: عنوان المصدر غير الفرنسي بترقيمه الأصلي (أُعيد يدوياً بعد التطبيع) |
| 35 | `hasawi-lomi-history::body.60.ol` | d’où vient le mot européen bezoar. | d’où vient le mot bézoard des langues européennes. | terminologie | حكم §8؛ «ومنه bezoar الأوروبية» |

بحسب الفئة: fidélité 1 · terminologie 10 · naturel 17 · langue 6 · typo 1.
بحسب المقال: jabal-qarah 7 (terminologie 4، naturel 2، langue 1) · hasawi-lomi 13 (naturel 11، langue 1، terminologie 1) · hasawi-lomi-history 15 (terminologie 5، naturel 4، langue 4، fidélité 1، typo 1).

## 2. ما فُحص ولم يُغيَّر (مطابق)
- **أحكام المالك المحروسة:** C15 `la plus grande oasis du monde` (jabal body.01 وbody.08، lomi body.01) بلا palmeraie/naturelle. C16 الدفء للشتاء (`douce chaleur au cœur de l’hiver`، `en hiver… une douce chaleur`). C33 `28 passages… 1,5 km` في جملة واحدة. C35 العدد للواحة كلها بصيغة إيجابية (`fait partie d’une oasis qui compte plus de 2,5 millions de palmiers`). C38 `silhouette extérieure`. C76 `golfe Arabique` (lomi faq.0.a وbody.08، history body.22 وbody.32 وbody.43) بلا Persique ولا Golfe مجرداً. لا «noir» للومي في أي موضع؛ `séché` حيث يقول الأصل «مجففاً» وحده.
- **الأرقام والوقائع:** 20 °C، douze grottes، 28/1,5 km، plus de six cents ans (بإسناد «Selon des articles de presse» = «تذكر التغطيات الصحفية»)، 100 000 arbres، 25 et 30 kilogrammes، mi-juin/fin août، 60 échantillons (حكم §8)، 7 à 8 millions d’années، Ve/IVe siècles av. J.-C.، Ier siècle av. J.-C.، Xe siècle، 17 plantes، 4 siècles، années 1970، 1989، années 1990، plus d’un million، 50 %، 3 décennies، 2009/2012/2016/2017/2018/2021 — كلها مطابقة.
- **درجة الإسناد (§6):** `Le plus probable est donc` («الراجح»)، `s’est probablement faite` («مرجّح»)، `déduction raisonnable… non un fait établi`، `du domaine du probable` («في حدود الترجيح»)، `causes probables` («رُجّح»)، `selon`، `indiquent`، `comme le confirment` («بتأكيد») — مساوية.
- **اللومي/الليمون (ph-3 §9، ph-4 §4):** متّسق في المقالات الثلاثة: «اللومي» ← lomi، «الليمون» ← citron vert، «الأحسائي» ← d’Al-Ahsa، «الحساوي» ← Hasawi. استثناء سياقي واحد مقبول: history `body.15.li` «الليمون» = `le citron` (Citrus limon) لأن التعداد يميّزه من «الليمون الحامض (اللايم)» في body.16. الشرح عند أول ورود: hasawi-lomi بالأصل نفسه (العنوان وbody.01)، history `body.01.p` `lomi (citron vert d’Al-Ahsa)`. «البن زهيري» ← `Bin Zuhairi` (المسرد `p3g-bin-zuhairi`).
- **الأعلام والمسرد:** Jabal Al-Qarah (`ou montagne Al-Qarah` أول ورود)، grottes Naqa, Eid et Mahyoub، Terre des civilisations (`en arabe, Ardh Al-Hadarat`)، Dougha Al-Gharash، le village d’Al-Qarah، Al-Hofuf، Mes lieux enregistrés، carte des sites، la ferme du citron vert Hasawi، l’Exposition du lomi Hasawi، le Centre des expositions d’Al-Ahsa، la Chambre d’Al-Ahsa، l’Autorité de développement d’Al-Ahsa، le gouvernorat، les familles productrices، le « jamid »، le riz Hasawi (`riz local cultivé à Al-Ahsa`)، le mufallaq، Fruits de l’oasis، Cuisine d’Al-Ahsa، l’Agence de presse saoudienne، l’encyclopédie Saudipedia، le journal Al-Watan، le cédrat (atranj) (المسرد `atranj` حرفياً)، les Émirats arabes unis، Oman/le sultanat d’Oman، Al-Qatif، la péninsule Arabique. الموضوعان `Sites d’Al-Ahsa` و`Richesses de l’oasis` على حكم §8.
- **المصطلحات العلمية (مؤكد):** `phytoplasme` (مذكر، المصطلح الفرنسي)، `papeda(s)` (Citrus micrantha من مجموعة papeda)، `radiation rapide` (المصطلح التطوري الفرنسي لـ«إشعاع»)، `Miocène`، `isolats`، `vecteurs`، `dépérissement`، `balai de sorcière` (witches’ broom)، `Candidatus Phytoplasma aurantifolia`، Key lime = C. micrantha × C. medica (Wu et al. 2018)، `bézoard` و`pierre de thériaque`، `AFLP`، `évaluée par des pairs`. وقائع Langgut (cédrat في حديقة ملكية فارسية قرب القدس، citron في Forum romain، lime/orange amère/pomelo في القرن العاشر) مطابقة لما أعرفه من الدراسة.
- **الاستشهادات العربية (§2، §8):** الوسوم الخمسة في body.31 وbody.59 بايتاً ببايت من الأصل (مفحوص بسكربت)، ومعها النقحرة بالمائل. body.60 والسؤال faq.3.a نقحرة وحدها (خارج قائمة §2) مقبولة.
- **عناوين المصادر غير الفرنسية** بلغتها وترقيمها (body.13، body.17، body.53، body.55 بعد الإعادة، body.56)؛ العربية مترجمة مع `(en arabe)` في القائمة (body.59، body.60).
- **SEO (نقاط ترميز):** jabal-qarah `seoTitle` 54 · `seoDescription` 153؛ hasawi-lomi `seoTitle` 56 · `seoDescription` 146؛ hasawi-lomi-history `seoTitle` 52 · `seoDescription` 159. لا واقعة خارج المقال، والمحذوف (de visite، du Sud-Est، jardins، la vérité sur la question) باقٍ في المتن (ph-3 §7).

## 3. قرارات المسرد (مطبّقة أو موصى بها)
| المسألة | القرار | الثقة |
|---|---|---|
| «صفحة المعلم» في جملة تذكر الصفحة | `page du lieu` (مطبّق، 4 مواضع) — المسرد `attraction-generic` | مؤكد |
| «خطّط لرحلتك» عنوان صفحة | `Préparer votre voyage` (مطبّق، موضعان) — المسرد `nav-plan`؛ تُصحَّح ملاحظة المترجم §4/§7 («لا مدخل في المسرد») | مؤكد |
| «الخليج» بمعنى الإقليم | `la région du golfe Arabique` (مطبّق) — `arabian-gulf-region` | مؤكد |
| bezoar | `bézoard` (مطبّق، 3 مواضع) — حكم §8 | مؤكد |
| «الأترج» | `le cédrat (atranj)` كما في المسرد؛ body.14 `Le cédrat` وحده بعد أول ورود | مؤكد |
| «جريش» وصفاً للمفلق (lomi body.10) | أُبقي `du blé concassé` (صيغة TM `dishes.mufallaq.pre`)؛ المسرد `jareesh` = `le jareesh (blé concassé)` لاسم الطبق. يوصى بنص في المسرد: الاسم الجنسي الواصف يُترجم | مرجّح |
| `banzahir`، `Al-Mu’jam Al-Wasit`، `Almaany`، `Akhbaar 24`، `l’université d’État de Caroline du Nord`، `la maladie du balai de sorcière`، `un phytoplasme`، `les papedas`، `l’orange amère`، `le pomelo`، `le citron vert omanais`، `la mousson`، `le Miocène`، `l’Assam`/`le Yunnan`/`le Myanmar`، `le Levant`، `le Forum romain` | أوافق على طلبات المترجم (notes §7) بدرجاتها؛ أرفع `la maladie du balai de sorcière` و`les papedas` إلى مؤكد (مصطلحان فرنسيان مستقران) | مؤكد/مرجّح |
| `Dictionnaire des mots d’origine étrangère` | ترجمة وصفية لعنوان عربي؛ مقبولة بحكم §3 | غير مؤكد |
| `citron vert Qatifi` / `Qatifi` | موازٍ لـ`Hasawi`؛ مقبول | مرجّح |
| `arbre à citron vert` (شجرة ليمون) | مقبول ومتسق؛ البديل النباتي `limettier` غير مستعمل في الموقع | مرجّح |

## 4. علل المصدر (لم تُصحَّح في الفرنسية)
1. **«مركز الأحساء للمعارض بالهفوف»** (lomi `fm.faq.3.a` و`body.13.p`): نُقل `à Al-Hofuf` بحكم §8، ومدخل المسرد `expo-center` يقول المدينة معلّقة عند المالك. يبقى مرفوعاً.
2. **التنظيم:** `faq.3.a` «بتنظيم من غرفة الأحساء» وحدها، و`body.12.p` «بالشراكة مع هيئة تطوير الأحساء». نُقل كلٌّ كما هو (مؤكد من المقابلة).
3. **«الحساوي» نسبةً للصنف** خارج أعلام المالك المستثناة (history: العنوان والوصفان والوسم والسؤالان 0 و2 وbody.03/04/05/32/34/41/44/51/52/62): نُقل `Hasawi` بحكم §4 ويبقى مرفوعاً.
4. **`body.58.ol` «Euphytica 2012»** لمعرّف PubMed 29527419: معرّفات PubMed في هذا النطاق أُسندت في 2018 لأرشيف مجلات APS (Plant Disease)، فالإسناد إلى Euphytica مشكوك فيه. **غير مؤكد** (لم أفتح الرابط).
5. **`body.17.p` «17 محصولاً»** في كتاب Watson: الشائع في التعريف بالكتاب أنه يتتبع نحو 18 محصولاً. **غير مؤكد**؛ نُقل 17.
6. **`fm.faq.1.a` «زراعته في عُمان… على أيدي البحّارة العرب»**: الصياغة تنسب الزراعة نفسها إلى البحارة، والمتن (body.20) والمصدر 9 يقولان «جُلب إليها على أيدي». نُقل حرفياً (`œuvre des marins arabes`)؛ يُقترح تصحيح العربية إلى «وقد جلبه إليها البحّارة العرب».
7. **`body.09.p` «60 عيّنة»** مقابل «60 genomes» في الإنجليزية: العربية حاكمة (حكم §8)؛ يبقى التعارض ar/en مرفوعاً.
8. **`body.13.p`** يذكر الدراسة بعنوان عربي مترجم «طريق الحمضيات»؛ الفرنسية تنقل العنوان الأصلي (لا إضافة واقعة).

## 5. ما بقي للتكامل
- `FR_NAMES` (C88(ب)): قائمة المترجم في notes §6 صحيحة؛ و`body.55.ol` عاد بايتاً ببايت إلى الإنجليزية (`Revealed: From`) فلا يلزم إلا شكل واحد.
- `lintFr`: صفر خطأ بعد حجب وسوم `lang="ar"` وقبل إعادة ترقيم العنوان؛ بعد الإعادة يبقى `TYPO` متوقَّع وحيد على `body.55.ol` (حكم §8). و`AR` على الوسوم الخمسة غير المحجوبة فجوة أداة (حكم §8).

## 6. الدرجات (بعد التصحيح) /10
| المعيار | jabal-qarah | hasawi-lomi | hasawi-lomi-history |
|---|---|---|---|
| الدقة والأمانة | 9.5 | 9.5 | 9.5 |
| الطبيعية والسلاسة | 9 | 9 | 9 |
| المصطلحات واتساقها | 9.5 | 9.5 | 9.5 |
| الملاءمة الثقافية والأسلوب السياحي | 9 | 9 | 9 |
| سلامة اللغة والطباعة | 9.5 | 9.5 | 9.5 |
| اكتمال التوطين | 9.5 | 9 | 9 |

ما يمنع الأعلى: jabal-qarah — جمل الخاتمة والمطلّ بإيقاع عربي طويل (body.01، body.18) مقبول لكنه يُشعر بالأصل. hasawi-lomi — علّة المدينة المعلّقة للمركز، وبعض التعداد الاسمي في body.12. history — علل المصدر 4 و5 غير محسومة، وكثافة الأسماء العلمية والإنجليزية (مفروضة بالأصل) تثقل القراءة.
