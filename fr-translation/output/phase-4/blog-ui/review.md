# blog-ui — مراجعة لغوية مستقلة (ar → fr)

9 مفاتيح. المخرج: `fr.rev.json` بالمفاتيح نفسها وترتيبها.

## 1. جدول التصحيحات (1)

| # | clé | avant | après | catégorie | preuve |
|---|---|---|---|---|---|
| 1 | `ui::blog.lead` | et tout ce qui vous aide à faire un voyage plus complet. | et de quoi vous aider à faire un voyage plus complet. | naturel | «وما يعينك على رحلة أوفى» : « tout ce qui » amplifie |

## 2. ما فُحص ولم يُغيَّر
- `ui::blog.back` = `Tous les articles →` (حكم ph-4 §7). `ui::blog.faq` = `Questions fréquentes` (TM). `ui::blog.empty`: الشرطة الطويلة في الأصل صارت نقطتين، سليم.
- `ui::meta.blog.title` 59 نقطة ترميز (≤ 60)؛ سقوط «دليل» مسجّل في notes.md ومقبول (الحذف المأذون في حقول SEO).
- `ui::meta.blog.desc` 159 (≤ 160)؛ عناوين المقالات منقولة بمعناها لا بعناوينها الفرنسية النهائية (مثلاً «Que rapporter d’Al-Ahsa ?»)، وهذا مقبول لأن الأصل يعدّدها كلمات بحث لا عناوين.
- `ui::blog.published` = `Publié le`: يُتحقق في التكامل أن التاريخ يتبعه بصيغة `6 décembre 2026`.

## 3. المسرد
| البند | الصيغة | الثقة |
|---|---|---|
| مدونة الأحساء | `Le blog d’Al-Ahsa` | مرجّح (المسرد `nav-blog`) |
| نُشر في | `Publié le` | مؤكد |
| كل المقالات | `Tous les articles →` | مؤكد (حكم §7) |

## 4. علل الأصل
لا شيء.

## 5. الدرجات (/10)
الدقة 9.5 · الطبيعية 9.5 · المصطلحات 9.5 · الأسلوب 9.5 · اللغة والطباعة 10 · اكتمال التوطين 9.5. ما يمنع 10: «visite d’un ou deux jours» في meta.title أضيق قليلاً من «جدول».

## 6. التحقق
`normalizeFr`/`lintFr`: 0 خطأ، 0 تنبيه. المفاتيح = `fr.json`؛ لا حرف عربي؛ لا U+2014 ولا U+202F.
