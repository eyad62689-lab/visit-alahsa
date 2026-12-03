# Internal English source — batch `russian-traveller` (NOT published)

Built from `facts.md` only. Every sentence carries its fact ids in [brackets]; the brackets are not translated.
There is no ar/en counterpart on the site for these strings (ar/en visa guides are out of scope this round); the fact list is the authority. Exception: `vg.intro.last` is a minimal amendment of an existing ru string whose en/ar sources are quoted in pack.json.

Access date for every source: 2 December 2026. Russian MFA source = Consular Department of the Russian Ministry of Foreign Affairs (kdmid.ru). Saudi source = Saudi Press Agency.

---

## A. /ru/visa-guide/ — new section placed directly after the hero (first card, before «Что ждет вас в Аль-Ахсе?»)

**vg.russia.h** (H2): For citizens of Russia: do you need a visa for Saudi Arabia? [F1]

**vg.russia.p1** (direct answer): Not for a short trip. Since 11 May 2026, the agreement between Russia and Saudi Arabia on the mutual abolition of visa requirements has been in force: citizens of Russia may stay in Saudi Arabia, Al-Ahsa included, without a visa for up to 90 days in a calendar year — for tourism, business or visiting relatives and friends. [F1, F1s, F2, F2s]

**vg.russia.p2**: The visa-free regime does not cover permanent residence, study, work or Hajj; according to the Russian Ministry of Foreign Affairs, it does not cover Umrah during the Hajj period either. Your passport must be valid for at least 6 months. [F2, F2s, F3, F5]

**vg.russia.p3**: A tourist eVisa is also available to you: Russia is on the list of eligible countries on the official platform visa.visitsaudi.com (see the section on the tourist eVisa below). [F6, F6k]

**vg.russia.src** (Rich: text + 1 external link): Information from the Consular Department of the Russian Ministry of Foreign Affairs and the Saudi Press Agency, as of 2 December 2026. Conditions may change, so check before you travel: [link → https://www.kdmid.ru/docs/saudi-arabia/information-about-the-country/ «the Consular Department's page on Saudi Arabia»]. [F1–F5 attribution]

## B. /ru/visa-guide/ — two FAQ entries (placed first in the FAQ list)

**vg.faq.ru1.q**: Do Russians need a visa for Saudi Arabia? [F1]
**vg.faq.ru1.a**: Not for short trips. Since 11 May 2026, an agreement on the mutual abolition of visa requirements between Russia and Saudi Arabia has been in force: citizens of Russia may stay in the country without a visa for up to 90 days in a calendar year. The visa-free regime does not cover permanent residence, study, work or Hajj. According to the Consular Department of the Russian Ministry of Foreign Affairs and the Saudi Press Agency, as of 2 December 2026. [F1, F1s, F2, F2s, F3]

**vg.faq.ru2.q**: How many days can Russians stay in Saudi Arabia without a visa? [F2]
**vg.faq.ru2.a**: Up to 90 days in a calendar year, in one trip or in several trips in total; the purpose may be tourism, business or visiting relatives and friends. Your passport must be valid for at least 6 months. According to the Consular Department of the Russian Ministry of Foreign Affairs, as of 2 December 2026; conditions may change, so check its official page before you travel. [F2, F2s, F2m, F5]

## C. /ru/visa-guide/ — minimal amendment of the existing intro sentence (conflict fix)

Current en: "If you are looking for a tourist visa for Al-Ahsa specifically, Al-Ahsa is a Saudi city, and a Saudi visit visa is what you need." (ar: «وإن كنت تبحث عن تأشيرة سياحية للأحساء تحديداً، فالأحساء مدينة سعودية، وتأشيرة زيارة السعودية هي ما تحتاجه.»)
**vg.intro.last** (amended, ru only): And if you are looking for a tourist visa specifically for Al-Ahsa, note that Al-Ahsa is a Saudi city, so you need a Saudi visit visa unless your citizenship exempts you from it, as it does citizens of Russia (see the section above). [F1, F2]

## D. /ru/plan-your-trip/ — one FAQ entry (inserted after «Когда лучшее время для поездки в Аль-Ахсу?»)

**plan.faq.timecur.q**: Is there a time difference with Moscow, and what currency is used in Al-Ahsa? [F8, F9]
**plan.faq.timecur.a**: There is no time difference: Saudi Arabia, Al-Ahsa included, is on UTC+3, the same as Moscow. The currency is the Saudi riyal (SAR). According to the Consular Department of the Russian Ministry of Foreign Affairs, as of 2 December 2026. [F8, F9]

## E. /ru/emergency/ — new section after «lost» (id `russia-embassy`)

**em.russia.h** (H2): For citizens of Russia: the embassy in Riyadh [F11]
**em.russia.p1.lead**: The Embassy of the Russian Federation in the Kingdom of Saudi Arabia [F11]
**em.russia.p1.text**: is in Riyadh, and its consular district includes the Eastern Province, where Al-Ahsa is. Address: 11693, Riyadh, Rahmania, al-Wasiti St., bld. 13. [F11, F19] — address kept verbatim as kdmid.ru prints it in Russian.
**em.russia.p2.lead**: Emergency phone in case of an emergency: [F14]
**em.russia.p2.text**: +966 59 282 73 65. [F14]
**em.russia.p3.lead**: Embassy phones: [F12, F13]
**em.russia.p3.text**: +966-11-481-18-75, +966-11-481-14-32. Consular section: +966-11-481-18-44, consulksa@mail.ru; reception on Sunday, Tuesday and Thursday, 10:00–13:00. [F12, F13]
**em.russia.p4.text**: Information from the Consular Department of the Russian Ministry of Foreign Affairs as of 2 December 2026. Contacts may change, so check the official page before you get in touch. [attribution]
**em.russia.src[0].label**: Consular Department of the Russian Ministry of Foreign Affairs: Russian consular offices in Saudi Arabia → https://www.kdmid.ru/docs/saudi-arabia/russian-consular-offices/
