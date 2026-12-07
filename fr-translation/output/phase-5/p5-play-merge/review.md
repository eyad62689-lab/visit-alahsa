# مراجعة p5-play-merge — «رحلة الدمج 2048» (124 مفتاحاً)

المراجع مستقل عن المترجم. قوبل كل مفتاح بالعربية جملةً جملة، ثم قُرئت الفرنسية وحدها قراءة لاعب فرنكوفوني. المرجع: `02-reviseur.md`، `STYLE.md`، المسرد، `markers.json`، `phase-5/RULINGS.md`.
**18 تصحيحاً** في `fr.rev.json`؛ `fr-typo fix` ثم `lint`: 0 خطأ، 0 تنبيه. `seoTitle` = 59 محرفاً، `seoDesc` = 152.

## التصحيحات

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `page.seoTitle` | Voyage de fusion 2048 : les nombres ouvrent les étapes d’Al-Ahsa (64) | Voyage de fusion 2048 : un jeu de nombres à travers Al-Ahsa (59) | localisation | الحد ≤ 60. «لعبة أرقام» عادت صريحة؛ «تفتح محطات» صارت «à travers Al-Ahsa» (الاختزال يُسقط التفصيل، والمتن يحمله). لا واقعة زائفة. |
| `page.seoDesc` | … dans le navigateur … pour ouvrir … Trois niveaux, un tampon par étape, sans minuteur. (185) | Jeu 2048 gratuit en ligne : fusionnez les nombres égaux et ouvrez six étapes d’Al-Ahsa, de l’oasis de palmiers à Al-Uqair. Trois niveaux, sans minuteur. (152) | localisation | الحد ≤ 155. أُسقط «ختم لكل محطة» (موجود في `headP` و`howList.3.1`)، و«في المتصفح» صار «en ligne» (صحيح: لعبة على الموقع). بقيت: مجانية، الأرقام المتساوية، ست محطات، من واحة النخيل إلى العقير، ثلاثة مستويات، بلا مؤقت. |
| `stages.256.note` | Une étape aux airs de patrimoine et de souks. | Une étape dans l’atmosphère du patrimoine et des souks. | naturel | «من أجواء التراث والأسواق»؛ «avoir des airs de» لا تُبنى مع اسمين مجردين بلا أداة. |
| `page.headH` | Votre voyage commence par un pas | Votre voyage commence par un premier pas | naturel | «رحلتك تبدأ بخطوة» صدى المثل، ومقابله الفرنسي المستقر «commence par un premier pas»؛ بلا «premier» تبدو مترجمة. لا واقعة مضافة. |
| `page.levelLabel` | Choisissez le niveau du voyage (30/17) | Choisissez votre niveau (23) | localisation | تسمية قائمة اختيار؛ «مستوى الرحلة» هو المستوى الوحيد في اللعبة، فلا يضيع معنى. |
| `page.goal` | Objectif : formez la tuile (26/19) | Objectif : la tuile (19) | localisation | يُعرض «{goal} <b>64</b>» ← «Objectif : la tuile 64»؛ الفعل مفهوم من «Objectif». |
| `page.undo` | Annuler | Annuler le coup | localisation | «تراجع» و«إلغاء» (`cancel`) كانا كلاهما «Annuler». اخترت تمييز زر التراجع لا زر الإلغاء: «Annuler» هو المقابل الدقيق لـ«إلغاء» في النافذة، وأسماء الرصيد في الدفعة كلها «annulation(s)» (`helpNote`، `modeDesc.*`، `howList.4.1`) فيبقى المصطلح واحداً. «Retour» مرفوض لاصطدامه بـ`runtime.back` «Retour à mon voyage»، و«Revenir en arrière» أطول بلا فائدة. |
| `runtime.undoN` | Annuler ({n}) | Annuler le coup ({n}) | localisation | هذا هو النص الذي يحلّ فعلاً في الزر وقت التشغيل (`play-merge.js` سطر 220)، فيتبع `undo`. |
| `runtime.undoNone` | Annulation indisponible (23/18) | Pas d’annulation (16) | localisation | يظهر في الزر نفسه في مستوى «خبير»؛ «التراجع غير متاح» محفوظ المعنى وأقصر. |
| `runtime.loseStatus` | … Réessayez ou annulez. | … Réessayez ou annulez un coup. | langue | «annulez» بلا مفعول تُقرأ «ألغِ» مطلقاً (تلتبس بالإلغاء)؛ المفعول يجعلها التراجع ويطابق `howList.4.1`. |
| `page.restart` | Recommencer l’étape (19/13) | Rejouer l’étape (15) | localisation | «إعادة المرحلة»؛ «rejouer» مستعملة أصلاً في `winFinalP` «rejouer les étapes»، فيتّحد المصطلح ويقصر الزر. |
| `runtime.restartH` | Recommencer cette étape ? (25/19) | Rejouer cette étape ? (21) | localisation | عنوان نافذة زر `restart`، يتبعه. زر التأكيد `confirmYes` «Recommencer» («ابدأ من جديد») باقٍ. |
| `page.howList.4.1` | … Vous pouvez recommencer l’étape, … | … Vous pouvez rejouer l’étape, … | terminologie | يطابق تسمية الزر `restart`. |
| `page.youAreIn` | Étape actuelle | Vous êtes à l’étape | fidélité | «أنت الآن في»: المخاطبة واقعة (STYLE §9.6). المترجم محقّ أن «Vous êtes à Lac Al-Asfar» لا تصحّ مع الاسم المجرد، لكن القالب (`PlayMergeView.astro` سطر 127) يضع التسمية في `<small>` فوق عنوان `<h2>`، فـ«Vous êtes à l’étape» / «Lac Al-Asfar» تصحّ نحواً وتحفظ المخاطبة. 19/14. |
| `page.howList.0.0` | Faites glisser sur le plateau (29/18) | Glissez sur le plateau (22) | localisation | يطابق `page.keys` «Glissez ou utilisez les flèches» («Glissez» مستقرة في واجهات اللمس الفرنسية). |
| `runtime.nextFinal` | Voyage terminé ! Voyez le résultat ✦ | Voyage terminé ! Découvrez le résultat ✦ | naturel | «Voyez le résultat» غير طبيعية في زر؛ والزر يتناوب في الموضع نفسه مع `nextStage` «Passez…» فيبقى أمراً بـvous (§9.12). |
| `runtime.switchP` | Un nouveau plateau commencera dans l’étape choisie. … | L’étape choisie commencera sur un nouveau plateau. … | naturel | «ستبدأ لوحة جديدة في المرحلة المختارة»؛ اللوحة لا «تبدأ» بالفرنسية، المرحلة تبدأ على لوحة. المعنى نفسه. |
| `runtime.restartP` | Un nouveau plateau commencera. … | L’étape recommencera sur un nouveau plateau. … | naturel | كسابقه. |

