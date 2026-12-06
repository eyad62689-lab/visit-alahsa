# sample-1 / home — notes du traducteur A

Sources : `src/data/home-copy.ts` (`HYBRID_COPY.ar` + `HOME_COPY.ar`), `src/data/home-chapters.ts` (valeur `ar` de `MEMORY_CARDS`, `ASFAR_NOTE`, `TEMPLATES`, `COMPANION_TIPS`), `src/i18n/ui.ts` (clés `home.*`, `fact.*`, `site.*` du bloc `ar`). `ar.json` est extrait par programme des sources (verbatim) ; 130 clés.

Exclues volontairement (non visibles ou techniques, à régler par l’intégration) : `HOME_COPY.ar.arrow`, `.sep`, `.paths` (chemins d’URL). `ASFAR_NOTE` est une seule chaîne partagée par `nature-2` et `nature-3`.

## (أ) مواضع استشارة الإنجليزية
- `HOME_COPY.gate.lead`: حُذف «(بالإنجليزية: Al-Ahsa)» لأنه گلوس لقارئ العربية لا معنى له في الفرنسية (الاسم الفرنسي هو نفسه Al-Ahsa)؛ الإنجليزية حذفته أيضاً. **حذف واعٍ يُعرض على المراجع.**
- `HOME_COPY.qarah.times.1` (الضحى) ← `Matinée` و`times.2` (الأصيل) ← `Fin d’après-midi`: تأكدت بالإنجليزية (Mid-morning / Late afternoon).
- `HOME_COPY.water.srcGuinness`: اسم السجل «Largest oasis» من الإنجليزية لصياغة `record de la « plus grande oasis »`.
- `ui:fact.springs.l` و`ui:home.name.body`: «الأفلاج» ← `canaux d’irrigation` (المسرد يمنع falaj؛ الإنجليزية channels).

## (ب) تعارض عربي/إنجليزي (العربية حاكمة)
- `ui:home.hero.lead`: العربية تزيد جملة «وجهات سياحية في الأحساء تنتظر زيارتك» غائبة عن الإنجليزية. تُرجمت `Visitez ses sites.` (تجنّباً لـ`vous attendent` الممنوعة خاتمةً، واختصاراً للطول: 164 محرفاً مقابل 146 للإنجليزية = +12 %).
- `HOME_COPY.qarah.title`: العربية «حرّك اليوم بيدك» والإنجليزية «from dawn to sunset» — اتُّبعت العربية: `faites défiler la journée`.
- `HOME_COPY.finale.title` «الواحة بانتظارك»: `vous attend` ممنوعة خاتمةً (STYLE §6) ← `Rendez-vous dans l’oasis`. **إعادة صياغة تُعرض على المراجع.**
- `HOME_COPY.seo.title`: «دليلك الشامل» ← `guide` بلا `complet` ليبقى اللبّ 59 محرفاً (≤60). الفاصل ` | Visit Al-Ahsa` مكتوب حرفياً كما في المصدر العربي؛ إن كان القالب يضيفه عبر `titleSep(lang)` فعلى التكامل حذفه.
- `HOME_COPY.seo.description` (155 محرفاً): ضُغط التعداد بلا حذف واقعة؛ «مسجلة في تراث اليونسكو العالمي» ← `classée par l’UNESCO` (أقصر من `inscrite au patrimoine mondial`). يراجعه المراجع إن فضّل الصيغة الكاملة.
- `HOME_COPY.gate.title` 72 محرفاً مقابل 64 (+12.5 %، داخل الحد).

## (ج) أخطاء محتملة في الأصل العربي (لم تُصحَّح)
- `ui:home.hero.lead` و`ui:home.name.body` فيهما شرطة طويلة في العربية؛ أُبدلت بنقطة/فاصلة في الفرنسية (قاعدة الطباعة)، لا خطأ في المعنى.
- `HYBRID_COPY.quick.trip.0` «رحلتي» و`.1` «معالمك المحفوظة»: المسرد (`nav-mytrip`) يجعل «رحلتي» = `Mes lieux enregistrés`، فصار السطر الثاني شبه تكرار (`Les sites que vous avez enregistrés`). الأمر نفسه في `finale.open`. يحتاج حكماً: `Mon voyage` للسطر الأول؟
- `TEMPLATES.heritage-1.title` «أقدم مساجد الشرق»: «الشرق» مبهم (شرق المملكة؟) ← `de l’Est` بحرف كبير؛ و`heritage-2` «القرى الشرقية» ← `les villages de l’est`.

## (د) glossary-requests
| المصطلح | الصيغة المؤقتة | المصدر | الثقة |
|---|---|---|---|
| غينيس / موسوعة غينيس للأرقام القياسية | `le Guinness World Records` | الاسم التجاري الرسمي الحالي (الفرنسية القديمة «Livre Guinness des records») | مرجّح |
| وزارة البيئة والمياه والزراعة | `ministère de l’Environnement, de l’Eau et de l’Agriculture` | ترجمة بالقاعدة، لم يُعثر على اسم فرنسي رسمي | غير مؤكد |
| المحافظة (إدارياً) | `gouvernorat` | العرف الفرنسي لـmuhafaza | مرجّح |
| خزان جوفي | `nappe souterraine` | عرف جغرافي فرنسي | مؤكد |
| عين ارتوازية | `source artésienne` | Larousse | مؤكد |
| طين (عمارة) | `terre crue` | عرف العمارة الترابية الفرنسي | مرجّح |
| الضحى / الأصيل | `matinée` / `fin d’après-midi` | — | مرجّح |
| مسار (خيار في المخطِّط) / معلم | `Itinéraire` / `Site` | مدخل المسرد `nav-trails` + سابقة `nav-attractions` | مرجّح |
| تذوّق وأقم | `Saveurs et séjour` | — | مرجّح |
| البوابة / الختام (فصول) | `La porte` / `Épilogue` | — | مرجّح |
| سيارة دفع رباعي | `véhicule 4x4` | عرف فرنسي | مؤكد |
- الگلوسات المؤجلة: «Jabal Al-Qarah» لم يُقرن بـ`la montagne Al-Qarah` لأن وروده الأول تسميات قصيرة (عناوين/شريط)؛ «Hasawi» في `s5.n` بلا گلوس للسبب نفسه. يُحسم موضع الگلوس في الرئيسية عند التكامل.
- `ui:home.hero.eyebrow` يحمل النقطة الوسطى ` · ` حرفياً من المسرد (`world-heritage-site`)؛ قد يلتقطها `fr-typo lint` (المنع هناك للكتابة الشاملة).

## (هـ) صور بنص عربي مدموج
لا شيء في هذه السلاسل.
