// بيانات مخطِّط الرحلة (ChapterPlan) محسومةً وقت البناء: القوالب التسعة بأسماء محطاتها وروابطها،
// وفقرات المرافقين، وخريطة slug_ar → اسم ورابط لدمج ما حُفظ في «معالمي».
// يستعملها فصل التخطيط في الرئيسية (اللغات غير الهجينة) وصفحة «خطّط لرحلتك» (ar/en).
import { getCollection } from 'astro:content';
import { attractionHref } from './routes';
import type { Lang } from '../i18n/ui';
import { TRAILS, trailText, type TrailLang } from '../data/trails';
import { TEMPLATES, COMPANION_TIPS, type Stop } from '../data/home-chapters';
import { HOME_COPY, type HomeLang } from '../data/home-copy';

type Loc = { title: string; title_en?: string; title_zh?: string; title_de?: string; title_ru?: string; title_ur?: string; title_tr?: string; title_fr?: string };

const FRIDAY_TRAIL = 'historic-hofuf';
// the word for Friday as each language's trail intro writes it (a match key, never rendered)
const FRIDAY_WORD: Record<HomeLang, string> = { ar: 'الجمعة', en: 'Friday', zh: '周五', de: 'Freitag', ru: 'пятниц', ur: 'جمعہ', tr: 'Cuma', fr: "vendredi" };

export async function planData(lang: HomeLang) {
  const H = HOME_COPY[lang];
  const L = lang as Lang;
  // fr: no French trail texts yet, so trail names and the Friday sentence fall back to English
  const trailLang: TrailLang = lang === 'fr' ? 'en' : lang;
  const xl = (d: Loc): string | undefined => (L === 'zh' ? d.title_zh : L === 'de' ? d.title_de : L === 'ru' ? d.title_ru : L === 'ur' ? d.title_ur : L === 'tr' ? d.title_tr : L === 'fr' ? d.title_fr : undefined);
  const own = (d: Loc) => L === 'ar' || L === 'en' || xl(d) !== undefined;
  const locTitle = (d: Loc) => (L === 'ar' ? d.title : xl(d) ?? d.title_en ?? d.title);
  // المحفوظات قد تشمل معلماً لم يُترجم بعد: يتراجع للإنجليزية نصاً ورابطاً
  const hrefLang = (d: Loc): Lang => (own(d) ? L : 'en');

  const all = await getCollection('attractions');
  const bySlugEn = new Map(all.map((e) => [e.data.slug_en, e.data]));
  const trails = new Map(TRAILS.map((tr) => [tr.slug, tr]));
  const resolveStop = (s: Stop) => {
    if ('trail' in s) {
      const tr = trails.get(s.trail);
      if (!tr) throw new Error(`plan-data: مسار غير موجود: ${s.trail}`);
      return { name: trailText(tr, trailLang).title, href: `${H.paths.trails}${s.trail}/`, kind: 'trail' as const };
    }
    const d = bySlugEn.get(s.place);
    if (!d) throw new Error(`plan-data: معلم غير موجود في المجموعة: ${s.place}`);
    // محطات القوالب مترجمة كلها إلى لغة الصفحة: الناقص يُفشل البناء لا يتراجع للإنجليزية
    if (!own(d)) throw new Error(`plan-data: ${s.place} بلا ترجمة ${lang}`);
    return { name: locTitle(d), href: attractionHref(d, L), kind: 'place' as const };
  };
  // Friday notice of the Historic Hofuf Trail: the one sentence of the trail intro that names Friday, taken
  // verbatim in the page language (no new copy). A reworded intro that drops or splits it fails the build.
  const fridayTrail = trails.get(FRIDAY_TRAIL);
  if (!fridayTrail) throw new Error(`plan-data: trail not found: ${FRIDAY_TRAIL}`);
  const fridayHits = trailText(fridayTrail, trailLang).intro.split(/(?<=[.。۔])\s*/).filter((s) => s.includes(FRIDAY_WORD[trailLang]));
  if (fridayHits.length !== 1) throw new Error(`plan-data: expected one Friday sentence in the ${FRIDAY_TRAIL} intro (${trailLang}), found ${fridayHits.length}`);
  const friday = fridayHits[0].trim();
  const templates = Object.fromEntries(Object.entries(TEMPLATES).map(([k, v]) => {
    const tplTrails = v.days.flatMap((d) => d.stops.flatMap((s) => ('trail' in s ? [s.trail] : [])));
    return [k, {
      title: v.title[lang],
      note: v.note?.[lang],
      friday: tplTrails.includes(FRIDAY_TRAIL) ? friday : undefined,
      trails: tplTrails,
      days: v.days.map((d) => d.stops.map(resolveStop)),
    }];
  }));
  const tips = Object.fromEntries(Object.entries(COMPANION_TIPS).map(([k, parts]) => [k, parts.map((p) => ({ when: p.when, text: p.text[lang] }))]));
  const places = Object.fromEntries(all.map((e) => [e.data.slug_ar, { name: locTitle(e.data), href: attractionHref(e.data, hrefLang(e.data)) }]));
  return { templates, tips, places };
}
