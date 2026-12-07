# مرشحات المسرد — المرحلة 5

> مولَّد بـ`extract-phase-5.mjs` — لا يُحرَّر يدوياً. يقابل الأعلام وأسماء الألعاب ومصطلحات الواجهة الجديدة بـ`glossary/termbase.json` وبعناوين بطاقات المعالم (`title_fr`).
> «موجود» = تطابق تام مع أحد بدائل `ar` في المسرد (مع/بلا «ال»). «بطاقة معلم» = يطابق `title` معلم له `title_fr`. «قريب» = مدخل يحتوي الاسم أو يحتويه الاسم، للمقارنة فقط لا للنسخ. المواضع = مفاتيح `ar.json` التي يرد فيها الاسم كلمةً تامة.

| العربية | النوع | المواضع (عدد: أمثلة) | حاله في المسرد | الصيغة الفرنسية المعتمدة |
|---|---|---|---|---|
| بلبل | اسم المستشار (التميمة) | 7: `explorer:page.tipTitle`، `ui:advisor.open`، `ui:advisor.title`، `ui:advisor.intro`، … | غير موجود؛ قريب: ask-bulbul «اسأل بلبل»، bulbul «بلبل (التميمة)» | — |
| ألعاب الاكتشاف | اسم مركز الألعاب | 4: `alwan:page.eyebrow`، `merge:page.eyebrow`، `play:page.title`، `ui:foot.l.play` | موجود (foot-play) | Jeux de découverte |
| ألوان الأحساء | اسم لعبة | 5: `alwan:page.seoTitle`، `alwan:page.title`، `alwan:page.bookAlt`، `alwan:runtime.exportTitle`، … | غير موجود؛ قريب: al-ahsa «الأحساء» | — |
| مستكشف الأحساء الصغير | اسم لعبة | 3: `explorer:page.seoTitle`، `explorer:page.title`، `play:page.games.explorer.0` | غير موجود؛ قريب: al-ahsa «الأحساء» | — |
| كتل الواحة | اسم لعبة | 7: `blocks:copy.title`، `blocks:copy.seoTitle`، `blocks:copy.noscript`، `blocks:copy.confirm`، … | غير موجود؛ قريب: oasis «واحة» | — |
| رحلة الدمج 2048 | اسم لعبة | 3: `merge:page.seoTitle`، `merge:page.title`، `play:page.games.merge.0` | غير موجود | — |
| جواز المستكشف | مصطلح لعبة | 3: `explorer:page.seoDesc`، `explorer:page.passport`، `play:page.games.explorer.1` | غير موجود | — |
| جواز الرحلة | مصطلح لعبة | 1: `blocks:copy.passport` | غير موجود | — |
| ختم | مصطلح لعبة | 8: `explorer:runtime.lockedStamp`، `explorer:runtime.stampAdded`، `merge:stages.64.note`، `merge:page.seoDesc`، … | غير موجود | — |
| نمط الرحلة | مصطلح لعبة | 2: `blocks:copy.description`، `blocksManifest:description` | غير موجود | — |
| الكلاسيكي | مصطلح لعبة | 5: `merge:runtime.modeDesc.normal`، `blocks:copy.description`، `blocks:copy.classic`، `blocksManifest:description`، … | غير موجود | — |
| صينية القطع | مصطلح لعبة | 1: `blocks:copy.tray` | غير موجود | — |
| محطات | مصطلح لعبة | 6: `ui:plan.routeLimit`، `PlanTripView.faq.10.a`، `merge:page.seoTitle`، `merge:page.seoDesc`، … | غير موجود | — |
| الخريطة التضاريسية | اسم صفحة | 4: `ui:map.terrain`، `ui:tmap.title`، `ui:tmap.open`، `TerrainMapView@seoCore` | غير موجود؛ قريب: nav-map «الخريطة» | — |
| خريطة معالم الأحساء | اسم صفحة | 1: `ui:map.title` | غير موجود؛ قريب: al-ahsa «الأحساء»، p4b-sites-dal-ahsa «معالم الأحساء» | — |
| رحلتي | اسم صفحة | 1: `merge:runtime.back` | موجود (nav-mytrip-short) | Mon voyage |
| خطّط لرحلتك | اسم صفحة | 4: `PlanTripView.eyebrow`، `PlanTripView.seoTitle`، `explorer:page.beyondDesc`، `ui:advisor.resting` | موجود (nav-plan) | Préparer votre voyage |
| معالمي المحفوظة | اسم صفحة (عنوان /plan/) | 8: `ui:plan.title`، `ui:plan.waText`، `ui:plan.shared.d`، `ui:plan.shared.import`، … | موجود (nav-mytrip) | Mes lieux enregistrés |
| سعوديبيديا | اسم مصدر | 2: `PlanTripView@MORE.label`، `PlanTripView@MORE` | موجود (saudipedia) | l’encyclopédie Saudipedia |
| الهيئة السعودية للسياحة | جهة | 0 | موجود (saudi-tourism-authority) | l'Autorité saoudienne du tourisme |
| قرية النخيل | علم | 0 | موجود (palm-village) | le Village des palmiers |
| الديرة | لهجة (مقدمة المستشار) | 1: `ui:advisor.intro` | غير موجود | — |
| قصر إبراهيم | رسمة في ألوان الأحساء | 8: `PlanTripView.faq.0.a`، `PlanTripView.faq.4.a`، `PlanTripView.faq.12.a`، `alwan:art.ibrahim`، … | موجود (qasr-ibrahim) | Qasr Ibrahim |
| سوق القيصرية | رسمة في ألوان الأحساء | 8: `PlanTripView.faq.0.a`، `PlanTripView.faq.4.a`، `PlanTripView.faq.6.q`، `PlanTripView.faq.13.a`، … | موجود (qaisariyah) | le souk Al-Qaisariyah |
| مسجد جواثا | رسمة في ألوان الأحساء | 5: `PlanTripView.faq.0.a`، `PlanTripView.faq.4.a`، `alwan:art.jawatha`، `explorer:places.jawatha-mosque.title`، … | موجود (jawatha-mosque) | la mosquée Jawatha |
| المدرسة الأميرية | رسمة في ألوان الأحساء | 1: `alwan:art.ameeriah` | موجود (ameeriah) | l'école Amiriah |
| قصر صاهود | رسمة في ألوان الأحساء | 2: `PlanTripView.faq.4.a`، `alwan:art.sahood` | موجود (sahood) | le palais Sahood |
| العُقير | رسمة في ألوان الأحساء | 6: `PlanTripView.practical.1.v`، `PlanTripView.faq.12.a`، `alwan:art.uqair`، `merge:stages.2048.name`، … | موجود (al-uqair) | Al-Uqair |
| بيت البيعة | رسمة في ألوان الأحساء | 1: `alwan:art.baiah` | موجود (baiah) | Bayt Al-Bay'ah |
| جبل القارة | رسمة في ألوان الأحساء | 13: `ui:tmap.lead`، `TerrainMapView@seoCore`، `PlanTripView.faq.0.a`، `PlanTripView.faq.4.a`، … | موجود (jabal-al-qarah) | Jabal Al-Qarah |
| تضاريس جبل القارة | رسمة في ألوان الأحساء | 1: `alwan:art.qarah-ridges` | غير موجود؛ قريب: jabal-al-qarah «جبل القارة»، qarah-village «القارة» | — |
| نخيل الواحة | رسمة في ألوان الأحساء | 2: `alwan:art.palms`، `explorer:places.jabal-al-qarah.fact` | غير موجود؛ قريب: oasis «واحة» | — |
| قنوات الواحة | رسمة في ألوان الأحساء | 1: `alwan:art.canals` | غير موجود؛ قريب: oasis «واحة» | — |
| بحيرة الأصفر | رسمة في ألوان الأحساء | 7: `PlanTripView.faq.0.a`، `PlanTripView.faq.4.a`، `alwan:art.asfar`، `explorer:places.asfar.title`، … | موجود (asfar) | le lac Al-Asfar |
| دوغة الغراش | رسمة في ألوان الأحساء | 1: `alwan:art.dougha` | موجود (duqat-algharash) | Dougha Al-Gharash |
| خوص الأحساء | رسمة في ألوان الأحساء | 1: `alwan:art.baskets` | غير موجود؛ قريب: al-ahsa «الأحساء» | — |
| اللومي الأحسائي | رسمة في ألوان الأحساء | 1: `alwan:art.lime` | غير موجود؛ قريب: lomi «اللومي»، hasawi-lime «اللومي الأحسائي (البن زهيري)» | — |
| ثمار اللومي | رسمة في ألوان الأحساء | 1: `alwan:art.limes` | غير موجود؛ قريب: lomi «اللومي» | — |
| الخلاص | رسمة في ألوان الأحساء | 4: `PlanTripView.faq.13.a`، `alwan:art.khalas`، `explorer:places.khalas.title`، `explorer:places.khalas.fact` | موجود (khalas) | la datte Khalas |
| الشيشي | رسمة في ألوان الأحساء | 1: `alwan:art.shishi` | موجود (shishi) | la datte Shishi |
| سفسيف الرزيز | رسمة في ألوان الأحساء | 1: `alwan:art.raziz` | غير موجود؛ قريب: razeez «الرزيز» | — |
| البرحي | رسمة في ألوان الأحساء | 1: `alwan:art.barhi` | موجود (barhi) | la datte Barhi |
| بواكير الرطب | رسمة في ألوان الأحساء | 1: `alwan:art.bawakir` | غير موجود؛ قريب: p3g-dattes-fraiches «الرطب» | — |
| الأترنج | رسمة في ألوان الأحساء | 1: `alwan:art.atranj` | غير موجود؛ قريب: atranj «الأترنج (الأترج)» | — |
| البطيخ الأحسائي الأصفر | رسمة في ألوان الأحساء | 1: `alwan:art.melon` | موجود (ahsa-melon) | le melon jaune d'Al-Ahsa |
| التين الأحسائي | رسمة في ألوان الأحساء | 2: `PlanTripView.faq.13.a`، `alwan:art.fig` | موجود (ahsa-fig) | la figue d'Al-Ahsa |
| البمبر | رسمة في ألوان الأحساء | 1: `alwan:art.bambar` | غير موجود؛ قريب: ahsa-bambar «البمبر الأحسائي» | — |
| العنب الأحسائي | رسمة في ألوان الأحساء | 1: `alwan:art.grapes` | موجود (ahsa-grapes) | le raisin d'Al-Ahsa |
| الرمان السواري | رسمة في ألوان الأحساء | 2: `PlanTripView.faq.13.a`، `alwan:art.pomegranate` | غير موجود | — |
| البابايا | رسمة في ألوان الأحساء | 1: `alwan:art.papaya` | موجود (papaya) | la papaye |
| التوت الأحسائي | رسمة في ألوان الأحساء | 1: `alwan:art.mulberry` | موجود (ahsa-mulberry) | la mûre d'Al-Ahsa (fruit du mûrier) |
| الكنار | رسمة في ألوان الأحساء | 2: `PlanTripView.faq.13.a`، `alwan:art.kanar` | غير موجود؛ قريب: ahsa-kanar «الكنار الأحسائي (النبق)» | — |
| تمور الخلاص | بطاقة في مستكشف الأحساء الصغير | 2: `PlanTripView.faq.13.a`، `explorer:places.khalas.title` | غير موجود؛ قريب: khalas «الخلاص» | — |
| واحة النخيل | محطة في رحلة الدمج | 2: `merge:stages.64.name`، `merge:page.seoDesc` | غير موجود؛ قريب: oasis «واحة» | — |
