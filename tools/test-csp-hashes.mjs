// اختبار السياسة الصارمة (بصمات بلا 'unsafe-inline' — تدقيق 2026-11-28، M8).
//
//   node tools/test-csp-hashes.mjs --unit
//       كسر الدوال النقية (csp-hashes.mjs وC86) على نسخ في الذاكرة.
//   PUPPETEER_DIR=<مجلد puppeteer-core> CHROME=<كروم> node tools/test-csp-hashes.mjs
//       يخدم dist بخادم محلي يرسل السياسة الصارمة من dist/_headers **نافذةً** (لا تقريراً)، ويفتح صفحات
//       بكل اللغات ويتنقّل بينها بـClientRouter، ويعدّ أحداث securitypolicyviolation: المطلوب صفر، مع
//       دليل أن السكربتات المضمَّنة عملت فعلاً (لا أن الصفحة صامتة لأن كل شيء حُجب).
//   --break: يحذف بصمة من السياسة قبل الخدمة — يجب أن يُخفق الاختبار.

import { createRequire } from 'node:module'
import { createServer } from 'node:http'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { inlineScripts, isExecutableInline, scriptHash, createHashCollector, strictPolicy, headerInBlock, setHeaderInBlock, parsePolicy } from './csp-hashes.mjs'
import { checkCspHashes } from './check-csp-hashes.mjs'

const failures = []; let passed = 0
const ok = (cond, label, extra = '') => {
  if (cond) { passed++; console.log(`  ✓ ${label}${extra ? ' — ' + extra : ''}`) }
  else { failures.push(label); console.log(`  ✗ ${label}${extra ? ' — ' + extra : ''}`) }
}
const finish = () => {
  console.log(`\n${passed} نجح، ${failures.length} أخفق`)
  process.exit(failures.length ? 1 : 0)
}

const BASE_POLICY = "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'"
const HEADERS = `# comment\n/*\n  X-Content-Type-Options: nosniff\n  Content-Security-Policy: ${BASE_POLICY}\n/img/*\n  Cache-Control: public, max-age=2592000\n`

