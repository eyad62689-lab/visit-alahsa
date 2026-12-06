# أحكام المراجع على ملاحظات المقيّم — phase-3-eval / r1 (2026-12-06)

المقيّم: ChatGPT (CG)، ست صفحات. أرقام [n] = ترتيب المفتاح في `phase-3-eval/<الصفحة>/ar.json` (من 1).
المرجع: STYLE.md (§8 و§9، و«المحسوم لا يُعاد فتحه» §9.1)، `glossary/termbase.json`، `phase-3/rulings.md` (§n)، و`constraints.md`/`review.md` لكل دفعة أصلية، وسابقة `phase-2/_eval/r1/verdicts.md`، وأحكام المدير لهذه الجولة (تنبيه الجمعة §4، الحذف المأذون §7، «la couture Hasawi» معلّقة عند المالك).
التعديلات المقبولة وحدها في `edits.json` (52 مدخلاً، منها 4 للاتساق في دفعتين لم تُقيَّما: `dining-a` ×3 و`data-events` ×1). كل `before` مطابق حرفياً لـ`phase-3/<batch>/fr.rev.json`، وكل `after` مطبَّع بـ`normalizeFr` و`lintFr` صفر خطأ صفر تنبيه، والنوائب محفوظة (فحص node مستقل مع حلقة كسر: before مُعبث به ومسافة غير منقسمة منزوعة، كلاهما أُمسك).

**الحصيلة** (العدّ بملاحظات CG كما وردت؛ في الجداول أدناه قد تُجمع ملاحظات متماثلة الحكم في صف واحد):

| الصفحة | قُبل | قُبل معدَّلاً | رُفض | مدخلات edits.json |
|---|---|---|---|---|
| attraction-qaisariyah | 2 | 5 | 8 | 5 |
| attraction-jawatha-mosque | 0 | 3 | 7 | 3 |
| data-unesco | 3 | 4 | 14 | 5 |
| stay | 1 | 5 | 27 | 9 (منها dining-a ×3) |
| data-visa | 1 | 8 | 34 | 18 |
| data-fruits | 2 | 11 | 36 | 12 (منها data-events ×1) |
| **المجموع** | **9** | **36** | **126** | **52** |

أنماط المرفوض: نحو ثلثه اعتراض على محسوم (مدخل مسرد: `hôtel patrimonial`، `profil officiel` §8.15، `jardin` لـ«بستان»، `Bawakir`، `cédrat (atranj)`، `nabk`، گلوس البشت والسدو وقصر إبراهيم؛ أو حكم: تنبيه الجمعة §4، `la fiche de visite` §1، `tenue décente` §1، `route du Roi-Abdulaziz` §10، «الواحة الشرقية» جغرافياً). ونحو الخمس حدود طول متوهَّمة (45 كلمة على حقول بلا قيد، 155 لوصف حدّه 160، عنوان بحساب `{x1} {x2}`). والباقي ذوق يبدّل صحيحاً بمرادفه، أو مقترح يُسقط واقعة («ailleurs»، «une première étape»، «piscine comportant une zone») أو يضيف («inscrit»، «saoudien»، «ferme»). والمقبول أغلبه أمانة دقيقة (فعل يضيف صورة: «bat le cœur»، «vous voyez revivre»، «berceau»، «ancestrale»، «mûrit»؛ ومصطلح مضلِّل: «relation de travail»، «parking intérieur»، «domination»)، ولغة (إدغام `l’omra`، ضمير بلا سابق، «texture épaisse»).

