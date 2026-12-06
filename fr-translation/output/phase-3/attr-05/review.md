# attr-05 — مراجعة لغوية (réviseur)

المصدر: `fr.json` مقابل `ar.json` مفتاحاً مفتاحاً (105 مفاتيح، 9 معالم). المخرج: `fr.rev.json` (المفاتيح نفسها بالترتيب نفسه، مطبَّع بـ`normalizeFr`).

## 1. التعديلات

| # | المفتاح | قبل | بعد | الفئة | السبب والدليل |
|---|---|---|---|---|---|
| 1 | `kanzan::body.p01` | En bordure orientale de l’Oasis du Nord, à environ 15 km… | Dans le nord de l’oasis, sur sa bordure orientale, à environ 15 km… | terminologie / fidélité | حكم rulings §5: «الواحة الشمالية» هنا وصف جغرافي («على الحافة الشرقية للواحة الشمالية»)، ولا إحالة في الفقرة إلى اليونسكو؛ والجبل على الحافة خارج النخيل، فصيغة المكوّن `l’Oasis du Nord` بكبيرة تُثبت دعوى إدراج لم يقلها الأصل (نظير جبل القارة الذي لا يوصف بموقع يونسكو). صيغة الحكم الجغرافية `le nord de l’oasis`. |
| 2 | `kanzan::body.p01` | nom sous lequel le connaissent les livres d’histoire, alors qu’il est aujourd’hui surtout connu… | nom que lui donnent les livres d’histoire, alors qu’il est aujourd’hui surtout connu… | naturel | تكرار `connaissent … connu` في جملة واحدة؛ «الاسم الذي عرفته به كتب التاريخ» محفوظ. |
| 3 | `kanzan::body.p01` | Son sable fin et propre en a fait… | Le sable fin et propre du massif en a fait… | langue | STYLE §9.9: `Son` يأتي بعد جملة المعركة وآخر سابق له «le prince Saad»؛ الأصل «رماله» يعود على الكتلة. |
| 4 | `kanzan::fm.description` | …Son sable fin et propre en a fait une destination prisée. | …Le sable fin et propre du massif en a fait une destination prisée. | langue | تبعاً للتعديل 3 كي تبقى الجملة جزءاً حرفياً من المتن (153 نقطة ترميز). |
| 5 | `shaban::body.p01` | elle porte aussi un autre nom local | elle porte un autre nom local | langue | حشو `aussi` مع `autre`؛ الأصل «وله تسمية محلية أخرى». |
| 6 | `shaban::body.p02` | …royaume de Bahreïn], où l’on se rafraîchit dans ses grottes » | …royaume de Bahreïn] ; on se rafraîchit dans ses grottes » | langue | `où … ses` حشو نحوي (الظرف الموصول والضمير معاً)؛ الأصل «يتبرّد بكهافه». |
| 7 | `shaban::body.p02` | le nom Al-Shaban est resté attaché à la montagne voisine | le nom Al-Shaban s’est fixé sur la montagne voisine | fidélité | «استقر اسم الشبعان علماً على هذا الجبل المجاور»: `est resté` يوحي باستمرار تسمية قائمة على الجبل المجاور، والأصل انتقال الاسم إليه واستقراره. |
| 8 | `shaban::body.p02` | l’histoire des grottes de la montagne célèbre | l’histoire des grottes de la célèbre montagne | naturel | الصفة بعد الاسم مع أداة التعريف تُقرأ «الجبل المشهور من بين جبال»؛ «الجبل الشهير» إحالة على المذكور قبلها، وتقديم الصفة هو المألوف. |
| 9 | `arbaa::body.p01` | …au nord de la montagne, l’une des destinations les plus connues du sud d’Al-Ahsa… | …au nord de la montagne, qui compte parmi les destinations les plus connues du sud d’Al-Ahsa… | naturel | البدل العاري بعد «Al-Taraf … la montagne» يحتمل عوده على البلدة؛ الأصل «وهو من أشهر وجهات…» يعود على الجبل. الموصول يحسم المرجع (§8.7). |
| 10 | `salwa-beach::body.p01` | où se trouve la porte terrestre du royaume vers le Qatar | où se trouve le point de passage terrestre du royaume vers le Qatar | naturel | «بوابة المملكة البرية إلى قطر» = المنفذ البري؛ `porte terrestre` محاكاة للمجاز العربي غير مستعملة فرنسياً (§9.3). |
| 11 | `uqair-beach::fm.answer` | …lieux de villégiature estivale du littoral. Adaptée aux familles et aux photographes, elle jouxte le port historique. | …lieux de villégiature estivale du golfe Arabique. Adaptée aux familles, elle jouxte le port historique d’Al-Uqair. | fidélité / terminologie | «من أقدم وجهات الاصطياف **على الخليج**»: `du littoral` يضيّق الدعوى إلى ساحل غير مسمّى، والخليج `golfe Arabique` دائماً (قرار المالك، والمتن نفسه `du golfe Arabique`). كلفة الكلمة الزائدة: سقطت «هواة التصوير» (في المتن p02 والسؤال 2؛ حذف مأذون rulings §7)، فزال معها تعدد مقابل «هواة التصوير» في الصفحة (`photographes` / `amateurs de photographie`، §9.8)، وعاد اسم الميناء كما في المتن والسؤال 3. 44 كلمة؛ والوصف ما زال جزءاً حرفياً منها. |

