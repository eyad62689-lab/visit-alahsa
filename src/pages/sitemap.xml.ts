// خريطة الموقع ثنائية اللغة — كل صفحة بنسختيها مع روابط hreflang البديلة.
//
// lastmod (2026-08-30): تاريخ حقيقي أو لا تاريخ. مقالات المدونة تعلن تاريخها في
// الترويسة فهو الفيصل؛ وما عداها يُشتقّ من آخر التزام git مسّ ملف مصدره. وحين
// يتعذّر git يسقط الحقل من الخريطة كلها بدل تلفيق تاريخ موحَّد (انظر git-dates.ts).
// image: مسار صورة الهيرو الأساسي بلا امتداد (نمط /img/اسم) — يصير إدخال image:image في كل صفّ لغة للصفحة
import type { APIRoute } from 'astro';
import { sitemapPairs, type Pair } from '../lib/page-dates';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://visit-alahsa.com');
  const abs = (p: string) => new URL(p, base).href;
  const pairs = await sitemapPairs();
  // Per-URL date when the pair carries one (attraction pages), else the pair's date
  const lm = (p: Pair, url: string) => {
    const d = p.urlDates ? p.urlDates[url] : p.lastmod;
    return d ? `<lastmod>${d}</lastmod>` : '';
  };
  // صورة الهيرو (jpg بجوار webp في public/img) بإدخال image:image — صفحات المعالم والفعاليات والمقالات
  const img = (p: Pair) => (p.image ? `\n    <image:image><image:loc>${abs(`${p.image}.jpg`)}</image:loc></image:image>` : '');
  const alts = (p: Pair) => {
    if (!p.en) return '';
    return (
      `\n    <xhtml:link rel="alternate" hreflang="ar" href="${abs(p.ar)}"/>` +
      `\n    <xhtml:link rel="alternate" hreflang="en" href="${abs(p.en)}"/>` +
      (p.zh ? `\n    <xhtml:link rel="alternate" hreflang="zh" href="${abs(p.zh)}"/>` : '') +
      (p.de ? `\n    <xhtml:link rel="alternate" hreflang="de" href="${abs(p.de)}"/>` : '') +
      (p.ru ? `\n    <xhtml:link rel="alternate" hreflang="ru" href="${abs(p.ru)}"/>` : '') +
      (p.ur ? `\n    <xhtml:link rel="alternate" hreflang="ur" href="${abs(p.ur)}"/>` : '') +
      (p.tr ? `\n    <xhtml:link rel="alternate" hreflang="tr" href="${abs(p.tr)}"/>` : '') +
      (p.fr ? `\n    <xhtml:link rel="alternate" hreflang="fr" href="${abs(p.fr)}"/>` : '') +
      `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.ar)}"/>`
    );
  };

  const urls: string[] = [];
  for (const p of pairs) {
    urls.push(`  <url><loc>${abs(p.ar)}</loc>${lm(p, p.ar)}${alts(p)}${img(p)}</url>`);
    if (p.en) urls.push(`  <url><loc>${abs(p.en)}</loc>${lm(p, p.en)}${alts(p)}${img(p)}</url>`);
    if (p.zh) urls.push(`  <url><loc>${abs(p.zh)}</loc>${lm(p, p.zh)}${alts(p)}${img(p)}</url>`);
    if (p.de) urls.push(`  <url><loc>${abs(p.de)}</loc>${lm(p, p.de)}${alts(p)}${img(p)}</url>`);
    if (p.ru) urls.push(`  <url><loc>${abs(p.ru)}</loc>${lm(p, p.ru)}${alts(p)}${img(p)}</url>`);
    if (p.ur) urls.push(`  <url><loc>${abs(p.ur)}</loc>${lm(p, p.ur)}${alts(p)}${img(p)}</url>`);
    if (p.tr) urls.push(`  <url><loc>${abs(p.tr)}</loc>${lm(p, p.tr)}${alts(p)}${img(p)}</url>`);
    if (p.fr) urls.push(`  <url><loc>${abs(p.fr)}</loc>${lm(p, p.fr)}${alts(p)}${img(p)}</url>`);
  }

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    urls.join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