## attraction-qaisariyah (attr-04)

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 2, 16, 22 | حذف «Le vendredi, prévoyez votre visite en soirée.» | رُفض | إضافة مأذونة بقرار المالك 2026-11-05 (rulings §4، STYLE §3): كل اقتراح للقيصرية صباحاً يحمل تنبيه الجمعة بفعل. غيابها في العربية علّة مصدر مسجّلة. |
| 3 | الإجابة تُسقط الرفعة والعراقة والمعروضات | قُبل معدَّلاً | الإجابة 45 كلمة (الحد 35–45) فلا تتسع لمقترح CG (≈ 60). عادت «حي الرفعة» (في الإجابة والوصف العربيين)، وخرجت «vieux de plus de deux siècles» (باقية في `faq.4.a` و`body.p01`) لتنحلّ علّة الوصف [4]. المعروضات و`prestigieux` في `body.p02`/`faq.2.a`/`faq.4.a` (§7). الجديد 43 كلمة. |
| 4 | الوصف يضيف «قرنين» ويُسقط الرفعة والمواعيد | قُبل معدَّلاً | الوصف العربي: «في حي الرفعة بالهفوف من أقدم أسواق الخليج وأعرقها» + المواعيد + المجانية. الحمولة كاملة لا تتسع: أقصر صيغة مقيسة مع المواعيد 167–176 نقطة ترميز (الحد 120–158). الجديد `Le souk Al-Qaisariyah, dans le quartier Al-Rifaa d’Al-Hofuf, compte parmi les plus anciens souks de la région du golfe Arabique. Entrée gratuite.` (145): الرفعة والهفوف والقِدم والمجانية بلا زيادة، وكل جملة جزء حرفي من الإجابة الجديدة (`descriptionSourceOkFr` مقيس). الساقط: المواعيد (البطاقة و`faq.0.a`) و«أعرقها» (`faq.4.a`). |
| 14, 20 | «l’artisanat local de vannerie… et de poterie» ركيك | رُفض | «artisanat de X et de Y» تركيب سليم؛ ذوقي. |
| 14, 20 | «de toutes les variétés» ← «différentes variétés» | قُبل | «التمور بأصنافها» تنوّع لا استغراق؛ `toutes` تشديد (§8.3). في الموضعين. |
| 18 | «remonte à» ← «existe depuis» | رُفض | «يعود لأكثر من قرنين» = remonte à، حرفياً وطبيعياً. |
| 19 | «se tient à Al-Hofuf» | قُبل معدَّلاً | ← `est établi à Al-Hofuf`: «قائم» ثبات، و`se tenir` لسوق يوحي بسوق دوري. |
| 19 | «serrées» ← «alignées» | رُفض | «المتراصّة» تلاصق، و`alignées` تُسقطه؛ `serrées` وصف لا تحقير. |
| 19 | «C’est ici que bat le cœur» | قُبل معدَّلاً | ← `Ici se trouve le cœur du commerce traditionnel d’Al-Ahsa.`: «وهنا قلب التسوّق» بلا فعل `bat` المضاف (§6). |
| 14, 20 | گلوس البشت عند أول ورود في [14] | رُفض | الگلوس عند أول ورود **في المتن** (STYLE §5)، وهو في `body.p02` [20] بصيغة المسرد `bisht`. الأسئلة ليست المتن. |
| 20 | «porté par les notables» | قُبل معدَّلاً | ← `manteau d’apparat traditionnel, vêtement de prestige et des grandes occasions`: «عباءة الوجاهة والمناسبات» وظيفة لا طبقة اجتماعية. گلوس المسرد باقٍ حرفياً. |
| 20 | «la couture Hasawi» ← «l’art de la confection traditionnelle d’Al-Ahsa» | رُفض (اعتراض مسجَّل) | مدخل المسرد `hasawi-needlework` معلّق عند المالك (حكم المدير). والمقترح يُسقط العلم المستثنى «الحساوية» إلى `d’Al-Ahsa` (CLAUDE.md). يُضاف هذا الاعتراض إلى ملف المدخل. |
| 20 | «la finesse de sa broderie à la main» | رُفض | ذوقي؛ المفرد سليم. |
| 20 | «À côté du bisht» ← «Outre le bisht» | قُبل | «وإلى جانب البشت» إضافة في المعروض لا مجاورة مكانية؛ `À côté de` تحتمل المكان. |
| 22 | «la fiche de visite» ← «la fiche « Informations sur la visite »» | رُفض | rulings §1: في المتن `la fiche de visite`، واسم البطاقة المعروض `Fiche de visite` لا «Informations sur la visite». |

