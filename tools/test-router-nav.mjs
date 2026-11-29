// فحص قبول التنقّل الداخلي (ClientRouter): السلوك بعد الانتقال بين الصفحات واللغات لا عند فتح الصفحة وحدها.
//
// علّة 2026-11-28 (طلب الدمج 376): سكربتات define:vars تُشغَّل من جديد في كل صفحة جديدة وتبقى مستمعاتها
// القديمة حيّة، فتتولّى صفحةً لاحقة بقيم صفحة سابقة. كل صفحة كانت سليمة إن فُتحت وحدها، وكل فحوص البناء
// والإتاحة والأداء تفتح الصفحة وحدها، فمرّت العلّة. هذا الفحص يكرّر تنقّلات الزائر في مستند واحد:
//   - البحث: عربي ← /en/ ← /en/attractions/ ثم بحث بلا نتائج → الرسالة بلغة الصفحة الحالية.
//   - المسارات: مسار أ ← مسار ب ← الرئيسية ← مسار ب → تقدّم كل مسار في خانته، وتقدّم أ لم يُمسّ.
//   - «رحلتي»: /en/plan/ ← الصفحة العربية ← /en/ ← /en/plan/ → البطاقة كما تعرضها الصفحة مفتوحةً وحدها.
// القيم المتوقعة تُقرأ من الصفحة الحالية نفسها (سمات data-* وكتل JSON)، فلا نصوص مكرّرة هنا.
//
// التشغيل كسابقة tools/test-lang-suggest.mjs (puppeteer-core خارج المستودع):
//   PUPPETEER_DIR=<مجلد فيه puppeteer-core> CHROME=<كروم> BASE=http://127.0.0.1:4399 node tools/test-router-nav.mjs
// ووضع الوحدة بلا متصفح (كسر الدالة النقية لـC85 على نسخ في الذاكرة):
//   node tools/test-router-nav.mjs --unit
import { createRequire } from 'node:module';
import { checkRouterScripts } from './check-router-scripts.mjs';

const failures = []; let passed = 0;
const ok = (cond, label, extra = '') => {
  if (cond) { passed++; console.log(`  ✓ ${label}${extra ? ' — ' + extra : ''}`); }
  else { failures.push(label); console.log(`  ✗ ${label}${extra ? ' — ' + extra : ''}`); }
};
const finish = () => {
  console.log(`\n${passed} نجح، ${failures.length} أخفق`);
  if (failures.length) { console.error('✗ ' + failures.join(' · ')); process.exit(1); }
};