if (process.argv.includes('--unit')) {
  console.log('── csp-hashes (وحدة) ──')
  const s = inlineScripts('<p>İstanbul İ</p><script>a()</script><script type="application/json">{}</script><script src="/x.js"></script><SCRIPT type="module">b()</SCRIPT><scripts>no</scripts>')
  ok(s.length === 4 && s[0].text === 'a()', '«İ» قبل السكربت لا يزيح القصّ', JSON.stringify(s.map((x) => x.text)))
  ok(s.filter((x) => isExecutableInline(x.attrs)).map((x) => x.text).join(',') === 'a(),b()', 'المنفَّذ وحده: كلاسيكي ووحدة، لا JSON ولا src')
  ok(scriptHash('a()') === "'sha256-" + Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('a()'))).toString('base64') + "'", 'البصمة sha256 بترميز base64 على نص UTF-8')
  ok(scriptHash('ي') !== scriptHash('ى'), 'البصمة تميّز المحارف العربية')

  const c = createHashCollector()
  c.add('a.html', '<script>x()</script><script>y()</script>'); c.add('b.html', '<script>x()</script>')
  let r = c.result()
  ok(r.hashes.length === 2 && r.stats.scripts === 3 && r.stats.pages === 2, 'المجمِّع: بصمتان لثلاثة سكربتات في صفحتين', JSON.stringify(r.stats))
  c.add('c.html', '<button onclick="go()">x</button>')
  ok(c.result().inlineHandlers.join() === 'c.html', 'معالج الحدث المضمَّن يُرصد')
  const c2 = createHashCollector(); c2.add('d.html', '<a href="javascript:void(0)">x</a>')
  ok(c2.result().inlineHandlers.join() === 'd.html', 'رابط javascript: يُرصد')

  const strict = strictPolicy(BASE_POLICY, ["'sha256-AAA='"], '/api/csp-report')
  const sd = parsePolicy(strict)
  const ss = new Set(sd.find(([n]) => n === 'script-src')[1])
  ok(!ss.has("'unsafe-inline'") && ss.has("'sha256-AAA='") && ss.has("'wasm-unsafe-eval'") && ss.has('https://www.googletagmanager.com'), 'الصارمة: بلا unsafe-inline ومع البصمات وبقية المصادر', [...ss].join(' '))
  ok(sd.find(([n]) => n === 'style-src')[1].includes("'unsafe-inline'"), 'style-src لا يُمسّ')
  ok(/report-uri \/api\/csp-report$/.test(strict), 'report-uri في آخرها')
  ok(strictPolicy(strict, ["'sha256-BBB='"], '/api/csp-report').split("'sha256-").length === 2, 'إعادة التوليد تستبدل البصمات لا تراكمها')

  let h = setHeaderInBlock(HEADERS, '/*', 'Content-Security-Policy-Report-Only', strict)
  ok(headerInBlock(h, '/*', 'Content-Security-Policy-Report-Only') === strict && headerInBlock(h, '/*', 'Content-Security-Policy') === BASE_POLICY, 'الرأس يُكتب في كتلة /* ويُقرأ منها')
  ok(headerInBlock(h, '/img/*', 'Content-Security-Policy-Report-Only') === null, 'لا يتسرّب إلى كتلة أخرى')
  h = setHeaderInBlock(h, '/*', 'Content-Security-Policy-Report-Only', 'x')
  ok(h.split('Report-Only').length === 2, 'الكتابة الثانية تستبدل الرأس لا تكرّره')

  // C86
  const col = createHashCollector(); col.add('a.html', '<script>x()</script>'); col.add('b.html', '<script>y()</script>')
  const collected = col.result()
  const good = setHeaderInBlock(HEADERS, '/*', 'Content-Security-Policy-Report-Only', strictPolicy(BASE_POLICY, collected.hashes, '/api/csp-report'))
  ok(checkCspHashes({ headers: good, collected }).problems.length === 0, 'C86: سياسة تغطي كل السكربتات تمرّ', JSON.stringify(checkCspHashes({ headers: good, collected }).problems))
  const oneHash = setHeaderInBlock(HEADERS, '/*', 'Content-Security-Policy-Report-Only', strictPolicy(BASE_POLICY, collected.hashes.slice(0, 1), '/api/csp-report'))
  r = checkCspHashes({ headers: oneHash, collected })
  ok(r.problems.length === 1 && r.problems[0].includes('بلا بصمة'), 'C86: بصمة ناقصة تُمسك مع صفحتها', r.problems[0] || '')
  ok(checkCspHashes({ headers: HEADERS, collected }).problems.length === 1, 'C86: غياب الرأس الصارم يُمسك')
  const lax = setHeaderInBlock(HEADERS, '/*', 'Content-Security-Policy-Report-Only', strictPolicy(BASE_POLICY, collected.hashes, '/api/csp-report').replace("script-src 'self'", "script-src 'self' 'unsafe-inline'"))
  ok(checkCspHashes({ headers: lax, collected }).problems.some((p) => p.includes('unsafe-inline')), "C86: 'unsafe-inline' في الصارمة يُمسك")
  const drift = setHeaderInBlock(HEADERS, '/*', 'Content-Security-Policy-Report-Only', strictPolicy(BASE_POLICY, collected.hashes, '/api/csp-report').replace("object-src 'none'", "object-src 'self'"))
  ok(checkCspHashes({ headers: drift, collected }).problems.some((p) => p.includes('تخالف النافذة')), 'C86: انجراف توجيه آخر عن النافذة يُمسك')
  const noReport = setHeaderInBlock(HEADERS, '/*', 'Content-Security-Policy-Report-Only', strictPolicy(BASE_POLICY, collected.hashes))
  ok(checkCspHashes({ headers: noReport, collected }).problems.some((p) => p.includes('report-uri')), 'C86: غياب report-uri يُمسك')
  const handlers = createHashCollector(); handlers.add('a.html', '<script>x()</script><div onclick="x()"></div>')
  ok(checkCspHashes({ headers: good, collected: { ...handlers.result(), hashes: collected.hashes.slice(0, 1) } }).problems.some((p) => p.includes('معالج حدث')), 'C86: معالج حدث مضمَّن يُمسك')
  const big = createHashCollector(); for (let i = 0; i < 200; i++) big.add(`p${i}.html`, `<script>v(${i})</script>`)
  const bigC = big.result()
  ok(checkCspHashes({ headers: setHeaderInBlock(HEADERS, '/*', 'Content-Security-Policy-Report-Only', strictPolicy(BASE_POLICY, bigC.hashes, '/api/csp-report')), collected: bigC }).problems.some((p) => p.includes('فوق الحدّ')), 'C86: بصمة لكل صفحة تتجاوز الحدّ فتُمسك')
  finish()
}

