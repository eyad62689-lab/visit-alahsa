# مراجعة data-markets-tools (المرحلة 3)

المراجَع: `fr.json` (308 مفاتيح) مقابل `ar.json`. المخرج: `fr.rev.json` (المفاتيح نفسها بالترتيب نفسه). طُبِّع بـ`normalizeFr`، و`lintFr` على كل قيمة: **صفر خطأ**. التنبيهات الثلاثة على مستوى الصفحة المجمّعة (النقطتان، الثلاثيات، الأقواس) قائمة في `fr.json` أصلاً، ومصدرها تسميات واجهة مستقلة وقوائم يعدّدها الأصل نفسه؛ زاد قوس واحد بتعديل `seoDesc` (5 ← 6).
التحقق بسكربت node: المفاتيح متطابقة ترتيباً (308)، النوائب محفوظة حرفياً في كل مفتاح، `markets:page.seoTitle` 59 و`tools:page.seoTitle` 60 (30–60)، `markets:page.seoDesc` 160 و`tools:page.seoDesc` 156 (110–160)، ولا حرف عربي ولا شرطة طويلة.

## التعديلات

| # | المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|---|
| 1 | `FarmersMarketsView@heroLead` | `compte {x1} en activité confirmée, dont {x2} à Al-Hofuf…` | `compte {x1} dont l’activité est confirmée, {x2} à Al-Hofuf…` | naturel | «ثبت قيام»: «en activité confirmée» تركيب غير فرنسي؛ والصيغة الجديدة هي صيغة `lead` في الصفحة نفسها («Six marchés dont l’activité est confirmée») فاتّحدت الصيغتان (STYLE §9.8). |
| 2 | `markets:page.seoDesc` | `…: producteurs d’Ain Al-Luwaimi et d’Umm Sab’ah, dattes de saison, légumes, souk du mercredi et haraj, sur Google Maps.` (152) | `…: deux de producteurs (Ain Al-Luwaimi, Umm Sab’ah), ceux des dattes de saison et des légumes, le souk du mercredi et le haraj.` (160) | fidélité · naturel | التعداد بعد «Six marchés :» كان يجعل «producteurs» و«dattes» و«légumes» أسواقاً بلا اسم السوق، و«سوقا المزارعين» يقتضي العدد. سقط «sur Google Maps» (حكم §7: باقٍ في `heroLead` و`lead` و`openMaps`). «أم سبعة» بلا «عين» كما في الأصل (علّة مصدر مسجّلة عند المترجم). |
| 3 | `markets:page.faqs.0.linkText` | `L’information dans le journal Al-Watan` | `L’article du journal Al-Watan` | naturel | «الخبر في صحيفة الوطن»: «l’information dans le journal» لا تُقال نصّاً لرابط؛ المقصود المادة المنشورة. |
| 4 | `markets:farmers-market-luwaimi.blurb` | `lomi d’Al-Ahsa (citron vert séché)` | `lomi d’Al-Ahsa (citron vert)` | terminologie · fidélité | rulings §9: `séché` لا تُضاف إلا حيث يقول الأصل «مجفف» أو السياق طبخ؛ هنا «محصول الواحة» في سوق مزارعين (سياق الثمرة). والإنجليزية «dried lime» لا تحكم. انظر «للمدير» 1 عن صيغة الشرح. |
| 5 | `markets:farmers-market-umm-sabaa.blurb` | `…du nord de l’oasis, qui alternent légumes-feuilles et légumes…` | `…du nord de l’oasis, dont l’offre alterne entre légumes-feuilles et légumes…` | langue | «qui» يعود نحوياً على «fermes» (الأقرب) والأصل «تتبدّل» للبسطات؛ «dont l’offre» يردّه إلى البسطات، ويوافق `mazrouiya.blurb` («l’offre change»). |
| 6 | `tools:page.seoDesc` | `Convertissez votre devise…, préparez votre valise et vérifiez votre fiche.` | `Convertissez en riyals saoudiens…, faites votre valise et vérifiez la fiche de votre appareil.` | fidélité · naturel | «قابس جهازك»: «votre fiche» وحدها تُقرأ «استمارتك/بطاقتك» خارج سياق الكهرباء، وسقط «جهازك». الطول فرض حذف «votre devise» (المفعول مفهوم) و`faites` بدل `préparez`؛ 156. |
| 7 | `tools:page.tabs.power.1` | `Votre fiche en Arabie saoudite` | `La fiche de votre appareil en Arabie saoudite` | fidélité | «قابس **جهازك** في السعودية»: سقط «جهازك»، و«Votre fiche» ملتبسة (fiche = استمارة). |
| 8 | `tools:page.power.socketDesc` | `…disposés en triangle, et un fusible.` | `…disposés en triangle, avec un fusible intégré.` | fidélité · langue | «وفيه منصهر»: الفرنسية السابقة تجعل المنصهر بنداً رابعاً معطوفاً على الأطراف؛ «intégré» = «فيه». |
| 9 | `tools:runtime.dayNext` | `Le lendemain` | `le lendemain` | typo · localisation | يُلصق في الكود بين قوسين بعد الساعة: `` ` (${R.dayNext})` `` (`src/scripts/travel-tools.ts` س259) ← «14:30 (le lendemain)». |
| 10 | `tools:runtime.dayPrev` | `La veille` | `la veille` | typo · localisation | كسابقه. |
| 11 | `tools:runtime.voltBad.1` | `Ne le branchez pas directement : la tension est hors de la plage de votre appareil.` | `Ne branchez pas votre appareil directement : la tension est hors de sa plage.` | langue | STYLE §9.9: ضمير بلا سابق في الرسالة (الرسالة تظهر منفردة)، فيُستبدل بالاسم؛ وأُبعد تكرار «appareil». |