الحصيلة: **11 تعديلاً في 7 مفاتيح** (من 105): fidélité 2 (1 منها مشترك مع terminologie) · terminologie 2 · naturel 4 · langue 4 (منها توابع). لا تعديل في البطاقات ولا الأسئلة.

## 2. أحكام الموضع التي طُلب الحكم فيها

1. **«الواحة الشمالية» في كنزان (rulings §5):** جغرافي ← `le nord de l’oasis` (التعديل 1). القرينة: الجملة تحدّد موضع الكتلة («الحافة الشرقية… على نحو 15 كيلومتراً شمال شرق الهفوف») ولا تذكر اليونسكو، والكتلة رملية صخرية خارج النخيل؛ صيغة المكوّن تُسند إلى الجبل إدراجاً لم يقله الأصل. ويُعرض على المالك إن كان قصد المكوّن.
2. **شرح الاسمين (rulings §6):** يبقيان كما هما.
   - الشبعان: `Ce nom, qui signifie « le rassasié », lui viendrait des palmiers et des eaux… au point de le rassasier`: الأصل يبني الجملة على الاسم («سُمي بذلك… حتى شبع») ولا تُفهم بدونه؛ كلمتان، مرة واحدة. والشرطي `viendrait` مقابل «وقيل».
   - الأربع: `d’où le nom de la montagne, qui signifie « les quatre »`: «ومن هنا جاء الاسم» لا تُفهم بلا معنى الاسم؛ كلمتان، مرة واحدة.
3. **`l’oasis` في إجابة الأصفر:** يبقى `au nord-est de l’oasis d’Al-Ahsa` في الإجابة والوصف. القياس: `de la palmeraie de l’oasis` يجعل الإجابة **48 كلمة** (> 45) والوصف **174** نقطة ترميز (> 158)؛ و`des palmeraies d’Al-Ahsa` (بلا «واحة») يجعل الوصف 162. الحذف مأذون في الإجابة (rulings §7) ولا معلومة تسقط من الصفحة: «نخيل الواحة» قائمة بـ`palmeraie` في `fm.area` والسؤال 1 و`body.p02`. ولا خرق لـC15 في أي صيغة (الدعوى هنا موقع لا «أكبر واحة»).

## 3. ما أبقيته مع ملاحظة

- `asfar::fm.answer` `il est plus beau au couchant` لـ«أجمل أوقاتها عند الغروب»: المقارنة الضمنية مألوفة فرنسياً، والصيغة التامة `c’est au coucher du soleil qu’il est le plus beau` (في المتن) لا تتسع لحد 45.
- `asfar::fm.answer` `Halte migratoire en plein désert` لـ«مسطّح مائي وسط الصحراء صار محطةً للطيور المهاجرة»: ضغط مأذون (المتن p01 يحمل الجملة كاملة).
- `salwa-beach::body.p01` `Salwa dépend du gouvernorat d’Al-Ahsa` بلا `administrativement`: المترجم أسقطها كي يتسع الوصف، وهذا تعديل للمتن لأجل حدّ (rulings §7 يمنعه)؛ لكن `dépendre du gouvernorat` إداري بطبعه فلا تسقط واقعة. أبقيتها؛ ويُعرض إن أراد المدير `relève administrativement du gouvernorat` في المتن مع وصف من جملة أخرى.
- `kanzan::body.p01` `la mosquée Jawatha, édifice ancien`: ثقيلة لكنها صيغة المسرد `athari` (ancien بعد الاسم)، و`historique` مرفوضة في r2 و`ancienne mosquée` faux ami.
- `arbaa::body.p01` `un projet d’humanisation de la route`: غير مألوف للقارئ العام لكنه على صيغة المسرد `humanising-cities` (غير مؤكد).
- `uqair-beach::fm.answer` تكرار `golfe Arabique` في جملة واحدة: يطابق تكرار الأصل («ساحل الخليج العربي… على الخليج»)، والبديل يكسر حرفية الوصف أو حدّه.
- `tuwaither::body.p01` `comme souvent dans les collines sédimentaires` لـ«على عادة تلال الأحساء الرسوبية»: مقبولة.

