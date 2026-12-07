// Phase 5, batches p5-play-*: writes the reviewed French text into the site sources so that the games hub and
// the four games build in French (/fr/play/…): fr blocks in the data modules, the views, the routes (*_ALT, which
// also feed hreflang and the sitemap), the page files, the Oasis Blocks web manifest and service worker, the
// footer link. Re-runnable: text sits in marker regions (`@fr-apply:begin/end <id>`), in per-item `fr` entries
// rewritten on each run, or in single edits that are no-ops once made.
//
//   node fr-translation/output/phase-5/apply-games.mjs          write
//   node fr-translation/output/phase-5/apply-games.mjs --check  exit 1 if any file would change
//
// Wording not in final.json: the passport kicker «PASSEPORT DU PETIT EXPLORATEUR» (RULINGS.md, ruling 6; the
// Arabic and English pages show the fixed English text). Kept as is: the Arabic watermark explorer wmAr (ruling 10)
// and the Latin watermark wmEn. Level names and summaries of Oasis Blocks come from title_fr/summary_fr.
import { q, take, loadBatches, reportUnused, region, edit, gen, rd, src, uiRegion, verifyUiBlocks, frSource, beforeClose, imp, finish } from './_apply-lib.mjs';

const B = loadBatches(['p5-play-hub', 'p5-play-alwan-1', 'p5-play-alwan-2', 'p5-play-explorer', 'p5-play-merge', 'p5-play-blocks']);
const NOTE = '// fr-translation phase 5 (apply-games.mjs)';

// ───────────── ui.ts ─────────────
uiRegion('p5-play-ui', [['foot.l.play', take(B, 'ui:foot.l.play')]]);

/** fr block of `export const NAME = { ar: …, en: … } as const` from its Arabic block. */
const frBlock = (rel, name, value, prefix, hooks = {}) =>
  region(rel, `${name}-fr`, `  ${NOTE}\n  fr: ${frSource(B, value, prefix, { indent: '  ', hooks })},\n`, beforeClose(name), { indent: '  ' });

/** In the unique line containing `anchor`, (re)writes the property `fr: <value>` right after the `en` property. */
const STR = String.raw`(?:'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")`;
const lineProp = (rel, anchor, frValue) => {
  const o = rd(rel);
  const lines = o.s.split('\n');
  const idx = lines.flatMap((l, i) => (l.includes(anchor) ? [i] : []));
  if (idx.length !== 1) throw new Error(`${rel}: ${anchor} found ${idx.length}x`);
  let l = lines[idx[0]].replace(new RegExp(String.raw` fr: ${STR},`), '');
  const m = new RegExp(String.raw`en: ${STR},`).exec(l);
  if (!m) throw new Error(`${rel}: no en property on the line of ${anchor}`);
  l = l.slice(0, m.index + m[0].length) + ` fr: ${q(frValue)},` + l.slice(m.index + m[0].length);
  lines[idx[0]] = l;
  o.s = lines.join('\n');
};
/** In a multi-line item, the line after the item's unique `en:` line becomes `    fr: { … },`. */
const frLineAfter = (rel, enAnchor, obj) => {
  const o = rd(rel);
  const lines = o.s.split('\n');
  const idx = lines.flatMap((l, i) => (l.includes(enAnchor) && l.trimStart().startsWith('en: ') ? [i] : []));
  if (idx.length !== 1) throw new Error(`${rel}: en line ${enAnchor} found ${idx.length}x`);
  const line = `    fr: { ${Object.entries(obj).map(([k, v]) => `${k}: ${q(v)}`).join(', ')} },`;
  if (lines[idx[0] + 1].trimStart().startsWith('fr: ')) lines[idx[0] + 1] = line;
  else lines.splice(idx[0] + 1, 0, line);
  o.s = lines.join('\n');
};

// ───────────── data modules ─────────────
const PLAY = 'src/data/play.ts';
const { PLAY_PAGE } = await imp(PLAY);
edit(PLAY, "export type PlayLang = 'ar' | 'en';", "export type PlayLang = 'ar' | 'en' | 'fr';");
frBlock(PLAY, 'PLAY_PAGE', PLAY_PAGE.ar, 'play:page');

