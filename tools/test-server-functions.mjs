// اختبار دوال Netlify لحماية المحتوى والمستشار على خادم Blobs محلي (@netlify/blobs/server) — بلا شبكة.
//
// يحرس ما أصلحه تدقيق الكود 2026-11-28:
//   M1 تقرير theft-scan يهرّب user-agent والمسار (نصّ خارجي) فلا يغلق الشيفرة السطرية ولا يكسر الجدول
//   M7 المسح يحلّل عيّنة موزّعة على اليوم كله، ويطبع العدد الكلي لا عدد العيّنة
//   M2 prune-logs يحذف ما مضى عليه 30 يوماً ولا يمسّ ما بعده ولا الإحصاء
//   M4 لا تجزئة عنوان بلا ملح: copy-log لا يخزّن شيئاً حين لا سرّ متاحاً، والملح المشتق ليس فارغاً
//   M3 المستشار على مسار مخصص بحدّ معدّل، والواجهة تطلب المسار نفسه
//
// حلقة الكسر: THEFT_SCAN / PRUNE_LOGS / COPY_LOG / ADVISOR_CORE تشير إلى نسخة معدَّلة من الوحدة.

import { BlobsServer } from '@netlify/blobs/server'
import { getStore } from '@netlify/blobs'
import { mkdtempSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const mod = (envName, rel) => import(pathToFileURL(resolve(ROOT, process.env[envName] || rel)).href)

let pass = 0, fail = 0
const check = (name, ok, detail = '') => {
  if (ok) { pass++; console.log(`  ✓ ${name}`) } else { fail++; console.log(`  ✗ ${name}${detail ? ' — ' + detail : ''}`) }
}

const dir = mkdtempSync(join(tmpdir(), 'va-blobs-'))
const server = new BlobsServer({ directory: dir, token: 'test-token' })
const { port } = await server.start()
globalThis.netlifyBlobsContext = Buffer.from(JSON.stringify({ edgeURL: `http://localhost:${port}`, siteID: 'test-site', token: 'test-token' })).toString('base64')

try {
  const theft = await mod('THEFT_SCAN', 'netlify/functions/theft-scan.mjs')
  const prune = await mod('PRUNE_LOGS', 'netlify/functions/prune-logs.mjs')
  const core = await mod('ADVISOR_CORE', 'netlify/functions/advisor/core.mjs')

  // ── M1: التهريب ──
  console.log('── M1 تقرير المسح ──')
  const evilUa = 'x` ![p](https://evil.example/t.png) | `y\\'
  const evilPath = '/a`[click](https://evil.example)`'
  const report = theft.buildReport({
    now: new Date('2026-11-28T00:00:00Z'), matches: [], searched: 0, searchNote: null, emailNote: null,
    crawl: { suspects: [{ kind: 'ua', who: evilUa, hits: 120 }], topUa: [[evilUa, 120]], total: 120, listed: 120 },
    copySummary: { total: 1, sampled: 1, suspicious: 0, topPaths: [[evilPath, 1]] },
  })
  const rows = report.split('\n').filter((l) => l.includes('evil.example'))
  check('ثلاثة أسطر تحمل النصّ الخارجي', rows.length === 3, String(rows.length))
  for (const r of rows) {
    // كل نصّ خارجي داخل شيفرة سطرية واحدة: علامتا ` بالضبط في السطر
    check(`النصّ داخل شيفرة واحدة: ${r.slice(0, 40)}`, (r.match(/`/g) || []).length === 2, r)
  }
  const tableRows = rows.filter((r) => r.startsWith('|'))
  for (const r of tableRows) {
    const unescaped = r.replace(/\\\\/g, '').match(/(?<!\\)\|/g) || []
    check('الجدول بعمودين (3 فواصل غير مهرّبة)', unescaped.length === 3, r)
  }

  // ── M7: العيّنة والعدد ──
  console.log('── M7 العيّنة الموزّعة ──')
  const items = Array.from({ length: 10000 }, (_, i) => i)
  const s = theft.spreadSample(items, 572)
  check('العيّنة بالحجم المطلوب', s.length === 572, String(s.length))
  check('العيّنة تبلغ آخر اليوم', Math.max(...s) >= 9900, String(Math.max(...s)))
  check('العيّنة بلا تكرار', new Set(s).size === s.length)
  check('القائمة الأقصر تُعاد كاملة', theft.spreadSample([1, 2, 3], 10).length === 3)
  const crawlStore = getStore('m7-crawl')
  for (let i = 0; i < 30; i++) await crawlStore.setJSON(`2026-11-27/${String(1000 + i)}-x`, { ua: `ua-${i}` })
  const { entries, total } = await theft.listEntries(crawlStore, '2026-11-27/', 10)
  check('listEntries يعيد العدد الكلي', total === 30, String(total))
  check('listEntries يقرأ العيّنة وحدها', entries.length === 10, String(entries.length))
  check('العيّنة تشمل آخر السجلات', entries.some((e) => Number(e.ua.slice(3)) >= 27), entries.map((e) => e.ua).join(','))

  // ── M2: التنظيف ──
  console.log('── M2 تنظيف السجلات ──')
  const now = new Date('2026-11-28T12:00:00Z')
  const crawl = getStore('m2-crawl'), copy = getStore('m2-copy'), advisor = getStore('m2-advisor')
  await crawl.setJSON('2026-10-01/1-a', {}); await crawl.setJSON('2026-10-27/1-b', {}); await crawl.setJSON('2026-11-20/1-c', {})
  await copy.setJSON('2026-09/1-a', {}); await copy.setJSON('2026-10/1-b', {}); await copy.setJSON('2026-11/1-c', {})
  await copy.setJSON('ip/2026-10-01/h', {}); await copy.setJSON('ip/2026-11-27/h', {})
  await copy.setJSON('sessions/old', { n: 1, last: '2026-10-01T00:00:00Z' }); await copy.setJSON('sessions/new', { n: 1, last: '2026-11-27T00:00:00Z' })
  await advisor.setJSON('ip/2026-10-01/h', { n: 3 }); await advisor.setJSON('ip/2026-11-27/h', { n: 3 })
  await advisor.setJSON('stats/2026-10-01/web', { n: 9 }); await advisor.setJSON('spend/2026-10', { usd: 1 })
  const res = await prune.pruneAll({ crawl, copy, advisor }, { now })
  const keys = async (st) => (await st.list()).blobs.map((b) => b.key).sort((a, b) => a.localeCompare(b))
  const ck = await keys(crawl), cp = await keys(copy), ad = await keys(advisor)
  check('الزحف: حُذف الأقدم من 30 يوماً وحده', JSON.stringify(ck) === JSON.stringify(['2026-11-20/1-c']), ck.join(','))
  check('النسخ: حُذفت الأشهر قبل شهر الحدّ وحدها', cp.includes('2026-10/1-b') && cp.includes('2026-11/1-c') && !cp.includes('2026-09/1-a'), cp.join(','))
  check('النسخ: عدّادات العناوين القديمة حُذفت', !cp.includes('ip/2026-10-01/h') && cp.includes('ip/2026-11-27/h'), cp.join(','))
  check('النسخ: الجلسات القديمة حُذفت', !cp.includes('sessions/old') && cp.includes('sessions/new'), cp.join(','))
  check('المستشار: عدّاد العنوان القديم حُذف والإحصاء والإنفاق باقيان',
    JSON.stringify(ad) === JSON.stringify(['ip/2026-11-27/h', 'spend/2026-10', 'stats/2026-10-01/web']), ad.join(','))
  check('التنظيف لم ينفد زمنه', res.timedOut === false, JSON.stringify(res))

  // ── M4: الملح ──
  console.log('── M4 ملح التجزئة ──')
  check('IP_HASH_SALT أولاً', core.ipHashSalt({ IP_HASH_SALT: 's1', ANTHROPIC_API_KEY: 'k' }) === 's1')
  const derived = core.ipHashSalt({ ANTHROPIC_API_KEY: 'k' })
  check('بلا ملح: ملح مشتق غير فارغ ولا يساوي المفتاح', typeof derived === 'string' && derived.length >= 32 && derived !== 'k', String(derived))
  check('بلا ملح ولا مفتاح: null', core.ipHashSalt({}) === null)
  // اشتقاق bot-log (WebCrypto في Deno) بالمعاملات نفسها يطابق اشتقاق Node
  {
    const enc = new TextEncoder(), H = core.SALT_HKDF
    const base = await crypto.subtle.importKey('raw', enc.encode('k'), 'HKDF', false, ['deriveBits'])
    const bits = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode(H.salt), info: enc.encode(H.info) }, base, H.bytes * 8)
    check('ملح bot-log (WebCrypto) يطابق ملح Node', Buffer.from(bits).toString('hex') === derived)
    const botSrc0 = readFileSync(join(ROOT, 'netlify/edge-functions/bot-log.mjs'), 'utf8')
    check('bot-log يشتق بمعاملات SALT_HKDF نفسها', botSrc0.includes(`salt: enc.encode('${H.salt}'), info: enc.encode('${H.info}') }, base, ${H.bytes * 8})`))
  }
  // copy-log دون أي سرّ: لا يخزّن شيئاً
  const saved = { salt: process.env.IP_HASH_SALT, key: process.env.ANTHROPIC_API_KEY }
  delete process.env.IP_HASH_SALT; delete process.env.ANTHROPIC_API_KEY
  const copyLog = (await mod('COPY_LOG', 'netlify/functions/copy-log.mjs')).default
  const req = new Request('https://visit-alahsa.com/.netlify/functions/copy-log', {
    method: 'POST', headers: { origin: 'https://visit-alahsa.com', 'content-type': 'application/json' },
    body: JSON.stringify({ session: 's', length: 10, path: '/', lang: 'zh' }),
  })
  const origErr = console.error; console.error = () => {}
  const r = await copyLog(req, { ip: '203.0.113.7', deploy: { context: 'production' } })
  console.error = origErr
  const stored = (await getStore('copy-logs').list()).blobs.length
  check('copy-log بلا ملح: 204 ولا تخزين', r.status === 204 && stored === 0, `status=${r.status} stored=${stored}`)
  process.env.IP_HASH_SALT = 'test-salt'
  const r2 = await copyLog(new Request(req.url, { method: 'POST', headers: req.headers, body: JSON.stringify({ session: 's2', length: 10, path: '/zh/', lang: 'zh' }) }),
    { ip: '203.0.113.7', deploy: { context: 'production' } })
  const ev = (await getStore('copy-logs').list()).blobs.map((b) => b.key).filter((k) => /^\d{4}-\d{2}\//.test(k))
  const evBody = ev.length ? await getStore('copy-logs').get(ev[0], { type: 'json' }) : null
  check('copy-log بالملح: يخزّن الحدث', r2.status === 204 && ev.length === 1, `events=${ev.length}`)
  check('copy-log يحفظ لغة الصفحة (zh لا ar)', evBody?.lang === 'zh', String(evBody?.lang))
  if (saved.salt === undefined) delete process.env.IP_HASH_SALT; else process.env.IP_HASH_SALT = saved.salt
  if (saved.key !== undefined) process.env.ANTHROPIC_API_KEY = saved.key
  // bot-log (Deno) لا يُستورد هنا: يُفحص نصّه أنه لا يجزّئ بملح فارغ
  const botSrc = readFileSync(join(ROOT, 'netlify/edge-functions/bot-log.mjs'), 'utf8')
  check("bot-log بلا تراجع إلى ملح فارغ (|| '')", !/IP_HASH_SALT'\)\s*\|\|\s*''/.test(botSrc) && /if \(!ip \|\| !salt\) return null/.test(botSrc))

  // ── M3: حدّ المعدّل ──
  console.log('── M3 حدّ معدّل المستشار ──')
  const advSrc = readFileSync(join(ROOT, process.env.ADVISOR_FN || 'netlify/functions/advisor/advisor.mjs'), 'utf8')
  const cfg = /export const config = \{\s*path: '([^']+)',\s*rateLimit: \{ windowLimit: (\d+), windowSize: (\d+), aggregateBy: \[([^\]]*)\] \},?\s*\}/.exec(advSrc)
  check('advisor.mjs يعلن مساراً وحدّ معدّل', Boolean(cfg))
  if (cfg) {
    check('الحدّ معقول (≤ 20 في الدقيقة لكل عنوان)', +cfg[2] <= 20 && +cfg[3] >= 60 && /'ip'/.test(cfg[4]), cfg[0])
    const ui = readFileSync(join(ROOT, 'src/components/Advisor.astro'), 'utf8')
    const defaults = [...ui.matchAll(/(?:\?\?|\|\|) '([^']+)'/g)].map((m) => m[1]).filter((p) => p.includes('advisor'))
    check('الواجهة تطلب مسار الدالة نفسه', defaults.length === 2 && defaults.every((p) => p === cfg[1]), defaults.join(','))
  }
} finally {
  await server.stop()
  rmSync(dir, { recursive: true, force: true })
}

console.log(`\n${pass} نجح، ${fail} أخفق`)
process.exit(fail ? 1 : 0)