## attraction-jawatha-mosque (attr-01)

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 2 | الإجابة تُسقط «شمال شرق الهفوف» | رُفض | الإجابة 45 كلمة (الحد)، ومع الإضافة 49 (مقيس). الحذف مأذون §7: الموقع في `fm.area` و`faq.3.a`. |
| 2 | «C’est l’une des plus anciennes de l’islam» ← «Elle compte parmi…mosquées…» | رُفض | الجملة الحالية سليمة؛ المقترح 47 كلمة (> 45). |
| 3 | الوصف يُسقط الموقع والقِدم؛ والمقترح «la première prière du vendredi hors de…» | رُفض | الوصف مع «au nord-est d’Al-Hofuf» 172 نقطة ترميز (> 158)، وكل جملة فيه يجب أن تكون جزءاً حرفياً من الإجابة. والمقترح يخالف STYLE §8.10 («la première prière du vendredi» بإطلاق ممنوعة). القِدم في `seoTitle` و`faq.2.a` و`body.p01` (§7). |
| 10 | «tenue décente» ← «tenue pudique» | رُفض | صيغة C29 الموحّدة حرفياً في كل بطاقات المساجد (rulings §1، المسرد). |
| 20, 23 | «grâce au projet» ← «dans le cadre du projet» | رُفض | `dans le cadre de` من السجل الإداري الممنوع (§8.18). `grâce à` سببية محايدة: المشروع هو من رمّم، و«ضمن» (مع غيره) محمولة في `tout comme les mosquées…`. |
| 21 | «cette terre» ← «cette région» | رُفض | ذوقي؛ `habitait cette terre` فرنسية سليمة. |
| 22 | «dégage une dignité qui dépasse sa taille» | رُفض | محسوم في مراجعة attr-01 (التعديل 8: «يفوق» بلا تشديد)؛ المقترح يعيد «modestes» المذكورة قبلها (§9.1). |
| 22 | «vous voyez revivre» | قُبل معدَّلاً | ← `vous évoquez en pensée des siècles de prière et de rassemblement`: «فتستحضر» استحضار ذهني لا رؤية. المفرد باقٍ (الصلاة فعلاً لا عدداً). |
| 24 | «un parc verdoyant et une destination…» | قُبل معدَّلاً | ← `un espace verdoyant où les familles viennent se promener`: عطف اسمين محاكاة لـ«منتزه أخضر وجهة للنزهات العائلية»، وتكرار parc. رُفض `propice` (يُضعف «وجهة»). |
| 25 | «La visiter» ملتبس، «renouez» يفترض صلة سابقة | قُبل معدَّلاً | ← `Visiter la mosquée tient moins…` و`vous vous reliez à une racine profonde`. ورُفض `voyager dans le temps` من المقترح (ممنوعة، rulings §3). |

## data-unesco

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 2 | «Le bien comprend…» و«plantations» | رُفض | «بستان» = `jardin` (المسرد `palm-grove`، اليونسكو الفرنسية)؛ إعادة البناء ذوقية. |
| 5 | «Aucune photo sous licence disponible pour le moment» | رُفض | ذوقي؛ الحالي = «لا تتوفر… بعد» وأقصر. |
| 11 | «avec le nom du titulaire de leurs droits» | قُبل معدَّلاً | ← `avec la mention du titulaire de leurs droits`: المتلازمة الفرنسية لـ«باسم صاحب حقوقها». |
| 11 | «sous sa licence» ملتبس | قُبل معدَّلاً | ← `provient de Wikimedia Commons et est reproduite selon sa licence`: `sa` يعود الآن إلى الصورة («برخصتها»). رُفض `présentée conformément` (أثقل). |
| 11 | «sont des photos de Visit Al-Ahsa» ← «proviennent de» | قُبل | تكرار photo/photos. والفاصلة قبل `celles` صارت `;` لفصل الجملتين. |
| 15 | «à l’UNESCO» | قُبل معدَّلاً | ← `Les douze éléments de l’oasis d’Al-Ahsa inscrits à l’UNESCO` (59، الحد 30–60): `à l’UNESCO` وحدها تُقرأ مكاناً. أُبقي `douze` بالحروف كالأصل («الاثنا عشر»). |
| 16 | الوصف يُسقط «قائمة التراث العالمي» | رُفض | الوصف 159 (الحد 160)؛ `au patrimoine mondial` يرفعه إلى 173 (مقيس). ومقترح CG نفسه يُسقطها أيضاً. القائمة في العنوان والمقدمة (§7 قياساً). |
| 18 | «de l’oasis orientale» | رُفض | حكم المدير المسجّل في review: «قطاع واسع من الواحة الشرقية» جغرافي ← `la partie orientale de l’oasis`؛ و`oasis orientale` تلتبس باسم المكوّن `Oasis de l’Est`. |
| 19 | «vue aérienne du Jabal Al-Qarah» | رُفض | ذوقي؛ `vu du ciel` سليمة. |
| 21 | «sur ses autres côtés» ← «ailleurs» | رُفض | `ailleurs` تُسقط «الجهات» (الحدود). |
| 21 | فصل الجملة و«exclus du périmètre inscrit» | رُفض | `inscrit` زيادة؛ `en ont été exclus` = «استُثنيت منه». |
| 24 | «Localement, le lieu…» | رُفض | ذوقي. |
| 26 | «période de domination ottomane» | قُبل معدَّلاً | ← `de l’époque où la ville était gouvernée par les Ottomans`: «الحكم» حكم لا «domination» (قيمة ليست في الأصل). |
| 28 | «route du roi Abdulaziz» و«ensembles architecturaux» | رُفض | rulings §10/§11: `route du Roi-Abdulaziz`. «وحدات معمارية» = unités؛ ذوقي. |
| 34 | «étendue de terrain désertique» | قُبل | حشو، ويتكرر `terrain` في الجملة نفسها. |
| 34 | «suivent» ← «correspondent» | رُفض | «تتبع حدودها» = suivent، حرفياً. |
| 34 | گلوس «Jabal Burayqa» | رُفض (حكم المدير: بلا گلوس) | الاسم في طلبات المسرد (غير مؤكد) بلا گلوس معتمد؛ صيغته (`ou mont`/`ou montagne`) قرار مسرد لا مراجع. انظر المقترحات. |
| 39 | «angle nord» ← «extrémité nord» | رُفض | «الركن» = angle؛ `extrémité` تغيّر الهيئة. |
| 39 | «plantations» | رُفض | كـ[2]. |
| 44 | «se rassemblent» ← «s’accumulent» | قُبل | المتلازمة الفرنسية للمياه في منطقة صرف. |
| 44 | «de l’oasis de l’Est» | رُفض | حكم المدير في review: «قناة الصرف الرئيسة للواحة الشرقية» منشأة تخدم النصف الشرقي كله، جغرافي. |