const ALWAN = 'src/data/play-alwan.ts';
const { ALWAN_ART, ALWAN_PAGE, ALWAN_RUNTIME } = await imp(ALWAN);
edit(ALWAN, "export type AlwanLang = 'ar' | 'en';", "export type AlwanLang = 'ar' | 'en' | 'fr';");
edit(ALWAN, '{ id: string; cat: AlwanCat; ar: string; en: string; photo: string; ref: AlwanRef }[]',
  '{ id: string; cat: AlwanCat; ar: string; en: string; fr: string; photo: string; ref: AlwanRef }[]');
for (const a of ALWAN_ART) lineProp(ALWAN, `{ id: '${a.id}', cat: '${a.cat}',`, take(B, `alwan:art.${a.id}`));
frBlock(ALWAN, 'ALWAN_PAGE', ALWAN_PAGE.ar, 'alwan:page');
frBlock(ALWAN, 'ALWAN_RUNTIME', ALWAN_RUNTIME.ar, 'alwan:runtime');

const EXPL = 'src/data/play-explorer.ts';
const { EXPLORER_PLACES, EXPLORER_PAGE, EXPLORER_RUNTIME } = await imp(EXPL);
edit(EXPL, "export type ExplorerLang = 'ar' | 'en';", "export type ExplorerLang = 'ar' | 'en' | 'fr';");
edit(EXPL, '  en: { title: string; fact: string };\n}[] = [', '  en: { title: string; fact: string };\n  fr: { title: string; fact: string };\n}[] = [');
for (const p of EXPLORER_PLACES) {
  frLineAfter(EXPL, `en: { title: ${q(p.en.title).replaceAll('"', "'")}, fact: `, {
    title: take(B, `explorer:places.${p.id}.title`), fact: take(B, `explorer:places.${p.id}.fact`),
  });
}
frBlock(EXPL, 'EXPLORER_PAGE', EXPLORER_PAGE.ar, 'explorer:page');
// the Arabic watermark stays Arabic (RULINGS.md, ruling 10); it renders inside lang="ar"
frBlock(EXPL, 'EXPLORER_RUNTIME', EXPLORER_RUNTIME.ar, 'explorer:runtime', { wmAr: (x) => q(x) });

const MERGE = 'src/data/play-merge.ts';
const { MERGE_STAGES, MERGE_PAGE, MERGE_RUNTIME } = await imp(MERGE);
edit(MERGE, "export type MergeLang = 'ar' | 'en';", "export type MergeLang = 'ar' | 'en' | 'fr';");
edit(MERGE, '  en: { name: string; note: string; tip: string };\n}[] = [', '  en: { name: string; note: string; tip: string };\n  fr: { name: string; note: string; tip: string };\n}[] = [');
for (const s of MERGE_STAGES) {
  frLineAfter(MERGE, `en: { name: ${q(s.en.name).replaceAll('"', "'")}, note: `, {
    name: take(B, `merge:stages.${s.target}.name`), note: take(B, `merge:stages.${s.target}.note`), tip: take(B, `merge:stages.${s.target}.tip`),
  });
}
frBlock(MERGE, 'MERGE_PAGE', MERGE_PAGE.ar, 'merge:page');
frBlock(MERGE, 'MERGE_RUNTIME', MERGE_RUNTIME.ar, 'merge:runtime');