// ── وضع الوحدة: C85 يمسك النصّ المتغيّر ولا يمسك سواه ─────────────────────────────
if (process.argv.includes('--unit')) {
  const dv = (vars, body, attrs = '') =>
    `<script${attrs}>(function(){${Object.entries(vars).map(([k, v]) => `const ${k} = ${JSON.stringify(v)};\n`).join('')}${body}})();</script>`;
  const LISTEN = "document.addEventListener('astro:page-load', init);";
  const page = (rel, ...scripts) => ({ rel, html: `<html><body>${scripts.join('')}</body></html>` });
  const run = (pages) => checkRouterScripts(pages);

  console.log('\n── C85 (وحدة) ──');
  let r = run([page('a.html', dv({ GA: 'x' }, LISTEN)), page('b.html', dv({ GA: 'x' }, LISTEN))]);
  ok(r.problems.length === 0 && r.stats.scripts === 2, 'define:vars بقيم ثابتة بين الصفحات يمرّ', JSON.stringify(r.stats));
  r = run([page('a.html', dv({ slug: 'a' }, LISTEN)), page('b.html', dv({ slug: 'b' }, LISTEN))]);
  ok(r.problems.length === 1 && r.problems[0].includes('slug'), 'define:vars بقيمة تتغيّر مع الصفحة ويسجّل page-load يُمسك', r.problems[0] || '');
  r = run([page('a.html', dv({ L: 'ar' }, "document.addEventListener('astro:after-swap', f);")), page('b.html', dv({ L: 'en' }, "document.addEventListener('astro:after-swap', f);"))]);
  ok(r.problems.length === 1, 'after-swap يُمسك كما page-load');
  r = run([page('a.html', dv({ slug: 'a' }, LISTEN, ' data-astro-rerun')), page('b.html', dv({ slug: 'b' }, LISTEN, ' data-astro-rerun'))]);
  ok(r.problems.length === 0, 'data-astro-rerun يُستثنى (يُعاد تشغيله قصداً)');
  r = run([page('a.html', dv({ slug: 'a' }, 'init();')), page('b.html', dv({ slug: 'b' }, 'init();'))]);
  ok(r.problems.length === 0, 'define:vars متغيّر بلا مستمع تنقّل يمرّ (يُشغَّل مع كل صفحة ولا يتراكم)');
  r = run([
    page('a.html', '<script type="application/json" data-x>{"slug":"a","e":"astro:page-load"}</script>', `<script>${LISTEN}</script>`),
    page('b.html', '<script type="application/json" data-x>{"slug":"b","e":"astro:page-load"}</script>', `<script>${LISTEN}</script>`),
  ]);
  ok(r.problems.length === 0 && r.stats.scripts === 0, 'كتلة JSON متغيّرة وسكربت ثابت (النمط الصحيح) يمرّ');
  r = run([page('a.html', dv({ slug: 'a' }, LISTEN, ' type="module"')), page('b.html', dv({ slug: 'b' }, LISTEN, ' type="module"'))]);
  ok(r.problems.length === 0, 'الوحدات (type=module) خارج الفحص');
  r = run([page('a.html', dv({ slug: 'a' }, LISTEN, ' type="text/javascript"')), page('b.html', dv({ slug: 'b' }, LISTEN, ' type="text/javascript"'))]);
  ok(r.problems.length === 1, 'type="text/javascript" كلاسيكي فيُفحص');
  const upper = (s) => s.replace('<script', '<SCRIPT').replace('</script>', '</SCRIPT>');
  r = run([page('a.html', upper(dv({ slug: 'a' }, LISTEN))), page('b.html', dv({ slug: 'b' }, LISTEN))]);
  ok(r.problems.length === 1 && r.stats.scripts === 2, 'وسم <SCRIPT> بأحرف كبيرة يُقرأ');
  // «İ» التركية تصير محرفين بـtoLowerCase فتنزاح المواضع بعدها: يُقصّ السكربت في غير موضعه
  const tr = (s) => 'İstanbul İzmir İ ' + s;
  r = run([page('a.html', tr(dv({ slug: 'a' }, LISTEN))), page('b.html', tr(dv({ slug: 'b' }, LISTEN)))]);
  ok(r.problems.length === 1 && r.stats.scripts === 2, 'نصّ تركي فيه «İ» قبل السكربت لا يزيح القصّ', JSON.stringify(r));
  r = run([page('a.html', tr(dv({ GA: 'x' }, LISTEN))), page('b.html', dv({ GA: 'x' }, LISTEN))]);
  ok(r.problems.length === 0, 'السكربت نفسه في صفحة تركية وغير تركية نصّه واحد', JSON.stringify(r.problems));
  finish();
  process.exit(0);
}

// ── وضع المتصفح ─────────────────────────────────────────────────────────────
const BASE = process.env.BASE ?? 'http://localhost:4399';
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const DIR = (process.env.PUPPETEER_DIR ?? '.').replace(/\\/g, '/');
let puppeteer;
try { puppeteer = createRequire(`${DIR}/x.js`)('puppeteer-core'); }
catch { console.error('لم أجد puppeteer-core. ثبّته في مجلد خارج المستودع ومرّر مساره في PUPPETEER_DIR.'); process.exit(2); }

/** مقارنة مجموعتين بلا ترتيب (فرز بمقارِن صريح: الفرز بلا مقارِن يُسقط بوابة Sonar، القاعدة S2871) */
const sameSet = (a, b) => JSON.stringify([...(a || [])].sort((x, y) => x.localeCompare(y))) === JSON.stringify([...(b || [])].sort((x, y) => x.localeCompare(y)));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'] });