## stay

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 3, 13, 32, 44 | «Hôtel patrimonial» ← «Auberge patrimoniale» | رُفض | المسرد `heritage-hotel`؛ و`auberge` لـ«نُزل» وحده (review، §9.8). |
| 6, 36 | «nouvelle fenêtre» ← «dans une nouvelle fenêtre» | قُبل | حذف غير طبيعي في نص إتاحة، وصيغة الموقع في data-emergency/markets-tools/transport `(s’ouvre dans une nouvelle fenêtre)`. وأُضيف المفتاحان المتطابقان في `dining-a` للاتساق. |
| 14, 82 | «ou fort Ibrahim» ← «(palais fortifié d’Ibrahim)» | رُفض | گلوس المسرد `qasr-ibrahim` بـ`ou` (§9.10). |
| 19 | تجاوز 45 كلمة | رُفض | لا قيد طول على أجوبة الأسئلة الشائعة هنا (constraints.md)؛ حدّ 35–45 لـ`fm.answer` في المعالم. ومقترح CG يُسقط «القائمة» و«الأسعار». |
| 19 | «appeler le chalet» | رُفض | «للاتصال بالشاليه» كناية فرنسية مألوفة (`appeler l’hôtel`). |
| 19, 23, 30 | «profil officiel» ← «compte officiel» | رُفض | STYLE §8.15 (`compte officiel` يُقرأ حساباً مصرفياً). |
| 21 | «Nous ne privilégions aucun établissement» | رُفض | ذوقي؛ الحالي = «لا نرشّح منشأة على أخرى». |
| 23 | «coordonnées téléphoniques» | رُفض | `numéros de contact` سليمة. |
| 23 | «tel qu’il apparaît… tel que…» | رُفض | يقابل «كما يظهر… وكما تعرض» حرفاً؛ المقترح يُسقط «كما». |
| 24 | «s’allonge» | رُفض | `la liste s’allonge` متلازمة فرنسية؛ والصيغة نفسها في dining-a. |
| 25 | العنوان > 60 | رُفض | مقيس 60 بلا `{x1} {x2}` (SEO_LIMITS: النواة بلا اسم الموقع). |
| 25 | «à piscine» ← «avec piscine privée» | رُفض | حذف «خاصة» موثّق (§7، notes)، والمسبح الخاص في `faqs.2.*` والنبذات. |
| 26 | الوصف > 155 | رُفض | 159، والحد 110–160؛ و`hôtel patrimonial` مسرد. |
| 35 | «Où séjourner» ← «Votre séjour à Al-Ahsa» | رُفض | المسرد `nav-stay` (مسار التنقّل). |
| 42 | «la note y est récupérée» | رُفض | ذوقي؛ الحقل منهجي. |
| 45 | «tissage sadu» ← «textile» | رُفض | المسرد `sadu`. |
| 47, 48 | «pelouse» ← «espace vert» | رُفض | «مسطّح أخضر» أمام فندق = pelouse؛ `espace vert` أعم. |
| 50 | «espaces de détente» | رُفض | انظر الصف الأخير. |
| 51 | «luminaires suspendus» | رُفض | ذوقي. |
| 54 | «et chaises longues à côté» | قُبل معدَّلاً | ← `Piscine de Palma Chalets, avec des chaises longues à côté`: اسم بلا أداة معطوف على مركّب معرَّف. رُفض `bordée de` (إحاطة ليست في «بجانبه»). |
| 56 | «au design moderne» | رُفض | `design` فرنسية مستقرة لا دخيل تسويقي (§8.17). |
| 59 | عطف «et… et des» | قُبل معدَّلاً | ← `Un chalet avec piscine, jardin et coins salon extérieurs et intérieurs.` البنود بترتيبها. |
| 60 | التوازي | رُفض | ذوقي. |
| 62 | «piscine divisée» | رُفض | تقابل «مقسوم»؛ المقترح يُسقطها. |
| 65 | «réunions familiales» | رُفض | «الطلعات» = sorties (review). |
| 71 | «parking intérieur» | قُبل معدَّلاً | ← `un parking dans l’enceinte`: `parking intérieur` يُفهم مرآباً مغطّى؛ «داخلية» = داخل حدود الشاليه. |
| 74 | إعادة ترتيب | رُفض | ذوقي، والحالي مطابق. |
| 82 | «suit l’ancien style» ← «témoigne de» | رُفض | `témoigne de` عبارة مقيَّدة (§6) وتزيد دعوى. |
| 82 | «Les chambres sont huit suites» | قُبل معدَّلاً | ← `Les huit chambres sont des suites aux plafonds…`. |
| 82 | تكرار «tissage» في گلوس السدو | رُفض | گلوس المسرد حرفياً. |
| 82 | «pièces anciennes» ← «objets archéologiques» | قُبل معدَّلاً | ← `Des antiquités sont exposées`: «قطع أثرية» أقوى من `pièces anciennes`، و`archéologiques` توحي بالتنقيب. وعُدّل `un musée de pièces anciennes` في `dining:alkoot-hotel.body` («متحفاً بقطع أثرية»، المبنى نفسه) للاتساق. |
| 82 | «Depuis la porte…» | رُفض | تعديل review المعتمد. |
| 19…77 | «coin salon» آلي ← «espace de détente»… | رُفض | توحيد موثّق في review، والمقترح تنويع اعتباطي (§5). حكم المدير: §11 خاص بالمطاعم والمقاهي، والشاليهات على coin(s) salon en plein air. لكن **للمدير:** rulings §11 تقول «جلسات خارجية» ← `places assises en plein air`، وstay يستعمل `coins salon en plein air` في 7 مفاتيح؛ إن كان §11 عاماً لا للمطاعم وحدها فالتوحيد قرار مدير. |