// ── وضع المتصفح ─────────────────────────────────────────────────────────────
// المجلد ثابت لا وسيط (لا مسار حر من سطر الأوامر)
const DIST = path.resolve('dist')
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const DIR = (process.env.PUPPETEER_DIR ?? '.').replace(/\\/g, '/')
let puppeteer
try { puppeteer = createRequire(`${DIR}/x.js`)('puppeteer-core') }
catch { console.error('لم أجد puppeteer-core. ثبّته في مجلد خارج المستودع ومرّر مساره في PUPPETEER_DIR.'); process.exit(2) }

const headersText = await readFile(path.join(DIST, '_headers'), 'utf8')
let policy = headerInBlock(headersText, '/*', 'Content-Security-Policy-Report-Only')
if (!policy) { console.error('dist/_headers بلا السياسة الصارمة — شغّل tools/gen-csp-hashes.mjs بعد البناء'); process.exit(2) }
// نافذةً لا تقريراً، وبلا report-uri (لا خادم بلاغات هنا)
policy = policy.replace(/;\s*report-uri [^;]+/, '')
if (process.argv.includes('--break')) {
  // حلقة الكسر: تُحذف بصمة سكربت يظهر في كل صفحة (الصنف js على الجذر) فيجب أن يُرصد الحجب
  const victim = scriptHash("document.documentElement.classList.add('js');")
  if (!policy.includes(victim)) { console.error('--break: بصمة سكربت الصنف js غير موجودة في السياسة'); process.exit(2) }
  policy = policy.replace(' ' + victim, '')
  console.log('--break: حُذفت بصمة سكربت الصنف js')
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.geojson': 'application/geo+json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json', '.pbf': 'application/octet-stream', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.mp4': 'video/mp4', '.ico': 'image/x-icon' }
// خريطة مغلقة من مسارات dist تُبنى مرة: الخادم يخدم ما فيها وحده، فلا يُركَّب مسار ملف من الطلب
const FILES = new Map()
async function indexDist(dir, prefix) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const abs = path.join(dir, e.name), url = prefix + e.name
    if (e.isDirectory()) { await indexDist(abs, url + '/') }
    else {
      FILES.set(url, abs)
      if (e.name === 'index.html') FILES.set(prefix, abs)
    }
  }
}
await indexDist(DIST, '/')
const NOT_FOUND = FILES.get('/404.html')
const lookup = (urlPath) => {
  let p
  try { p = decodeURIComponent(urlPath.split('?')[0]) } catch { return null }
  return FILES.get(p) ?? FILES.get(p + '/') ?? null
}
const server = createServer(async (req, res) => {
  const f = lookup(req.url)
  const file = f ?? NOT_FOUND
  const body = await readFile(file)
  res.writeHead(f ? 200 : 404, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'Content-Security-Policy': policy, 'Cache-Control': 'no-store' })
  res.end(body)
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const BASE = `http://127.0.0.1:${server.address().port}`
console.log(`خادم dist على ${BASE} بالسياسة الصارمة نافذةً (${policy.length} محرفاً)`)

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'] })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function fresh() {
  const ctx = await browser.createBrowserContext()
  const page = await ctx.newPage()
  await page.setViewport({ width: 1280, height: 900 })
  await page.evaluateOnNewDocument(() => {
    window.__csp = []
    window.__loads = 0
    document.addEventListener('securitypolicyviolation', (e) => {
      window.__csp.push({ d: e.effectiveDirective, b: e.blockedURI, s: (e.sample || '').slice(0, 50), u: location.pathname })
    })
    document.addEventListener('astro:page-load', () => { window.__loads++ })
  })
  const cdp = await page.createCDPSession()
  await cdp.send('Network.setBlockedURLs', { urls: ['*googletagmanager.com*', '*google-analytics.com*', '*tile.openstreetmap.org*', '*openfreemap.org*', '*api.frankfurter.dev*', '*s3.amazonaws.com*'] })
  return page
}

// ما تحجبه السياسة النافذة اليوم أيضاً فليس من أثر البصمات: ClientRouter في astro (router.js، runScripts)
// يُلحق بعد التنقّل وحدةً فارغة src="data:application/javascript," علامةً ينتظر بها الوحدات المضمَّنة؛
// لا data: في script-src بالسياستين فتُحجب، ويحلّ الموجّه انتظاره بـonerror كما بـonload فلا يتعطّل شيء.
// تُعدّ وتُطبع ولا تُسقط الاختبار — وإضافة data: إلى script-src باب XSS لا إصلاح.
export const isRouterSentinel = (v) => v.d === 'script-src-elem' && v.b === 'data' && !v.s
const violations = [], sentinels = []
const collect = async (page, where) => {
  const all = await page.evaluate(() => window.__csp.splice(0))
  for (const x of all) (isRouterSentinel(x) ? sentinels : violations).push({ where, ...x })
  return all.filter((x) => !isRouterSentinel(x))
}