/** صفحة في سياق معزول (تخزين نظيف). page.nav تنقّل داخلي حقيقي عبر ClientRouter لا تحميل مستند جديد. */
async function fresh() {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  // عدّاد astro:page-load ورمز المستند: تحميل مستند جديد يمحو الرمز، فيُعرف أن التنقّل لم يكن داخلياً
  await page.evaluateOnNewDocument(() => {
    window.__navDoc = Math.random().toString(36).slice(2);
    window.__navLoads = 0;
    document.addEventListener('astro:page-load', () => { window.__navLoads++; });
  });
  const cdp = await page.createCDPSession();
  await cdp.send('Network.setBlockedURLs', { urls: ['*googletagmanager.com*', '*google-analytics.com*', '*tile.openstreetmap.org*', '*openfreemap.org*'] });
  page.open = async (p) => {
    await page.goto(BASE + encodeURI(p), { waitUntil: 'networkidle0', timeout: 30000 });
    await page.waitForFunction(() => window.__navLoads > 0, { timeout: 15000 });
    page.doc = await page.evaluate(() => window.__navDoc);
  };
  page.nav = async (p) => {
    const before = await page.evaluate(() => window.__navLoads);
    // نقرة على رابط داخلي كما يفعل الزائر؛ قد تضيع نقرة مبكرة قبل أن يجهز الموجّه فتُعاد
    for (let i = 0; i < 3; i++) {
      await page.evaluate((href) => {
        const a = document.createElement('a'); a.href = href; a.textContent = '·';
        document.body.appendChild(a); a.click();
      }, p);
      try {
        await page.waitForFunction((target, n) => decodeURIComponent(location.pathname) === target && window.__navLoads > n,
          { timeout: 10000 }, p, before);
        break;
      } catch { if (i === 2) throw new Error(`التنقّل إلى ${p} لم يكتمل`); }
    }
    await sleep(300);
    const doc = await page.evaluate(() => window.__navDoc);
    if (doc !== page.doc) throw new Error(`التنقّل إلى ${p} حمّل مستنداً جديداً لا تنقّلاً داخلياً`);
  };
  page.done = () => ctx.close();
  return page;
}