## data-visa

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 1 | «Visas pour Al-Ahsa : choisissez la formule adaptée» | رُفض | يُسقط «السعودية». العنوان عُدّل بحكم المدير على «مسار» (أدناه): `Visa de visite saoudien pour Al-Ahsa : quel type choisir ?` (58؛ `choisissez votre type de visa` تتجاوز 60). |
| 2 | «public» جافة | رُفض | review: كل صيغة أوضح 163–180 (> 160). |
| 2 | «Planifiez dès maintenant» | رُفض | +16 نقطة ترميز فوق الحد؛ ومقترح CG الكامل يُسقط «في دقائق» و«اختر». |
| 3, 4, 9, 11, 94 | «visa de visite saoudien» | رُفض | `visa saoudien` تركيب فرنسي شائع؛ طلب مسرد يؤيده review. |
| 3 | «guide succinct» ← «pratique» | رُفض | «المختصر» = succinct؛ `pratique` معنى آخر. |
| 4 | «une seule étape» ← «une première étape» | رُفض | «بخطوة واحدة» حرفاً؛ المقترح يغيّر الدعوى. |
| 4 | «visa tourisme» | رُفض | محاكاة مقصودة لعبارة البحث «فيزا سياحية» (review). |
| 4 | «voies» ← «options» | قُبل معدَّلاً | حكم المدير 2026-12-06: «مسار» ← `type de visa` (لا `option`). `les huit types de visa… à qui s’adresse chacun, combien de temps il est valable`. وعُدّل الوصف: `8 types, public, validité et lien officiel` (158؛ مع «de visa» 167 > 160، و«visa» محمولة قبلها). |
| 4 | «combien de temps son visa est valable» | رُفض | يقابل «كم تدوم تأشيرته»؛ لا التباس. |
| 5 | «s’affichent» | رُفض | ذوقي. |
| 9 | الگلوسات و«souk» | رُفض | الأقواس بـ`ou` حكم review (§8.7، §9.10)؛ `souk` كلمة فرنسية (المسرد). |
| 9 | «lieux à découvrir» | رُفض | نص رابط إلى باب `Sites à visiter` (المسرد `nav-attractions`). |
| 9 | «Si c’est… que vous cherchez» | رُفض | ذوقي؛ التوكيد يقابل «تحديداً». |
| 10, 11, 12, 110 | «voie» | قُبل معدَّلاً | حكم المدير: `Choisissez votre type de visa`، `Les huit types de visa de visite saoudien en un coup d’œil`، ورأسا العمود `Type de visa`. |
| 18, 24, 27 | «jusqu’à» ← «… maximum» | رُفض | ذوقي في جدول. |
| 21 | «Validité d’un an» | رُفض | العمود نفسه «الصلاحية»؛ الأصل لا يكررها. |
| 23, 44, 54, 56, 101, 102, 104, 118 | «la omra» ← «l’omra» | قُبل | الإدغام واجب قبل الاسم المبدوء بصائت (كـ`l’oasis`). ثمانية مفاتيح، ومنها اسم الوزارة `Ministère du Hajj et de l’Omra`. |
| 30, 68 | «citoyen» ← «ressortissant saoudien» | رُفض | `saoudien` زيادة؛ «مواطن… في المملكة» محمولة في `du royaume`. |
| 35, 73, 125 | «Visa forfait» | رُفض (حكم المدير: يبقى، ويُرفع للمالك) | اسم رسمي بلا صيغة فرنسية متحقَّقة (review)؛ المقترح بـ`dans le cadre de` ممنوع (§8.18). |
| 41, 77 | «Visites multiples sur deux ans» | رُفض | ذوقي. |
| 44 | تجاوز 45 كلمة | رُفض | لا قيد طول على `who.text`؛ والمقترح يُسقط بنية الجملة. |
| 48 | العنوان ثقيل | رُفض | يحاكي «دليل…: زيارة الأحساء» ببنيته؛ ذوقي. |
| 60 | تكرار transit/escale/correspondance | رُفض | الأصل «المرور (التوقف)… ترانزيت»؛ review أزال التكرار الفعلي. |
| 68 | تجاوز 45 كلمة | رُفض | لا قيد؛ المقترح يحذف وقائع. |
| 68 | «ceux au premier degré» | قُبل معدَّلاً | ← `concerne les proches au premier degré des citoyens des pays du CCG (…) et les proches des résidents.` الوقائع كما هي. |
| 69, 72, 106 | «L’invitant» | رُفض | مصطلح إداري فرنسي مستعمل؛ المقترح أطول من تسمية زر. |
| 71 | «relation de travail» | قُبل معدَّلاً | ← `entretiennent des relations professionnelles`: `relation de travail` مصطلح علاقة العمل الأجيرة، والمقصود زيارة أعمال. |
| 74 | «dans le cadre d’un forfait» | رُفض | §8.18؛ `via` = «عبر» (§9.8). |
| 81, 130 | «King Fahd Causeway Authority» | رُفض | الاسم اللاتيني المعلن (STYLE §3)، review. |
| 81 | «poste frontière» ← «point d’entrée» | رُفض | السياق «براً من البحرين»، وتوحيد review مع data-transport. |
| 82, 83, 89, 92, 93, 94 | صياغات بديلة | رُفض | ذوقية؛ نصوص روابط وعناوين تطابق مقاصدها. |
| 91 | «les sites» ← «les lieux à découvrir» | رُفض | كـ[9]. |
| 100 | «par la voie des résidents» | قُبل معدَّلاً | حكم المدير: ← `au titre du type de visa des résidents des pays du CCG`. لا `voie` بمعنى المسار في أي دفعة أخرى (بحث في phase-3 كلها: موضعا data-emergency `voie de circulation` بمعنى الطريق، خارج الحكم). |
| 102 | «à l’exception du hajj» تتعلّق بالعمرة | قُبل معدَّلاً | ← `L’omra fait partie des activités autorisées avec le visa touristique électronique ; le hajj en est exclu.` (مع الإدغام). البنية العربية نفسها ملتبسة (علّة مصدر مسجّلة في review)؛ الفصل يقول ما تريده بلا زيادة. |
| 106 | الفاصلة قبل «et doit» | رُفض | جائزة بعد عبارة طويلة؛ ذوقي. |
| 108 | «visa d’escale» | رُفض | الأصل هنا «تأشيرة توقف» لا «المرور (التوقف)». |

