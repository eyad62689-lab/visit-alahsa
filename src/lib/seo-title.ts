// بناء عنوان الصفحة ووصفها لـSEO من بيانات منشورة فقط (ar/en).
//
// عنوان المعلم يُركَّب بنية: «[العنوان] في [المكان]: [الفائدة]» ثم «[العنوان]: [الفائدة]» ثم العنوان،
// وأول صيغة نواتها ≤ 60 نقطة ترميز (بعد حذف التشكيل) هي المختارة — حد C72. المكان والفائدة
// من حقل `seo` في ملف المعلم (يفرض المخطط أن المكان وارد حرفياً في area/title وأن للفائدة دليلاً)،
// ونص الفائدة من src/data/seo-benefits.ts. بلا `seo` يبقى العنوان كما هو.
import { SEO_BENEFITS, SEO_BENEFIT_KEYS, type SeoBenefitKey, type BenefitSource } from '../data/seo-benefits';
import { titleLen, descLen, SEO_LIMITS } from './seo-len.mjs';

// ru: the attraction title is composed from approved Russian strings only: seoTitle_ru, the locative place
// phrase (seo.place_ru, else PLACE_RU by seo.place_en, declined per the termbase) and the benefit's `ru`
// string, with the evidence fallback below.
// de: the same, from seoTitle_de, the place name (seo.place_de, else PLACE_DE by seo.place_en) after «in»
// (the en pattern), and the benefit's `de` string. Until all five `de` benefit strings exist
// (src/data/seo-benefits.ts) the de title is not composed and stays the page title, as today.
// The other helpers below stay ar/en.
export type SeoLang = 'ar' | 'en' | 'ru' | 'de';

// ru locative phrase for each seo.place_en (termbase declension); seo.place_ru, when written, wins
const PLACE_RU: Record<string, string> = { 'Al-Ahsa': 'в Аль-Ахсе', Hofuf: 'в Эль-Хуфуфе', 'Al-Mubarraz': 'в Эль-Мубарразе' };
// de place name for each seo.place_en: names only, as de-translation/glossary/termbase.json writes them
// («Al-Ahsa», «Hofuf» without article: «in Hofuf», «Al-Mubarraz» without article); seo.place_de wins
export const PLACE_DE: Record<string, string> = { 'Al-Ahsa': 'Al-Ahsa', Hofuf: 'Hofuf', 'Al-Mubarraz': 'Al-Mubarraz' };
// all five de benefit strings delivered by the pipeline (no partial switch-over)
export const DE_BENEFITS_READY = SEO_BENEFIT_KEYS.every((k) => Boolean(SEO_BENEFITS[k].de));

interface TitleSource {
  data: BenefitSource & {
    title: string;
    title_en?: string;
    title_ru?: string;
    title_de?: string;
    seo?: { place?: string; place_en?: string; place_ru?: string; place_de?: string; benefit?: SeoBenefitKey };
    seoTitle?: string;
    seoTitle_en?: string;
    seoTitle_ru?: string;
    seoTitle_de?: string;
  };
}

export function attractionTitle(entry: TitleSource, lang: SeoLang, opts: { editionOver?: boolean } = {}): string {
  const a = entry.data;
  const title = lang === 'ar' ? a.title : lang === 'ru' ? (a.title_ru ?? a.title_en ?? a.title) : lang === 'de' ? (a.title_de ?? a.title_en ?? a.title) : (a.title_en ?? a.title);
  // عنوان مكتوب يدوياً (للعنوان <title> وحده): يسبق التركيب من seo
  // After the dated edition held at the attraction ends, the hand-written title (written for that
  // edition: tickets, dates) is dropped and the composed title applies.
  const ownTitle = lang === 'ar' ? a.seoTitle : lang === 'ru' ? a.seoTitle_ru : lang === 'de' ? a.seoTitle_de : a.seoTitle_en;
  const override = opts.editionOver ? undefined : ownTitle;
  if (override) return override;
  const seo = a.seo;
  if (!seo) return title;
  const place = lang === 'ar' ? seo.place : lang === 'ru' ? (seo.place_ru ?? (seo.place_en ? PLACE_RU[seo.place_en] : undefined))
    : lang === 'de' ? (seo.place_de ?? (seo.place_en ? PLACE_DE[seo.place_en] : undefined)) : seo.place_en;
  const entryBenefit = seo.benefit ? SEO_BENEFITS[seo.benefit] : undefined;
  // ar/en evidence is enforced by the content schema; for ru it is checked here on the rows the ru page shows
  // (label_ru and value_ru). A ru page without that evidence falls back: hours-fees to hours when the hours
  // row is shown, otherwise the guide benefit, which promises nothing the card must show.
  // de: the same fallback on label_de/value_de, and only once all five de strings exist.
  const pipeBenefit = (l: 'ru' | 'de'): string | undefined => {
    if (!seo.benefit || !entryBenefit) return undefined;
    if (l === 'de' && !DE_BENEFITS_READY) return undefined;
    if (entryBenefit.requires(a, l)) return entryBenefit[l];
    if (seo.benefit === 'hours-fees' && SEO_BENEFITS.hours.requires(a, l)) return SEO_BENEFITS.hours[l];
    return SEO_BENEFITS.guide[l];
  };
  const benefit = !entryBenefit ? undefined : lang === 'ru' || lang === 'de' ? pipeBenefit(lang) : entryBenefit[lang];
  if (!benefit) return title;
  // فائدة اليونسكو تسمّي الأحساء بنفسها، فلا يُكرَّر «في الأحساء» قبلها (قصر خزام: ضمن واحة الأحساء في اليونسكو)
  const redundant = seo.benefit === 'unesco' && (place === 'الأحساء' || place === 'Al-Ahsa' || ((lang === 'ru' || lang === 'de') && seo.place_en === 'Al-Ahsa'));
  const forms = [
    ...(place && !redundant ? [lang === 'ar' ? `${title} في ${place}: ${benefit}` : lang === 'ru' ? `${title} ${place}: ${benefit}` : `${title} in ${place}: ${benefit}`] : []),
    `${title}: ${benefit}`,
  ];
  return forms.find((f) => titleLen(f) <= SEO_LIMITS.titleMax) ?? title;
}