try {
  // ── البحث ──
  console.log('\n── البحث: الرسائل بلغة الصفحة الحالية بعد تنقّل بين لغتين ──');
  {
    const p = await fresh();
    await p.open('/');
    await p.nav('/en/');
    await p.nav('/en/attractions/');
    await p.click('#search-open');
    await p.waitForSelector('#site-search[open]', { timeout: 5000 });
    await p.type('#sm-input', 'qzxjvwq');
    const want = await p.$eval('#site-search', (d) => d.dataset.lEmpty);
    let got = '';
    try {
      await p.waitForFunction((w) => (document.querySelector('#sm-results .sm-msg') || {}).textContent === w, { timeout: 15000 }, want);
      got = want;
    } catch { got = await p.$eval('#sm-results', (el) => el.textContent.trim()); }
    ok(got === want, 'رسالة «لا نتائج» بالإنجليزية في /en/attractions/ بعد البدء من الصفحة العربية', got);
    const idle = await p.$eval('#site-search', (d) => d.dataset.lIdle);
    await p.$eval('#sm-input', (el) => { el.value = ''; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await sleep(400);
    const idleGot = await p.$eval('#sm-results', (el) => el.textContent.trim());
    ok(idleGot === idle, 'رسالة الخانة الفارغة بلغة الصفحة الحالية', idleGot);
    await p.done();
  }

  // ── المسارات ──
  console.log('\n── المسارات: تقدّم كل مسار في خانته بعد مسار ← مسار ← الرئيسية ← مسار ──');
  {
    const A = 'historic-hofuf', B = 'qarah-and-jawatha';
    const p = await fresh();
    const visitKeys = () => p.$$eval('[data-visit]', (bs) => bs.map((b) => b.dataset.visit));
    const tick = async (i) => {
      await p.waitForSelector('[data-visit]:not([hidden])', { timeout: 5000 });
      await p.$$eval('[data-visit]', (bs, n) => bs[n].click(), i);
      await sleep(200);
    };
    const stored = () => p.evaluate(() => Object.fromEntries(Object.keys(localStorage)
      .filter((k) => k.startsWith('va-trail-visited:')).map((k) => [k.slice(17), JSON.parse(localStorage.getItem(k))])));
    await p.open(`/en/trails/${A}/`);
    const keysA = await visitKeys();
    await tick(0);
    await p.nav(`/en/trails/${B}/`);
    const keysB = await visitKeys();
    ok(keysB.length >= 2 && keysB[0] !== keysA[0], 'أزرار المحطات تخصّ المسار الثاني', keysB.slice(0, 2).join(', '));
    await tick(0);
    await p.nav('/en/');
    await p.nav(`/en/trails/${B}/`);
    await tick(1);
    const s = await stored();
    ok(JSON.stringify(s[A]) === JSON.stringify([keysA[0]]), 'تقدّم المسار الأول لم يُمسّ', JSON.stringify(s[A]));
    ok(sameSet(s[B], [keysB[0], keysB[1]]), 'تقدّم المسار الثاني في خانته بمحطتيه', JSON.stringify(s[B]));
    ok(Object.keys(s).every((k) => k === A || k === B), 'لا خانة لمسار لم يُزر', Object.keys(s).join(', '));
    const pressed = await p.$$eval('[data-visit]', (bs) => bs.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.visit));
    ok(sameSet(pressed, [keysB[0], keysB[1]]), 'الأزرار المضغوطة في الصفحة تطابق تقدّم مسارها', pressed.join(', '));
    await p.done();
  }

  // ── رحلتي ──
  console.log('\n── «رحلتي»: البطاقات بلغة الصفحة الحالية بعد تنقّل بين لغتين ──');
  {
    // المتوقَّع = ما تعرضه /en/plan/ حين تُفتح وحدها بالقائمة نفسها؛ فالفحص لا يعرف بنية الصفحة الداخلية
    const card = (pg) => pg.waitForSelector('#plan-list .plan-card', { timeout: 5000 }).then(() =>
      pg.$eval('#plan-list .plan-card', (c) => ({ title: c.querySelector('.pc-t').textContent.trim(), remove: (c.querySelector('.pc-remove') || {}).textContent?.trim() })));
    // الترتيب مقصود: الإنجليزية أولاً ثم العربية ثم العودة. سكربت لغةٍ رآه الموجّه لا يُعاد، فالعودة
    // إلى صفحة لغة زارها الزائر هي الموضع الذي يبقى فيه سياق اللغة الأخرى (علّة ما قبل 376)
    const p = await fresh();
    // أول معلم له زرّ حفظ في الرئيسية العربية (القيم بالرسم العربي كما يحفظها الزرّ)
    await p.open('/');
    const slug = await p.$eval('[data-fav]', (b) => b.dataset.fav);
    await p.evaluate((s) => localStorage.setItem('va-plan', JSON.stringify([s])), slug);
    await p.nav('/en/plan/');
    await card(p);
    await p.nav('/رحلتي/');
    const ar = await card(p);
    await p.nav('/en/');
    await p.nav('/en/plan/');
    const got = await card(p);
    const ref = await fresh();
    await ref.open('/en/');
    await ref.evaluate((s) => localStorage.setItem('va-plan', JSON.stringify([s])), slug);
    await ref.open('/en/plan/');
    const want = await card(ref);
    await ref.done();
    ok(want.title && want.title !== ar.title, 'المرجع: الصفحة الإنجليزية المفتوحة وحدها تعرض عنواناً غير العربي', `${ar.title} / ${want.title}`);
    ok(got.title === want.title, 'عنوان المعلم المحفوظ بالإنجليزية بعد التنقّل', got.title);
    ok(got.remove === want.remove, 'زرّ الحذف بالإنجليزية بعد التنقّل', got.remove);
    await p.done();
  }
} catch (e) {
  failures.push(String(e && e.message || e));
  console.log('  ✗ ' + (e && e.message || e));
} finally {
  await browser.close();
}
finish();