## data-fruits

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 4, 5 | المفرد «Palmier / Arbre fruitier» | رُفض | تسمية بعد عدد (`2,5 millions`): العربية تُفرد التمييز والفرنسية تجمع. |
| 6 | «À la découverte des fruits» | رُفض | ذوقي، و`découverte` مقيَّدة (§6). |
| 16 | «Presque disparue» ← «En voie de disparition» | رُفض | «شبه منقرض» = presque disparu(e) (المسرد `ahsa-pomegranate`)؛ `en voie de` تُضعف. الجنس للتكامل (review). |
| 19 | «répertorié» | رُفض | ذوقي (§9.1). |
| 21 | «Fiabilité des informations» | رُفض | «دقة» = exactitude. |
| 30 | «la principale production agricole» | رُفض | ذوقي؛ «المحصول الأول» = première culture. |
| 30 | «estiment diversement» | قُبل معدَّلاً | ← `Les estimations des rapports officiels sur leur production annuelle varient entre…`: الفاعل («التقارير الرسمية») باقٍ. |
| 34, 39, 44, 49, 54 | «Dattes fraîches (routab) / pleinement mûres (tamr)» | رُفض | المسرد `dates` (الرطب `dattes fraîches (routab)`)، والگلوسان مرة في `heroSum` و`barhi.pre`. |
| 35 | «Emblème… et la plus célèbre de toutes» | رُفض | ذوقي. |
| 40 | «Deuxième variété la plus célèbre» | رُفض | فرنسية سليمة. |
| 40 | «texture épaisse» ← «chair épaisse» | قُبل | السماكة للّب لا للقوام (§9.4). |
| 40 | «stockage» ← «conservation» | رُفض | `se conserve` قبلها في الجملة نفسها؛ تكرار. |
| 45 | «L’une des plus anciennes variétés…» | رُفض | ذوقي؛ ويكرر `variétés` بعدها. |
| 50 | شرح «balah» | رُفض | المقترح يضيف «ferme»؛ والمراحل الثلاث مشروحة في الجملة التالية. |
| 50 | «Elle se consomme ainsi» | رُفض | ذوقي. |
| 53 | «Bawakir» اسم جنس | رُفض | المسرد `bawakir`. |
| 55 | «inaugurent les Bawakir» | رُفض | مصطلح المسرد معرَّف في اسم البطاقة. |
| 55 | «les routab tardifs… se prolongent» | قُبل معدَّلاً | ← `la saison des routab tardifs… se prolonge jusqu’à la mi-août`. |
| 61 | «écorce» ← «peau» | رُفض | `écorce` للحمضيات صحيحة، ومتسقة مع `atranj`. |
| 61 | «arbres à lomi» ← «limettiers» | رُفض | rulings §9 (`lomi` لـ«اللومي»)، و«شجرة لومي» في الأصل؛ review. |
| 61 | «vieilli» ← «affiné» | رُفض | «المعتّق» = vieilli. |
| 61 | «ancestrale» | قُبل معدَّلاً | ← `Une coutume estivale bien ancrée à Al-Ahsa`: «أصيلة» رسوخ لا قِدم أسلاف. وعُدّلت الجملة العربية نفسها في `events:lomi.sections.0.ps.1` للاتساق. |
| 61 | «lomi Hasawi» ← «d’Al-Ahsa» | رُفض | علم مستثنى (المسرد `lomi-exhibition`، rulings §9). |
| 64 | «(atranj ou utruj)» | رُفض | المسرد `atranj` = `le cédrat (atranj)`. |
| 68 | «une tranche coupée» | قُبل معدَّلاً | ← `Melons d’Al-Ahsa et une tranche` (حشو). رُفض `tranche de melon` (تكرار). |
| 72 | «est issue de la sélection agricole…» | قُبل | «تكوّنت بالانتخاب الزراعي»: `s’est formée par` غير طبيعية، و«الزراعي» ساقطة. |
| 72 | «hydratation de l’organisme» | رُفض | ذوقي. |
| 77 | «tirant sur le citron» | قُبل معدَّلاً | ← `tire sur le vert citron clair`: اللون واحد، والميل («المائل») محفوظ. |
| 77 | «çà et là» و«vergers» | رُفض | ذوقي، والمسرد `jardin`. |
| 77 | «statistique… du nombre de ses arbres» | قُبل معدَّلاً | ← `aucune statistique précise sur le nombre de figuiers`. |
| 82–83 | الاسم العلمي ساقط | رُفض | بنيوي: `pre`/`post` شطرا النبذة حول وسم الاسم العلمي (constraints). |
| 82 | «les anciens» ← «les personnes âgées» | قُبل معدَّلاً | ← `qu’adorent les aînés`: «كبار السن» أحياء اليوم. المسافة الختامية محفوظة. |
| 83 | «remèdes traditionnels… troubles digestifs» | رُفض | `traditionnels` تكرر `traditionnellement`؛ «للجهاز الهضمي» حرفاً. |
| 87 | تكرار «Été» | رُفض | قالب «الفصل: التفصيل» موحّد في كل البطاقات، والأصل يكرر. |
| 88 | «saison d’été» | رُفض | ذوقي. |
| 89 | «une demi-grenade» | رُفض | الصيغة `une moitié de fruit` موحّدة في ثلاثة نصوص بديلة (lomi، pomegranate، papaya) كما في الأصل «نصف ثمرة». |
| 92 | «douceur» ← «saveur si sucrée» | رُفض | `douceur` لثمرة = حلاوة. |
| 92 | «vergers» | رُفض | المسرد. |
| 97 | «mûrit» ← «fructifie» | قُبل معدَّلاً | ← `qui donne ses fruits en été`: «تثمر» حمل لا نضج. |
| 99 | ترتيب «Tas de mûres…» | قُبل معدَّلاً | ← `Tas de mûres rouges et noires d’Al-Ahsa`. |
| 103 | «Fruit printanier dont la saison…» | رُفض | ذوقي. |
| 103 | «lorsque les dernières vagues de froid prennent fin» | رُفض | أثقل، والمعنى واحد. |
| 103 | «potentiel économique prometteur» | رُفض | تعديل review المعتمد؛ «potentiel… prometteur» حشو. |
| 106 | «nabq» | رُفض | المسرد `ahsa-kanar` = `nabk`. |
| 108 | «berceau» | قُبل معدَّلاً | ← `son terreau fertile`: `berceau` يدّعي المنشأ، و«محضنها» حاضنة. رُفض مقترح CG (يُسقط «ظلت»). |
| 108 | «les types poire et indien» | رُفض (للمالك) | قراءة سائغة (الأصل لم ينصّص الاسمين)، مرفوعة في review للمالك. |
| 108 | «s’accompagne de chants» | قُبل معدَّلاً | ← `est associé à des chants populaires qui lui sont propres`: «يرتبط» ارتباط لا مصاحبة كل شراء. |
| 109 | «Calendrier saisonnier…» | رُفض | ذوقي، والقوس يقابل «كما في بطاقات الثمار». |

