# data-events — ملاحظات المترجم

239 مفتاحاً، بالترتيب نفسه في `ar.json`. طُبِّعت الطباعة بـ`normalizeFr` (U+00A0، الفاصلة العليا ’). `node tools/fr-typo.mjs lint phase-3`: صفر خطأ وصفر تنبيه في هذه الدفعة. حدود SEO كلها داخل 30–60 و110–160 (القياس بنقاط الترميز في آخر الملف).

## (أ) مواضع استُشيرت فيها الإنجليزية
- `EventsView.nowBadge` «نحن الآن هنا»: الإنجليزية «You are here now». أبقيتُ ضمير المتكلم العربي: `Nous sommes ici maintenant` (مرجّح؛ الشارة تعلّم موضع اليوم في الروزنامة).
- `events:bisht.acts.1` «ورش تعليم الحياكة»: الإنجليزية «Bisht-making workshops». ترجمتُ العربية: `Ateliers d’initiation à la couture`، و«الحياكة» ← `couture` على مدخل المسرد `hasawi-needlework` (المسرد نفسه يذكر أن المقابل غير محسوم بين couture وbroderie).
- `events:kafu-nights.span` «ليالٍ رمضانية ممتدة» ← `Nuits du ramadan, sur une longue période`. و«ممتد» ← `longue` في المفاتيح الثلاثة (`kafu-nights.span`، `wafrah-winter.span`، `horse-racing.span`).

## (ب) تعارض العربية والإنجليزية (العربية حاكمة)
- `events:kafu-nights.intro`: الإنجليزية تزيد جملتين ليستا في العربية (اشتقاق «كفو» من فعل بمعنى «يُكافأ»، وشرح «الغبقة» وجبةً وعادة في ليالي رمضان بدول الخليج). لم تُترجما. إن أُريدتا في الفرنسية فتُضافان إلى العربية أولاً.
- `events:lomi.intro`: الإنجليزية تذكر اسماً ثالثاً للمعرض («Al-Ahsa Lemon Festival») غائباً عن العربية. لم يُضف.
- `events:lomi.acts.0` «معارض منتجات اللومي»: الإنجليزية «Lomi (dried lime) product shows» تصف اللومي بالمجفف؛ العربية بلا وصف ← `Expositions de produits à base de lomi`.
- `events:lomi.sections.0.ps.1`: العربية تشرح «الجميد» بين قوسين؛ الإنجليزية تُسقطه. أُبقي الشرح.
- `EventsView.seoDesc`: الإنجليزية تذكر معرض اللومي؛ العربية تذكر مهرجان التمور المصنّعة وشتاء العقير. اتُّبعت العربية.

## (ج) أخطاء أو التباسات في الأصل العربي (سُجّلت ولم تُصلح)
- `events:kafu-nights.seoDesc`: «شهر رمضان المبارك، خلال شهر رمضان» تكرار ناتج عن تركيب الحقلين `season` و`time` آلياً. دمجتهما الفرنسية في `Pendant le mois béni du ramadan` (الواقعتان باقيتان).
- `events:lomi.related.0.label` «في صفحة ثمار الأحساء»، واسم الصفحة في التنقل «ثمار الواحة» (`Fruits de l’oasis` في المسرد). نقلتُ ما في الأصل `« Fruits d’Al-Ahsa »`؛ يطابقه التكامل بالعنوان الفرنسي النهائي للصفحة (STYLE §9.13).
- `events:lomi.intro` «معرض الليمون الحساوي»: اسم بديل للمعرض، فبقي `Hasawi` (علم مستثنى؛ README-data يعدّه إيجابياً كاذباً).
- `events:lomi.sections.0.h`/`ps.0`/`faq.4`: «اللومي الأحسائي» هنا الثمرة **الطازجة** الخضراء. گلوس المسرد لـ`lomi` («citron vert séché») يناقضها، فلم أستعمله في هذه الصفحة؛ والفقرة نفسها تعرّف اللومي. وصيغة المسرد `hasawi-lime` («le citron vert Hasawi (Bin Zuhairi)») لم تُستعمل حرفياً لأن الفقرة تفرّق بين الاسمين («اللومي الأحسائي… ويسمّيه كثيرون الليمون الأحسائي»): `Le lomi d’Al-Ahsa (Bin Zuhairi), que beaucoup appellent citron vert d’Al-Ahsa` (حكم rulings §2: رسم الأصل يحكم). **يُعرض على المدير**: گلوس `lomi` في المسرد يحتاج تقييداً بسياق الطبخ.