## المسائل التي طلب مدير المشروع حسمها

1. **SEO:** محسومة أعلاه (59 / 152).
2. **تراجع/إلغاء:** محسومة: `Annuler le coup` (و`Annuler le coup ({n})`) مقابل `Annuler`. `resultUndo` «Annuler et continuer» تُرك: مميَّز عن «Annuler» المجردة، ويظهر في نافذة النتيجة لا بجوار زر الإلغاء.
3. **السهم:** يُبقى `→`. السهم العربي `←` في سياق RTL يشير إلى الأمام (اتجاه القراءة)، فمقصوده «إلى التالي»؛ مقابله في LTR هو `→`، وهو ما تستعمله الإنجليزية أيضاً. الإبقاء على `←` يعكس المعنى (رجوع). المفاتيح: `page.next`، `runtime.nextBtn`، `runtime.nextStage`.
4. **`youAreIn`:** لم يُبقَ «Étape actuelle» ولم يُرجَع للحرفي «Vous êtes à»؛ الصيغة الوسطى «Vous êtes à l’étape» (السبب في الجدول).
5. **التسميات الطويلة:** قُصّرت `levelLabel` (30←23)، `goal` (26←19)، `restart` (19←15)، `restartH` (25←21)، `howList.0.0` (29←22)، `undoNone` (23←16). وطالت عمداً `undo` (7←15) و`undoN` (13←21) ثمناً للتمييز عن «Annuler».