## الخلاصة

- **قُبل 9، قُبل معدَّلاً 36، رُفض 126** (171 ملاحظة). `edits.json`: 52 مدخلاً في 8 دفعات (attr-04 ×5، attr-01 ×3، data-unesco ×5، stay ×6، dining-a ×3، data-visa ×18، data-fruits ×11، data-events ×1).
- القيود بعد التعديل: `qaisariyah::fm.answer` 43 كلمة (35–45)، `qaisariyah::fm.description` 145 نقطة ترميز (120–158) وجملتاه جزءان حرفيان من الإجابة الجديدة، `unesco:page.seoTitle` 59 (30–60)، `visa:seo.title` 58 (≤ 60)، `visa:seo.description` 158 (140–160). لم يُمسّ حقل آخر مقيَّد.
- **وصف القيصرية (حكم المدير):** الحمولة الكاملة للوصف العربي لا تتسع (مقيس ≥ 167 مع المواعيد)؛ المقترح يحمل أربعاً من خمس وقائعه بلا زيادة، والساقط (المواعيد) في البطاقة و`faq.0.a`. ثمنه في الإجابة: «plus de deux siècles» ينتقل إلى `faq.4.a`/`body.p01` وحدهما، وتعود «حي الرفعة». إن فضّل المدير بقاء «القرنين» في الإجابة فالبديل إبقاء الحالي كما هو (لا صيغة تحمل الاثنين في 45 كلمة).