## (د) glossary-requests — أعلام ومصطلحات ليست في المسرد
| العربي | الصيغة المستعملة | الثقة | المصدر/الأساس |
|---|---|---|---|
| غرفة الأحساء | `la Chambre d’Al-Ahsa` | مرجّح | ترجمة بالقاعدة؛ لم يُفتح اسم فرنسي رسمي. الأصل لا يقول «التجارية» فلم تُضف |
| جامعة الملك فيصل | `l’université Roi-Faisal` (تسمية: `Université Roi-Faisal`) | غير مؤكد | على سابقة `king-abdullah-park` («Roi-Abdullah» بشرطة) |
| هيئة التراث | `la Commission du patrimoine` | غير مؤكد | rulings phase-3 §5 |
| وزارة الثقافة | `le ministère de la Culture` | مرجّح | rulings phase-3 §5 |
| ميدان الفروسية (بالأحساء) | `l’arène équestre (d’Al-Ahsa)` | غير مؤكد | ملاحظة المسرد في `horse-racing-season`. `hippodrome` أطبع فرنسياً، يُعرض على المدير |
| شارع السلام | `la rue Al-Salam` | مرجّح | نقحرة من الرسم العربي؛ اسم الجنس مترجم |
| طريق عين النجم | `la route d’Ain Najm` | مؤكد | ملاحظة المسرد `najm-park` |
| الغُبقة | `la « ghubqa »` | غير مؤكد | نقحرة من الرسم العربي المشكول (الغُبقة بالضم)؛ الإنجليزية «Ghabqa» تتبع النطق المحلي. بلا گلوس لأنها في تسمية نشاط قصيرة (rulings sample-1 §12)، والعربية لا تشرحها |
| الجميد | `le « jamid »` | غير مؤكد | نقحرة من الرسم العربي، والشرح من الأصل نفسه بين قوسين |
| البن زهيري | `Bin Zuhairi` | مؤكد | المسرد `hasawi-lime` |
| إيفينتو (منصة تذاكر) | `Evento` | مرجّح | الاسم اللاتيني في الإنجليزية (context.json) |
| الأسر المنتجة | `les familles productrices` | مرجّح | المصطلح السعودي «productive families»؛ `productrices` أطبع في الفرنسية |
| عربة طعام (فود ترك) | `camion-restaurant (food truck)` | مرجّح | الأصل يقرن العربية بالدخيل، فقُرنت الفرنسية بالدخيل كذلك |
| جلسات (عائلية/شتوية) | `espaces de convivialité` | مرجّح | «جلسات» = أماكن الجلوس المهيأة؛ وُحّدت في `lomi.faq.5.a` و`lomi.acts.4` و`wafrah-winter.acts.2`. أما «جلسات مجتمعية» في القيصرية فـ`rencontres communautaires` لأنها لقاءات لا أماكن |
| التقويم الهجري والميلادي | `les calendriers hégirien et grégorien` | مؤكد | Larousse |
| أبرز الأنشطة | `Principales activités` | — | تسمية |
| ساعات العمل | `Horaires` | — | rulings phase-3 §1 («المواعيد» ← Horaires)؛ لا تسمية أخرى في البطاقة نفسها |

