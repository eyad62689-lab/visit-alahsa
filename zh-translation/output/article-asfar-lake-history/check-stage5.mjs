// Stage-5 mechanical checks for asfar-lake-history (zh).
// Run from the repository root:
//   node zh-translation/output/article-asfar-lake-history/check-stage5.mjs [file] [--break]
// --break runs the same checks on in-memory broken copies and expects each to fail.
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'zh-translation/output/article-asfar-lake-history';
const args = process.argv.slice(2);
const doBreak = args.includes('--break');
const fileArg = args.find(a => !a.startsWith('--')) || 'asfar-lake-history.stage5.md';
const zhPath = path.join(DIR, path.basename(fileArg));
const EN = fs.readFileSync('src/content/blog/asfar-lake-history-en.md', 'utf8').replace(/\r\n/g, '\n');
const TB = JSON.parse(fs.readFileSync(path.join(DIR, 'termbase-additions.stage4.json'), 'utf8')).additions;

function split(md) {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(md);
  if (!m) throw new Error('no frontmatter');
  return { fm: m[1], body: m[2] };
}
function fmVal(fm, key) {
  const l = fm.split(String.fromCharCode(10)).find((s) => s.startsWith(key + ':'));
  return l === undefined ? null : l.slice(key.length + 1).trim();
}
function blocks(body) {
  // classify each non-empty line: heading, bullet, numbered, paragraph
  const out = [];
  for (const line of body.split('\n')) {
    if (!line.trim()) continue;
    if (/^## /.test(line)) out.push('h2');
    else if (/^#/.test(line)) out.push('h?');
    else if (/^- /.test(line)) out.push('li');
    else if (/^\d+\. /.test(line)) out.push('ol');
    else out.push('p');
  }
  return out;
}
const extLinks = s => [...s.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map(m => m[1]);
const intLinks = s => [...s.matchAll(/\]\((\/[^)\s]*)\)/g)].map(m => m[1]);
const sourceLines = body => {
  const i = body.search(/^## (参考来源|Sources)\s*$/m);
  return body.slice(i).split('\n').filter(l => /^\d+\. /.test(l));
};

function run(zh) {
  const res = [];
  const ok = (name, pass, info = '') => res.push({ name, pass: !!pass, info });
  const Z = split(zh), E = split(EN);

  // frontmatter
  for (const k of ['key', 'slug', 'pubDate', 'heroImage']) ok(`frontmatter ${k} verbatim`, fmVal(Z.fm, k) === fmVal(E.fm, k), fmVal(Z.fm, k));
  ok('frontmatter lang: zh', fmVal(Z.fm, 'lang') === 'zh');
  ok('frontmatter has no seoDescription', !/^seoDescription:/m.test(Z.fm));
  ok('frontmatter topic 哈萨地标', fmVal(Z.fm, 'topic') === '"哈萨地标"');
  const keysZ = [...Z.fm.matchAll(/^([A-Za-z]+):/gm)].map(m => m[1]).join(',');
  const keysE = [...E.fm.matchAll(/^([A-Za-z]+):/gm)].map(m => m[1]).filter(k => k !== 'seoDescription').join(',');
  ok('frontmatter key order = English minus seoDescription', keysZ === keysE, keysZ);
  ok('FAQ pairs = English', (Z.fm.match(/^  - q:/gm) || []).length === (E.fm.match(/^  - q:/gm) || []).length);

  // headings / blocks
  const hZ = (Z.body.match(/^## /gm) || []).length;
  ok('12 ## headings', hZ === 12 && hZ === (E.body.match(/^## /gm) || []).length, hZ);
  const bZ = blocks(Z.body), bE = blocks(E.body);
  ok('block sequence identical to English (h2/p/li/ol)', bZ.join() === bE.join(), `zh ${bZ.length} / en ${bE.length}`);
  ok('paragraph count = English', bZ.filter(x => x === 'p').length === bE.filter(x => x === 'p').length, bZ.filter(x => x === 'p').length);
  ok('bold markers = English', (Z.body.match(/\*\*/g) || []).length === (E.body.match(/\*\*/g) || []).length);

  // links
  const xz = extLinks(zh), xe = extLinks(EN);
  ok('44 external links, same targets and order as English', xz.length === 44 && xz.join('\n') === xe.join('\n'), xz.length);
  const iz = intLinks(Z.body), ie = intLinks(E.body);
  ok('5 internal links under /zh/ with trailing slash', iz.length === 5 && iz.every(u => /^\/zh\/.*\/$/.test(u)), iz.join(' '));
  ok('internal links = English targets with /zh/', iz.join() === ie.map(u => u.replace(/^\/en\//, '/zh/')).join());

  // sources
  const sz = sourceLines(Z.body), se = sourceLines(E.body);
  ok('22 source lines numbered 1..22', sz.length === 22 && sz.every((l, i) => l.startsWith(`${i + 1}. `)), sz.length);
  ok('source-line URLs equal line by line', sz.every((l, i) => extLinks(l).join() === extLinks(se[i] || '').join()));
  ok('no source line identical to its English counterpart', sz.every((l, i) => l !== se[i]));

  // characters
  ok('no U+00A0', !zh.includes('\u00A0'));
  ok('no Arabic-Indic / full-width digits', !/[\u0660-\u0669\u06F0-\u06F9\uFF10-\uFF19]/.test(zh));
  ok('no tab, no CR, no trailing whitespace, single final newline', !/[\t\r]/.test(zh) && !/[ ]+\n/.test(zh) && /[^\n]\n$/.test(zh));
  const prose = Z.body.replace(/\]\([^)]*\)/g, ']').replace(/[\u0600-\u06FF]+/g, '');
  ok('no half-width , ; ? ! ( ) next to a Chinese character', !/[\u4e00-\u9fff][,;?!()]|[,;?!(][\u4e00-\u9fff]/.test(prose + Z.fm));
  ok('no ASCII double quote in body', !/"/.test(Z.body));
  ok('“ ” balanced', (zh.match(/“/g) || []).length === (zh.match(/”/g) || []).length);
  ok('（ ） balanced', (zh.match(/（/g) || []).length === (zh.match(/）/g) || []).length);
  ok('《 》 balanced per line', zh.split('\n').every(l => (l.match(/《/g) || []).length === (l.match(/》/g) || []).length));
  ok('Latin/digit and Chinese separated by one space (no glue)', !/[\u4e00-\u9fff][A-Za-z0-9]|[A-Za-z0-9][\u4e00-\u9fff]/.test(prose.replace(/\*\*/g, '')), (prose.match(/.{0,6}([\u4e00-\u9fff][A-Za-z0-9]|[A-Za-z0-9][\u4e00-\u9fff]).{0,6}/) || [''])[0]);
  ok('no doubled particles', !/的的|了了|在在|是是/.test(zh));
  ok('simplified only (traditional probe)', !/[這們說為與從對會來時個學國門書號將對]/.test(zh));

  // termbase / rulings
  ok('lake name 阿斯法湖, no 黄 anywhere', zh.includes('阿斯法湖') && !zh.includes('黄'));
  ok('no 奥斯曼 / 波斯湾 / 最大的天然 / 人工湖 / 天然湖', !/奥斯曼|波斯湾|最大的天然|人工湖|天然湖/.test(zh));
  ok('海湾 only inside 阿拉伯湾 (no bare 海湾)', !/海湾/.test(zh));
  ok('Gulf Gazetteer as 《阿拉伯湾地名志》', zh.includes('《阿拉伯湾地名志》（Gulf Gazetteer）'));
  ok('灌溉总局 without 沙特', zh.includes('灌溉总局') && !zh.includes('沙特灌溉总局'));
  ok('al-Bahrayn not explained (no 两海 / 两片水域)', !/两海|两片水域/.test(zh));
  ok('no retired form (艾斯迈仪, 语言修订, 关键生物多样性区域)', !/艾斯迈仪|语言修订|关键生物多样性区域/.test(zh));
  ok('epithet verbatim “夏日的黛色，冬日的素白”', zh.includes('“夏日的黛色，冬日的素白”'));
  ok('Hijri first mention 伊斯兰历 1379 年（公元 1960 年）', zh.includes('伊斯兰历 1379 年（公元 1960 年）'));
  ok('“two miles square” kept Latin', zh.includes('“two miles square”'));
  ok('areas 2,170 / 10,780 公顷 only', zh.includes('2,170 公顷') && zh.includes('10,780 公顷'));
  const missing = [];
  for (const e of TB) {
    for (const f of e.zh.split(' · ').map(s => s.replace(/^then /, '').replace(/^全名 /, ''))) {
      const forms = f.split(' / ').map(s => s.trim());
      for (const form of forms) {
        const probe = form.replace(/^“|”$/g, '').replace(/（[^）]*）$/, '').replace(/^简称/, '');
        if (probe && !zh.includes(probe) && !/，即|^“murr/.test(form)) missing.push(probe);
      }
    }
  }
  ok('every zh form of termbase-additions.stage4.json present', missing.length === 0, missing.join(' | '));

  // misparse sweep
  ok('misparse sweep: 上海/北京/中国/环卫/东北约/时下/日更', !/上海|北京|中国|环卫|东北约|时下|日更/.test(zh));
  return res;
}

const zh = fs.readFileSync(zhPath, 'utf8');
const res = run(zh);
for (const r of res) console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.info !== '' && !r.pass ? '  [' + r.info + ']' : ''}`);
const fails = res.filter(r => !r.pass).length;
console.log(`${res.length - fails}/${res.length} pass`);

if (doBreak) {
  const breaks = [
    ['U+00A0', s => s.replace('阿斯法湖', '阿斯法\u00A0湖'), 'no U+00A0'],
    ['Arabic-Indic digit', s => s.replace('2,170', '٢,170'), 'no Arabic-Indic / full-width digits'],
    ['external link swapped', s => s.replace('spa.gov.sa/1901639', 'spa.gov.sa/1901640'), '44 external links, same targets and order as English'],
    ['internal link without slash', s => s.replace('/zh/unesco/', '/zh/unesco'), '5 internal links under /zh/ with trailing slash'],
    ['seoDescription added', s => s.replace('lang: zh', 'seoDescription: "x"\nlang: zh'), 'frontmatter has no seoDescription'],
    ['pubDate changed', s => s.replace('pubDate: 2026-12-02', 'pubDate: 2026-12-03'), 'frontmatter pubDate verbatim'],
    ['heading dropped', s => s.replace('## 归根结底\n', '归根结底\n'), '12 ## headings'],
    ['paragraph merged', s => s.replace('\n\n不过，这座湖的名字比这份决定要早得多。', '不过，这座湖的名字比这份决定要早得多。'), 'paragraph count = English'],
    ['source line = English', s => s.replace(/^17\. .*$/m, EN.match(/^17\. .*$/m)[0]), 'no source line identical to its English counterpart'],
    ['misparse', s => s.replace('归根结底', '中国结底'), 'misparse sweep: 上海/北京/中国/环卫/东北约/时下/日更'],
    ['ruling 黄湖', s => s.replace('阿斯法湖', '阿斯法湖（黄湖）'), 'lake name 阿斯法湖, no 黄 anywhere'],
  ];
  let bad = 0;
  for (const [label, f, name] of breaks) {
    const r = run(f(zh)).find(x => x.name === name);
    const caught = r && !r.pass;
    if (!caught) bad++;
    console.log(`break ${caught ? 'CAUGHT' : 'MISSED'}  ${label}`);
  }
  console.log(`break test: ${breaks.length - bad}/${breaks.length} caught`);
  if (bad) process.exitCode = 1;
}
if (fails) process.exitCode = 1;