### أحكام المدير (2026-12-06) ومقترحات المسرد
1. **«مسار» (التأشيرة) ← `type de visa`** (الجمع `types de visa`): طُبّق في 8 مفاتيح من data-visa (العنوان، الوصف، المقدمة، عنوان الجدول، تعليقه، رأسا العمودين، `faq.items.2.a`). مقترح مدخل مسرد.
2. **«تأشيرة الباقة» ← `visa forfait`** يبقى (غير مؤكد)، ويُرفع للمالك.
3. **«جبل بريقا» ← `le Jabal Burayqa`** بلا گلوس (حكم المدير).
4. **مقترحا مدخلين للمسرد (التطبيق لاحقاً):** `l’omra` (اسم مؤنث بإدغام دائم؛ و`le ministère du Hajj et de l’Omra`)، و«قطع أثرية» ← `antiquités` (stay وdining-a).
5. **rulings §11 `places assises en plein air`** خاص بالمطاعم والمقاهي؛ في الشاليهات تبقى `coin(s) salon en plein air`. لا تعديل في stay.
6. **«(يفتح في خرائط قوقل، نافذة جديدة)» ← `(s’ouvre dans Google Maps, dans une nouvelle fenêtre)`** موحّداً مع `(s’ouvre dans une nouvelle fenêtre)`.
7. **`hasawi-needlework` (`la couture Hasawi`)**: يُضاف اعتراض CG (القيصرية [20]) إلى الاعتراضات المنتظرة عند المالك؛ مقترحه مرفوض لأنه يُسقط العلم المستثنى.
8. **وصف القيصرية وإجابتها:** أقرّهما المدير (145 نقطة ترميز، 43 كلمة).