/** تمييز «مكان» بعد العدد في العربية: 1 «مكان واحد»، 2 «مكانان»، 3–10 جمع «أماكن»، 11–99 مفرد منصوب «مكاناً»، والمئات والآحاد بعدها بحسب آخر خانتين. */
export function arPlaces(n: number): string {
  if (n === 1) return 'مكان واحد';
  if (n === 2) return 'مكانان';
  const r = n % 100;
  if (r >= 3 && r <= 10) return `${n} أماكن`;
  if (r >= 11) return `${n} مكاناً`;
  return `${n} مكان`; // 100 و200… و101 و102: المفرد المجرور
}

/**
 * نواة عنوان فهرس المطاعم والمقاهي: العدد من القائمة المعروضة نفسها (شارة «الكل»)، والمكان «الهفوف وما حولها» لأن بعض المنشآت في القارة أو بلا حيّ.
 */
export function diningIndexTitle(n: number, lang: 'ar' | 'en'): string {
  return lang === 'ar'
    ? `مطاعم ومقاهي الأحساء: ${arPlaces(n)} في الهفوف وما حولها`
    : `Al Ahsa Restaurants & Cafés: ${n} ${n === 1 ? 'Place' : 'Places'} in and around Hofuf`;
}

/**
 * وصف صفحة المنشأة (مطعم/إقامة) المركَّب: «النبذة المكان · النوع» من بيانات الصفحة المنشورة نفسها
 * (النبذة، والموقع كما يعرضه الحقل area أو اسم الحيّ، وتسمية النوع المعروضة في الشارة).
 * أطول صيغة لا تتجاوز حد الوصف؛ وإن لم تُضف شيئاً بقيت النبذة كما هي.
 */
export function composeFacilityDescription(blurb: string, place: string | undefined, kindLabel: string): string {
  const forms = [
    ...(place ? [`${blurb} ${place} · ${kindLabel}`] : []),
    `${blurb} · ${kindLabel}`,
  ];
  return forms.find((f) => descLen(f) <= SEO_LIMITS.descMax) ?? blurb;
}

/**
 * عنوان المنشأة: «الاسم — الفهرس»، ويسقط الفهرس إن جاوزت النواة حد العنوان.
 * وحين تقصر النواة عن حد العنوان الأدنى (اسم قصير) وتتوفّر بيانات المنشأة، يُركَّب «الاسم: النوع، الموقع»
 * من تسمية النوع المعروضة في الشارة وحقل الموقع (area) كما يُعرض — وإلا اسم الحيّ — أول صيغة
 * ضمن الحدّين. بلا بيانات أو بلا صيغة مناسبة تبقى «الاسم — الفهرس».
 */
export function facilityTitleCore(
  name: string, indexName: string, sep: string,
  detail?: { kindLabel: string; place?: string; district?: string; comma: string },
): string {
  const full = `${name} ${sep} ${indexName}`;
  if (titleLen(full) > SEO_LIMITS.titleMax) return name;
  if (titleLen(full) >= SEO_LIMITS.titleMin || !detail) return full;
  // سطر الموقع يفصل أجزاءه بشرطة طويلة؛ في العنوان تصير فاصلة
  const flat = detail.place?.replace(/\s+[—–]\s+/g, detail.comma);
  const forms = [flat, detail.district].filter((p): p is string => Boolean(p))
    // اسم يحمل تسمية النوع («مطعم سنيار») لا يُكرَّر نوعه
    .map((p) => (name.includes(detail.kindLabel) ? `${name}: ${p}` : `${name}: ${detail.kindLabel}${detail.comma}${p}`));
  return forms.find((f) => titleLen(f) >= SEO_LIMITS.titleMin && titleLen(f) <= SEO_LIMITS.titleMax) ?? full;
}