// صفحات بكل اللغات وبكل أنماط السكربتات: الرئيسية بفصولها، معلم، مسار، الخريطتان، رحلتي، أدوات السفر،
// الفعاليات، الألعاب، ومعلم أوردي يحمل سكربت إرجاء النستعليق (data-hero)
const PAGES = [
  '/', '/en/', '/zh/', '/de/', '/ru/', '/ur/', '/tr/',
  '/en/attractions/jabal-al-qarah/', '/ur/attractions/jabal-al-qarah/', '/معالم/جبل-القارة/',
  '/en/trails/historic-hofuf/', '/en/map/', '/en/terrain-map/', '/en/plan/', '/en/travel-tools/',
  '/en/events/', '/en/play/', '/خريطة-تضاريس/',
]

try {
  console.log('\n── فتح الصفحات وحدها ──')
  const page = await fresh()
  for (const p of PAGES) {
    const f = lookup(encodeURI(p))
    if (!f) { ok(false, `${p} موجودة في dist`); continue }
    await page.goto(BASE + encodeURI(p), { waitUntil: 'networkidle0', timeout: 45000 })
    await page.waitForFunction(() => window.__loads > 0, { timeout: 15000 }).catch(() => {})
    await sleep(400)
    const v = await collect(page, p)
    // دليل التشغيل: سكربت الصنف js وسكربت ClientRouter وكلاهما مضمَّن أو من الموقع
    const ran = await page.evaluate(() => ({ js: document.documentElement.classList.contains('js'), loads: window.__loads }))
    ok(v.length === 0 && ran.js && ran.loads > 0, `${p}: لا حجب، والسكربتات المضمَّنة عملت`, v.length ? JSON.stringify(v.slice(0, 2)) : `loads=${ran.loads}`)
  }

  console.log('\n── التنقّل داخل الموقع (المستند نفسه وسياسته) ──')
  const nav = await fresh()
  await nav.goto(BASE + '/', { waitUntil: 'networkidle0', timeout: 45000 })
  await nav.waitForFunction(() => window.__loads > 0, { timeout: 15000 })
  const SEQ = ['/en/', '/en/attractions/jabal-al-qarah/', '/ur/attractions/jabal-al-qarah/', '/zh/', '/en/trails/historic-hofuf/', '/en/plan/', '/en/travel-tools/', '/en/terrain-map/', '/de/', '/']
  for (const p of SEQ) {
    const before = await nav.evaluate(() => window.__loads)
    let done = false
    for (let i = 0; i < 3 && !done; i++) {
      await nav.evaluate((href) => { const a = document.createElement('a'); a.href = href; a.textContent = '·'; document.body.appendChild(a); a.click() }, p)
      done = await nav.waitForFunction((t, n) => decodeURIComponent(location.pathname) === t && window.__loads > n, { timeout: 12000 }, p, before).then(() => true, () => false)
    }
    await sleep(500)
    const v = await collect(nav, `nav→${p}`)
    ok(done && v.length === 0, `تنقّل إلى ${p}: لا حجب`, done ? (v.length ? JSON.stringify(v.slice(0, 2)) : '') : 'لم يكتمل التنقّل')
  }
  // البحث بعد التنقّل: سكربت مضمَّن يعمل في الصفحة الحالية (يفتح الحوار ويكتب رسالة)
  await nav.click('#search-open').catch(() => {})
  await sleep(300)
  const searchOpen = await nav.evaluate(() => document.getElementById('site-search')?.open === true)
  ok(searchOpen, 'حوار البحث يفتح بعد سلسلة التنقّل (سكربته المضمَّن يعمل)')
  await collect(nav, 'search')
} finally {
  await browser.close()
  server.close()
}

if (sentinels.length) console.log(`
علامة موجّه astro (data:) محجوبة بالسياستين: ${sentinels.length} مرة — لا أثر لها`)
if (violations.length) {
  const byDir = {}
  for (const v of violations) byDir[`${v.d} ${v.b}`] = (byDir[`${v.d} ${v.b}`] || 0) + 1
  console.log('\nالمحجوب:', JSON.stringify(byDir))
}
finish()