const BLOCKS = 'src/data/play-blocks.ts';
const { BLOCKS_COPY } = await imp(BLOCKS);
// `piece` follows the Arabic shape: one label per size (1 and 2, then 3..10 from one template)
const tpl = take(B, 'blocks:copy.piece.tpl');
if (/[`\\]|\$\{/.test(tpl)) throw new Error('blocks:copy.piece.tpl: characters that a template literal would read');
const pieceSrc = () => [
  '[',
  `      ${q(take(B, 'blocks:copy.piece.0'))},`,
  `      ${q(take(B, 'blocks:copy.piece.1'))},`,
  `      ...Array.from({ length: 8 }, (_, index) => \`${tpl.replace('{x1}', '${index + 3}')}\`),`,
  '    ]',
].join('\n');
frBlock(BLOCKS, 'BLOCKS_COPY', BLOCKS_COPY.ar, 'blocks:copy', { piece: pieceSrc });

// ───────────── views ─────────────
const V = 'src/components/views/';
edit(`${V}PlayHubView.astro`, "const L: PlayLang = lang === 'ar' ? 'ar' : 'en';", "const L: PlayLang = lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en';");
edit(`${V}PlayHubView.astro`, "{ name: t('crumb.home'), path: ar ? '/' : '/en/' },", "{ name: t('crumb.home'), path: ar ? '/' : L === 'fr' ? '/fr/' : '/en/' },");

const AW = `${V}PlayAlwanView.astro`;
edit(AW, "const L: AlwanLang = lang === 'ar' ? 'ar' : 'en';", "const L: AlwanLang = lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en';");
edit(AW, "const ar = L === 'ar';\nconst t = useTranslations(lang);\nconst C = ALWAN_PAGE[L];",
  "const ar = L === 'ar';\nconst home = ar ? '/' : L === 'fr' ? '/fr/' : '/en/';\nconst t = useTranslations(lang);\nconst C = ALWAN_PAGE[L];");
edit(AW, "  if (ref === 'home') return ar ? '/' : '/en/';\n  if (ref === 'fruits') return ar ? '/ثمار/' : '/en/fruits/';",
  "  if (ref === 'home') return home;\n  if (ref === 'fruits') return ar ? '/ثمار/' : L === 'fr' ? '/fr/fruits/' : '/en/fruits/';");
edit(AW, "    { name: t('crumb.home'), path: ar ? '/' : '/en/' },\n    { name: PLAY_PAGE[L].title", "    { name: t('crumb.home'), path: home },\n    { name: PLAY_PAGE[L].title");
edit(AW, `<a id="aw-sourceLink" class="source-link" href={ar ? '/' : '/en/'}>`, '<a id="aw-sourceLink" class="source-link" href={home}>');

const EX = `${V}PlayExplorerView.astro`;
edit(EX, "const L: ExplorerLang = lang === 'ar' ? 'ar' : 'en';", "const L: ExplorerLang = lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en';");
edit(EX, "const home = ar ? '/' : '/en/';", "const home = ar ? '/' : L === 'fr' ? '/fr/' : '/en/';");
edit(EX, "  if (ref === 'fruits') return ar ? '/ثمار/' : '/en/fruits/';", "  if (ref === 'fruits') return ar ? '/ثمار/' : L === 'fr' ? '/fr/fruits/' : '/en/fruits/';");
edit(EX, '<div class="passport-kicker" lang="en" aria-hidden="true">LITTLE EXPLORER PASSPORT</div>',
  '{L === \'fr\' ? <div class="passport-kicker" aria-hidden="true">PASSEPORT DU PETIT EXPLORATEUR</div> : <div class="passport-kicker" lang="en" aria-hidden="true">LITTLE EXPLORER PASSPORT</div>}');

const MG = `${V}PlayMergeView.astro`;
edit(MG, "const L: MergeLang = lang === 'ar' ? 'ar' : 'en';", "const L: MergeLang = lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en';");
edit(MG, "const ar = L === 'ar';\nconst t = useTranslations(lang);\nconst C = MERGE_PAGE[L];",
  "const ar = L === 'ar';\nconst home = ar ? '/' : L === 'fr' ? '/fr/' : '/en/';\nconst t = useTranslations(lang);\nconst C = MERGE_PAGE[L];");
edit(MG, "  if (ref === 'home') return ar ? '/' : '/en/';", "  if (ref === 'home') return home;");
edit(MG, "    { name: t('crumb.home'), path: ar ? '/' : '/en/' },\n    { name: PLAY_PAGE[L].title", "    { name: t('crumb.home'), path: home },\n    { name: PLAY_PAGE[L].title");

const BV = `${V}PlayBlocksView.astro`;
edit(BV, "interface Props { lang: 'ar' | 'en'; alt: AltLinks; }", "interface Props { lang: 'ar' | 'en' | 'fr'; alt: AltLinks; }");
edit(BV, "  const summary = lang === 'ar' ? data.summary : data.summary_en;", "  const summary = lang === 'ar' ? data.summary : lang === 'fr' ? data.summary_fr : data.summary_en;");
edit(BV, "    name: lang === 'ar' ? data.title : data.title_en ?? data.title,\n    summary,\n    href: attractionHref(data, lang),",
  "    name: lang === 'ar' ? data.title : lang === 'fr' ? data.title_fr ?? data.title_en ?? data.title : data.title_en ?? data.title,\n    summary,\n    // fr: an attraction page exists once it carries body_fr\n    href: attractionHref(data, lang === 'fr' && !data.body_fr ? 'en' : lang),");
edit(BV, "{ name: t('crumb.home'), path: lang === 'ar' ? '/' : '/en/' },", "{ name: t('crumb.home'), path: lang === 'ar' ? '/' : lang === 'fr' ? '/fr/' : '/en/' },");

// ───────────── routes, footer, service worker, manifest ─────────────
const RT = 'src/lib/routes.ts';
edit(RT, "export const PLAY_ALT = { ar: '/ألعاب/', en: '/en/play/' } as const;", "export const PLAY_ALT = { ar: '/ألعاب/', en: '/en/play/', fr: '/fr/play/' } as const;");
edit(RT, "en: '/en/play/colours-of-al-ahsa/' } as const;", "en: '/en/play/colours-of-al-ahsa/', fr: '/fr/play/colours-of-al-ahsa/' } as const;");
edit(RT, "en: '/en/play/little-explorer/' } as const;", "en: '/en/play/little-explorer/', fr: '/fr/play/little-explorer/' } as const;");
edit(RT, "en: '/en/play/2048-oasis-journey/' } as const;", "en: '/en/play/2048-oasis-journey/', fr: '/fr/play/2048-oasis-journey/' } as const;");
edit(RT, "en: '/en/play/oasis-blocks/' } as const;", "en: '/en/play/oasis-blocks/', fr: '/fr/play/oasis-blocks/' } as const;");
edit(RT, "export const playHref = (lang: Lang): string => (lang === 'ar' ? PLAY_ALT.ar : PLAY_ALT.en);",
  "export const playHref = (lang: Lang): string => (lang === 'ar' ? PLAY_ALT.ar : lang === 'fr' ? PLAY_ALT.fr : PLAY_ALT.en);");
edit(RT, ' *  فلا تُربط من اللغات الأخرى حتى تمرّ نصوصها بخطوط الترجمة. */\nexport const PLAY_ALT',
  ' *  فلا تُربط من اللغات الأخرى حتى تمرّ نصوصها بخطوط الترجمة. French since fr-translation phase 5. */\nexport const PLAY_ALT');
edit('src/components/Footer.astro', "      ...(ar || lang === 'en' ? [{ label: t('foot.l.play'), href: playHref(lang) }] : []),",
  "      ...(ar || lang === 'en' || fr ? [{ label: t('foot.l.play'), href: playHref(lang) }] : []),");
edit('src/pages/oasis-blocks-sw.js.ts', "const manifests = ['ar', 'en'].map(", "const manifests = ['ar', 'en', 'fr'].map(");

const MAN_EN = 'public/oasis-blocks/manifest.en.webmanifest';
const man = JSON.parse(src(MAN_EN));
Object.assign(man, {
  name: take(B, 'blocksManifest:name'), short_name: take(B, 'blocksManifest:short_name'), description: take(B, 'blocksManifest:description'),
  lang: 'fr', dir: 'ltr', id: '/fr/play/oasis-blocks/', start_url: '/fr/play/oasis-blocks/', scope: '/fr/play/oasis-blocks/',
});
gen('public/oasis-blocks/manifest.fr.webmanifest', `${JSON.stringify(man, null, 2)}\n`, rd(MAN_EN).crlf);

// ───────────── pages ─────────────
const crlf = rd('src/pages/en/play/index.astro').crlf;
const page = (rel, view, alt, depth) => gen(rel, [
  '---',
  `import ${view} from '${'../'.repeat(depth)}components/views/${view}.astro';`,
  `import { ${alt} } from '${'../'.repeat(depth)}lib/routes';`,
  '---',
  `<${view} lang="fr" alt={${alt}} />`,
  '',
].join('\n'), crlf);
page('src/pages/fr/play/index.astro', 'PlayHubView', 'PLAY_ALT', 3);
page('src/pages/fr/play/colours-of-al-ahsa/index.astro', 'PlayAlwanView', 'ALWAN_ALT', 4);
page('src/pages/fr/play/little-explorer/index.astro', 'PlayExplorerView', 'EXPLORER_ALT', 4);
page('src/pages/fr/play/2048-oasis-journey/index.astro', 'PlayMergeView', 'MERGE_ALT', 4);
page('src/pages/fr/play/oasis-blocks/index.astro', 'PlayBlocksView', 'BLOCKS_ALT', 4);

reportUnused(B, {});
await verifyUiBlocks([['ar', 'foot.l.play', 'ألعاب الاكتشاف'], ['en', 'foot.l.play', 'Discovery games'], ['fr', 'foot.l.play', B.FR['ui:foot.l.play']]]);
finish('p5-play');