## ما أُبقي مع اعتراض أو تعليق

- `tools:page.pack.kids` «الرفقة» ← `Compagnie`: تسمية حقل خياراه `Sans enfants / Avec des enfants`. «Compagnie» منفردةً تُقرأ «شركة» أيضاً. البديل الأوضح `Enfants` أو `Voyage avec enfants`؟ يغيّر لفظ الأصل، فأُبقي ويُعرض على المدير.
- `markets:haraj-al-ahsa.blurb` `objets populaires de collection` لـ«المقتنيات الشعبية»: مفهومة ثقيلة. لا بديل أدقّ بلا زيادة (`objets d’art populaire` تضيف «فناً»)، فأُبقيت.
- `markets:page.tips.0.1` `Dans les marchés du matin` (الأطبع `Sur les marchés`): ذوق، لا خطأ.
- `tools:runtime.inPlace` `À {place}` و`tools:runtime.gapNone` `à {city}`: مع `Le Caire` يخرج «À Le Caire» و«à Le Caire». أكّدتُ موضع الاستعمال: `inPlace` عنوان خانة النتيجة (`#tt-time-dst-title`) و`gapNone` رسالة. لا قالب فرنسي واحد يصحّ مع «Le Caire» بلا تصريف؛ يُرفع لوكيل التكامل (rulings §10: «ما يحتاج حلاً في الكود»): عمود `à` مصرَّف في `CITIES.fr` (`au Caire`) أو معامل مستقل. بقية القوالب سليمة مع كل القيم: `ahsaAhead/ahsaBehind` («sur Le Caire»، «sur Koweït»)، `sameTime`، و`fmtGap` («3 heures et 30 minutes»؛ الدالة `count` تعطي `w[1]` للواحد و`${n} ${w[0]}` لغيره خارج العربية، فـ[2] و[3] غير مستعملين).
- `FarmersMarketsView@heroLead`: `{x1}` يجب أن يُنتج في الفرنسية «6 marchés» (عدد واسم)، و`{x2}`/`{x3}` أعداداً؛ الجملة سليمة بها، وبـ`{x2}`=1 أيضاً («1 à Al-Hofuf»). مسألة تكامل كما سجّل المترجم.
- `markets:page.faqs.0.linkText`: اقتراح المترجم `(en arabe)` معلومة غير موجودة في الأصل العربي؛ لم يُضف، والقرار للمدير.

## أسماء المدن (exonyms) — حكمي
- **Dacca** (لا Dhaka): الصيغة المستعملة اليوم في الصحافة الفرنسية الناطقة: RTBF في ديسمبر 2025 («à Dacca pour les obsèques…»، و«la capitale Dacca» في خبر حريق المطار أكتوبر 2025)، وهي صيغة AFP ولوموند التحريرية. «Dhaka» تظهر في نصوص المنظمات الدولية الإنجليزية الأصل. أُبقيت **Dacca** بثقة «مرجّح» ← أقترح رفعها في المسرد إلى «مؤكد».
- الباقي مراجَع: `Koweït` (المدينة بلا أداة، مدخل `kuwait`)، `Mexico` (المدينة)، `Pékin`، `New Delhi`، `Mascate`، `Beyrouth`، `Tbilissi`، `Bakou`، `Séoul`، `Singapour`، `Manille`، `Athènes`، `Moscou`، `Londres`، `Le Caire`: كلها الصيغ الفرنسية المستقرة. `Jakarta` و`Kuala Lumpur` و`Johannesburg` بلا تغيير: صحيحة.