### ما لم يُقصَّر (والسبب)
- `stages.64.name` «Oasis de palmiers» (17/10): نصّ حكم المرحلة 2 ملزم.
- `highest` «Plus grande tuile» (17/12): لا مقابل أقصر بلا رطانة («Tuile max»).
- `next` / `nextBtn` «Étape suivante →» (16/12): حذف الاسم يُسقط المعنى.
- `levels.easy` «Explorateur · facile» (20/15)، `levels.hard` «Expert · difficile» (18/13): أسماء المستويات مثبتة.
- `help` «Comment jouer ?» (15/11): الصيغة القياسية.
- `demo` «Essayez la fusion» (17/11): «Essayez» وحدها تُسقط المفعول.
- `locked` «Verrouillée · » (14/9): المصطلح القياسي في الألعاب؛ «Fermée» تلتبس.
- `runtime.goal` «Objectif {n}» (12/8): لا أقصر.
- `modeDesc.hard` (54/41): ثلاث وقائع لا تُختزل.
- `welcomeDone` (57/43): سطر حالة لا زر، والاختصار يُسقط «رحلتك».
- `undo`/`undoN`: طالتا (أعلاه)؛ يُقاس عرض الزر في القالب عند التكامل.
- `youAreIn` (19/14) و`nextFinal` (40/35): تجاوز طفيف في نص غير زرّي أو زر عريض.

## ما فُحص وتُرك
- الأرقام والنوائب (`{n}` `{m}` `{t}` `{r}` `{c}` `{v}` `{s}` `{x}` `{a}` `{b}`) مطابقة في المفاتيح الـ124 (فحص آلي)؛ `5×5`، `4×4`، `20 %`، `2048`، `1 sur 6` سليمة.
- الأعلام بصيغ المسرد و`fr_known`: Jabal Al-Qarah (بأداة `du` في المتن)، Souk Al-Qaisariyah وLac Al-Asfar بلا أداة في التسمية (حكم 2)، Qasr Ibrahim، Al-Uqair، Visit Al-Ahsa لاتينياً، Jeux de découverte، tampon، passeport de voyage، étape (حكم المرحلة).
- `stages.*.note/tip`، `lead`، `stripP`، `howList.*`، `helpNote`، رسائل التشغيل: الوقائع كاملة بلا زيادة. `gained` و`demoNote` بالجمع «points» صحيح (القيمة ≥ 4).
- `stages.128.note` «étape suivante» و`stages.512.note` «planification» و`stages.2048.note` «complétez les six tampons»: صحيحة وإن أمكن غيرها؛ لم تُبدَّل ذوقاً.
- `keys` «Glissez»: مقبولة (صيغة واجهات اللمس)، ومعها `board`/`start`/`stripP` «Faites glisser» في الجمل الكاملة، لا تعارض.
- `ready` «Prêt à partir»: ليست الصيغة الممنوعة في `markers.json` («Prêt(e)s à… ?» سؤالاً).
- علامات النص المولّد: لا شيء (لا ثلاثيات مضافة، لا خاتمة حِكَمية، لا شرطة طويلة).

## مرفوع بلا حسم
- **أصل عربي:** لا خطأ. ملاحظة فقط: «نقطة» مفردة مع `{n}`/`{b}` في `runtime.gained` و`runtime.demoNote` (التمييز العربي بعد العدد الكبير مفرد، فهو صحيح عربياً؛ الفرنسية بالجمع).
- **`étape` للمرحلة والمحطة معاً:** أوافق المترجم (بلا تعارض داخل اللعبة؛ «المستوى» = `niveau`). يُثبَّت في المسرد بطلب المترجم.
- **طلبات مسرد** (من `notes.md`): `annulation` للتراجع، `tuile`، `plateau`، `coup`، `minuteur` — أوافق؛ ويُضاف `Annuler le coup` تسميةً لزر التراجع، و`rejouer` لـ«إعادة المرحلة».
- **طول الأزرار:** `undo`/`undoN` تُقاس في القالب عند التكامل (حكم 9 يذكر ~30 %، والقياس الفعلي هو الحَكَم).

## الدرجات (بعد التصحيح) /10
| المعيار | الدرجة | ما يمنع 9 |
|---|---|---|
| الدقة والأمانة | 9 | — |
| الطبيعية والسلاسة | 8.5 | بعض تراكيب المذكرات (`planification`، `complétez les six tampons`) مقبولة لا مثالية. |
| المصطلحات واتساقها | 9 | — |
| الملاءمة الثقافية والأسلوب | 9 | — |
| سلامة اللغة والطباعة | 9.5 | — |
| اكتمال التوطين | 8.5 | تسميات أطول من الحيّز المرجعي لم تُقَس في القالب بعد (`undo`، `undoN`، `highest`، `next`). |