## (هـ) قرارات توطين
- **صيغ العدد:** `one` بالمفرد، و`two`/`few`/`many`/`other` بالجمع `{n} jours` (constraints، rulings §8). لذلك تحمل مفاتيح `two` الأربعة `{n}` وليس في عربيّها نائب؛ مقصود.
- **`cd.live.*`:** وحدات العدّاد بجانب رقم متغيّر ← `j`، `h`، `min`، `s` (مختصرات ثابتة لا تتصرف: STYLE §8.13 يمنع الاتفاق المعلّق برقم).
- **الأزرار المتجاورة** `ctaBrowse`/`ctaPlan`: `ctaPlan` صيغة المسرد `Préparer votre voyage` (مصدر)، فجاء جاره بالمصدر أيضاً `Parcourir les sites` (STYLE §9.12). أما `lomi.related.1.label` فرابط دعوة منفرد ← `Préparez votre voyage à Al-Ahsa`.
- **`EventsView@answerAr` (قالب مركّب):** لم يُترجم بنائبه العربي. كُتب قالب فرنسي بمعاملات مسمّاة يطبّقه المطبِّق:
  `Cette page présente {count} à Al-Ahsa, qui reviennent chaque année à leur saison{examples}{oneOff} ; chacun a sa saison, son lieu et ses organisateurs.`
  - `{count}`: `un événement annuel` لـ1، و`N événements annuels` لما فوقه (نظير `evAr(nRecurring, 'سنوية', 'سنويتان')`).
  - `{examples}`: `, dont « A » et « B »` حين توجد أمثلة، وإلا فارغ.
  - `{oneOff}`: `, ainsi que les événements temporaires annoncés` حين توجد فعاليات مؤقتة، وإلا فارغ.
  - `EventsView@evAr` ← `un événement {x1}` (x1 الصفة الفرنسية `annuel`)، وهو مدرج في `{count}` أعلاه.
- **«م» بعد السنة** (`2026م`) أُسقطت: لا تقويم آخر في الجملة.
- «4 م – 12 منتصف الليل» ← `16 h – minuit` في البطاقة و`chaque jour 16 h – minuit` في الوصف؛ «5:00 إلى 11:00 مساءً» ← `de 17 h à 23 h`؛ «4:00 العصر» ← `16 h`؛ «بعد الظهر» ← `après-midi` (ليست «بعد العصر»).
- `ui:ev.social` و`horse-racing.sections.0.ps.0`: «حساب» ← `profil` لا `compte` (STYLE §8.15).
- «تقريباً» مع الشهر ← `… environ` في كل المواعيد التقريبية؛ «من نوفمبر تقريباً» ← `À partir de novembre environ`.
- «الأحسائي» صفةً ← `d’Al-Ahsa` في كل موضع؛ `Hasawi` في «البشت الحساوي» و«اللومي/الليمون الحساوي» وحدهما.
- «الخليجي» (المطبخ) ← `de la région du golfe Arabique` (المسرد `arabian-gulf-region`).

## (و) حذف فرضه حدّ الطول في أوصاف SEO (المحذوف باقٍ في حقول الصفحة)
| المفتاح | القياس | ما حُذف | أين بقي |
|---|---|---|---|
| `EventsView.seoDesc` | 153 | «ومواسمها السياحية»، «الأنشطة»، «بالأحساء» بعد مهرجان التمور | بطاقات الفعاليات |
| `events:bisht.seoDesc` | 160 | «التاريخي» بعد قصر إبراهيم | `bisht.place` |
| `events:qaisariyah-nights.seoDesc` | 159 | «التاريخي» بعد السوق؛ «أواخر الشتاء» ← `fin d’hiver` | `qaisariyah-nights.place`/`season` |
| `events:palm-village.after.seoDesc` | 158 | «أجنحة» من «أجنحة الحرفيين»؛ «الخوصيات» ← `vannerie de palme` | `palm-village.acts.2` |
| `events:uqair-winter.seoDesc` | 157 | «الشتاء» (الموسم؛ باقٍ في الاسم) | `uqair-winter.season` |
| `events:horse-racing.seoDesc` | 156 | «الخيل» بعد «سباقات» في الأنشطة (سياق «Saison des courses hippiques» يحمله) | `horse-racing.acts.0` |
| `events:creative-ahsa.seoDesc` | 155 | «الربيع»؛ «الخوصيات» ← `vannerie` | `creative-ahsa.season`/`acts.1` |
| `events:lomi.after.seoDesc` | 155 | «إعلان» و«موعد» (`suivez la Chambre d’Al-Ahsa`) | `EventDetailView.notice` |
| `events:dates-festival.seoTitle` | 55 | «في الأحساء» (الاسم وحده 38 نقطة) | المتن والوصف |

قياسات أخرى: العناوين 37–58، والأوصاف الباقية `kafu` 155، `palm-village` 158، `lomi` 152.