## 4. علل الأصل (تُسجَّل ولا تُصلح)

- بطاقات الزيارة في ستة معالم تكرر «المواعيد والدخول» مع «المواعيد» و«الرسوم» (ملاحظة المترجم ج1): أُبقيت بقيم rulings §1.
- `asfar`: دعوى «من أكبر التجمعات المائية في منطقة الخليج العربي» في الإجابة والوصف وليست في المتن؛ و«تعبرها… وتستقرّ فيها» في جملتين متتاليتين (ج3، ج4).
- `kanzan::body.p01`: «في عهد الملك عبدالعزيز» عن معركة 1333هـ/1915م، ولقب «الملك» لم يكن له يومئذ (كان أمير نجد). نُقل `le roi Abdulaziz` كما في الأصل.
- `kanzan-park`: العنوان «منتزه جبل كنزان (الشعبة)» والاسم الرسمي في المتن «منتزه جبل الشعبة».

## 5. المسرد (طلبات المترجم في notes.md د)

أؤيد: `le quartier Al-Qaw’` (يطابق rulings §5 حرفياً) · `Al-Jurn` · `le désert d’Al-Jafurah` · `Yaqut Al-Hamawi` · `le prince Saad` و`est tombé au combat` · `la montagne Al-Shu’bah` · `« parc de la montagne Al-Shu’bah »` · `une tyrolienne` · `un téléphérique` · `des cascades artificielles` · `une réserve naturelle` · `emplacements` و`points d’approvisionnement en eau et de vidange` · `ombrières` · `collines` للهضاب · `les sorties dans le désert` · `la randonnée` · `Site naturel` · `la fiche de visite`.

أعترض أو أقيّد:
- **الواحة الشمالية:** لا يُستعمل `l’Oasis du Nord` إلا حيث يحيل الأصل إلى المكوّن؛ اقتراح مدخل وصفي `le nord de l’oasis` (جغرافي) بجوار `comp-1563-002`.
- **أنسنة الطريق:** البديل المقترح `un projet de réaménagement à l’échelle du piéton` يضيف «المشاة» ولم يقله الأصل هنا؛ أفضّل بقاء `humanisation` اتساقاً مع `humanising-cities` حتى يحكم المالك.
- **عربات الكرفان:** `caravanes` تكفي؛ `camping-cars et caravanes` تفسير لم يقله الأصل.
- **التطعيس:** `la conduite sur les dunes` مقبولة مؤقتاً (غير مؤكد).
- **`« Ouvrir dans Google Maps »`:** على rulings §1، ويُطابَق مع `det.openMaps` عند التكامل.

## 6. ما يحتاج حكم المدير

1. الواحة الشمالية في كنزان: هل أراد الأصل المكوّن 1563-002؟ (طُبّق الجغرافي).
2. `salwa-beach` «إدارياً»: قبول الإسقاط في المتن، أم إعادتها وتغيير جملة الوصف؟
3. تكرار `golfe Arabique` في إجابة العقير: مقبول، أم يُرخَّص `de ce golfe` للإحالة الثانية في الحقول المقيّدة؟

## 7. التحقق

سكربت node خارج المستودع: المفاتيح 105 مطابقة لـ`ar.json` و`fr.json` عدداً وترتيباً · `fm.answer`: asfar 45، uqair-beach 44 كلمة · `fm.description` (نقاط ترميز): tuwaither 134، arbaa 131، shaban 143، thulaim 144، kanzan 153، kanzan-park 142، asfar 158، salwa-beach 145، uqair-beach 135، وكل جملة جزء حرفي من الإجابة أو `summary_fr` أو المتن المراجَع · C21: لا رقم في الأسئلة إلا وهو في المتن أو البطاقة · C15 سليم · لا حرف عربي ولا شرطة طويلة ولا U+202F ولا ماركداون في المتن · `golfe` دائماً `golfe Arabique` · `normalizeFr` ثابت و`lintFr` حقلاً حقلاً ومعلماً معلماً: **صفر خطأ، صفر تنبيه**.

## 8. الدرجات بعد التصحيح (/10)

| المعيار | الدرجة | ما يمنع 9 أو 10 |
|---|---|---|
| الدقة والأمانة | 9 | ضغط الإجابتين المفروض بالحد |
| الطبيعية والسلاسة | 8,5 | جمل متن طويلة بمحاكاة لتراكم العطف العربي (tuwaither، kanzan)، و`édifice ancien` |
| المصطلحات واتساقها | 9 | مداخل غير مؤكدة (التطعيس، الأنسنة، glisse) |
| الملاءمة الثقافية والأسلوب السياحي | 9 | — |
| سلامة اللغة والطباعة | 9,5 | — |
| اكتمال التوطين | 9 | `humanisation de la route` غامضة للقارئ العام |