## تطبيق rulings.md
- §8: الصفحتان مفتوحتان للفرنسية؛ أسماء الأسواق كما في `context.json`؛ صيغ العدد (`hours`/`minutes`) بالمفرد للواحد والجمع لغيره؛ النوائب محفوظة.
- §9: `lomi d’Al-Ahsa` لـ«اللومي الأحسائي» (لا `citron vert Hasawi` رغم مدخل `hasawi-lime`)، وحُذفت `séché` في سياق الثمرة (تعديل 4)، و`le lomi` وحده في النصائح. لا «noir».
- §10: «بلدية الأحساء» ← `la municipalité d’Al-Ahsa` (موافق)؛ `route du Prince-Mohammed-bin-Abdulaziz` و`rue Khalid-bin-Al-Walid` على قاعدة الأسماء المركّبة بالشرطات؛ القوالب المركّبة فُحصت أعلاه.

## مقترحات المسرد (من notes.md)
- **أؤيد:** `Ain Al-Luwaimi`، `Al-Mas’oudi`، `haraj` (+ الگلوس المقترح `marché d’occasion` إن ورد في متن)، `Souk du mercredi d’Al-Mubarraz`، `Marché central des légumes`، `le journal Al-Watan`، `fiche`/`prise`، `dattes fraîches` للرطب، المدن.
- **أؤيد مع ملاحظة:** «سوق» ← `marché` للأسواق الزراعية الحديثة و`souk` لـ«الشعبي/التراثي» — تفريق بحسب الأصل لا تنويع؛ يُكتب في ملاحظة `souk-generic` كي لا يُقرأ خرقاً لـ«souk لا يصير marché».
- **أعترض جزئياً:** `Ceinture agricole` لـ«النطاق الزراعي» (غير مؤكد): «ceinture» توحي بحزام حول مدينة؛ إن كان «النطاق» اسماً محلياً لمنطقة فالأسلم `Zone agricole`. لم أغيّرها (لا خطأ مثبت)؛ للمدير.
- `l’Organisation saoudienne de normalisation, de métrologie et de qualité`: الصيغة سليمة؛ ولـSASO صفحات فرنسية؟ لم أتحقق، تبقى «غير مؤكد».
- مدخل `hasawi-lime` يجمع «اللومي الأحسائي» و«الليمون الحساوي» تحت `citron vert Hasawi`، ويخالف §9. **أقترح** فصله: `lomi d’Al-Ahsa` / `citron vert Hasawi`.
- مدخل `lomi`: `first_mention_gloss` «citron vert séché» يحتاج تقييداً بسياق الطبخ (§9).

## للمدير
1. صيغة الشرح في `luwaimi.blurb`: §9 تقول في سياق الثمرة `(citron vert d’Al-Ahsa)`، ومع «اللومي الأحسائي» ← `lomi d’Al-Ahsa` يتكرر «d’Al-Ahsa» مرتين؛ اخترت `lomi d’Al-Ahsa (citron vert)`. هل يُقرّ؟
2. `Compagnie` (`pack.kids`).
3. `À {place}` / `à {city}` مع «Le Caire» (تكامل).
4. `(en arabe)` في `faqs.0.linkText`.

## الحصيلة
- التعديلات: **11** — fidélité 4 (2 مشتركة مع naturel)، naturel 2، terminologie 1، langue 2، typo/localisation 2.
- المعترَض عليه بلا تعديل: 3؛ المرفوع للمدير/التكامل: 4.

## الدرجات بعد التصحيح (/10)
| المعيار | الدرجة | ما يمنعه من 9 |
|---|---|---|
| الدقة والأمانة | 9 | — |
| الطبيعية والسلاسة | 8.5 | تسميات واجهة حرفية قليلة (`Compagnie`، `Horaire exprimé à l’heure de`) |
| المصطلحات واتساقها | 9 | — |
| الملاءمة الثقافية والأسلوب | 9 | — |
| سلامة اللغة والطباعة | 9 | — |
| اكتمال التوطين | 8.5 | «À Le Caire» ينتظر حل الكود؛ `{x1}` يحتاج تعبيراً فرنسياً |
