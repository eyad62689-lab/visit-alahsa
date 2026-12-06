// صورة Open Graph الافتراضية بلغة الصفحة — الخطوة 4 من خطة التفاعل العالمي.
// og-default.png للعربية وog-default-{lang}.png لغيرها، وكلها تولّدها tools/gen-og-images.mjs.
// والتركية بسطرها المعتمد (home.hero.eyebrow، دفعة tr-attr-12) من ملف خط Lora المدمج.
// fr: the English card until og-default-fr.png is generated from its approved home.hero.eyebrow.
// مصدر واحد تستعمله Seo.astro وكتل JSON-LD التي تحمل حقل image.
import type { Lang } from '../i18n/ui';

export const ogDefault = (lang: Lang): string =>
  lang === 'ar' ? '/og-default.png' : `/og-default-${lang === 'fr' ? 'en' : lang}.png`;
