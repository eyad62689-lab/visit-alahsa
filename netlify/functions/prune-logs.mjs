// تنظيف السجلات القديمة — دالة مجدولة يومية.
//
// bot-log تكتب سجلاً لكل طلب زحف بلا سقف، وcopy-log والمستشار يكتبان عدّادات يومية لكل عنوان، ولم يكن
// شيء يحذف أياً منها: سكربت واحد يكرّر curl كان يكبّر المخزن بلا حدّ، ومعه كلفة list() في theft-scan.
// المسح الأسبوعي يقرأ آخر 7 أيام من الزحف والشهر الجاري من النسخ وحدها، فالاحتفاظ 30 يوماً يكفيه.
//
// ما يُحذف (ما عداه لا يُمسّ، ومنه إحصاء المستشار المجمّع وإنفاقه الشهري):
//   crawl-logs  YYYY-MM-DD/…            يوم أقدم من الحدّ
//   copy-logs   YYYY-MM/…               شهر أقدم من شهر الحدّ
//               ip/YYYY-MM-DD/…         يوم أقدم من الحدّ
//               sessions/<id>           آخر نسخ فيه (last) أقدم من الحدّ
//   advisor     ip/YYYY-MM-DD/…         يوم أقدم من الحدّ
//               op/YYYY-MM-DD/…         (عدّاد عمليات لوحة الرحلة) يوم أقدم من الحدّ
//               conv/YYYY-MM-DD/…       (ملخصات المحادثات بلا نصّها) يوم أقدم من الحدّ
//
// الدالة المجدولة محدودة الزمن: تتوقف عن بدء حذف جديد بعد TIME_BUDGET_MS، وما بقي يُستكمل في اليوم التالي.

import { getStore } from '@netlify/blobs'

export const RETENTION_DAYS = 30
const TIME_BUDGET_MS = 20_000
const CONCURRENCY = 8

/** حدّا الاحتفاظ: اليوم YYYY-MM-DD والشهر YYYY-MM؛ ما قبلهما (مقارنة نصية) يُحذف */
export function cutoffs(now = new Date(), days = RETENTION_DAYS) {
  const c = new Date(now.getTime() - days * 86400e3).toISOString()
  return { day: c.slice(0, 10), month: c.slice(0, 7), iso: c }
}

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/
const MONTH_RE = /^\d{4}-\d{2}$/

/** أسماء «المجلدات» الأولى تحت البادئة (بلا البادئة ولا الشرطة الختامية) */
async function folders(store, prefix) {
  const { directories } = await store.list({ prefix, directories: true })
  return directories.map((d) => d.slice(prefix.length).replace(/\/$/, ''))
}

/** يحذف المفاتيح بتوازٍ محدود حتى نفاد الزمن؛ يعيد عدد المحذوف */
async function deleteKeys(store, keys, deadline) {
  let next = 0, done = 0
  async function worker() {
    for (let i = next++; i < keys.length && Date.now() < deadline; i = next++) {
      try { await store.delete(keys[i]); done++ } catch { /* يُعاد في الدورة التالية */ }
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, keys.length) }, worker))
  return done
}

/** يحذف كل ما تحت prefix<مجلد>/ حيث المجلد تاريخ (يطابق re) أقدم من limit */
async function pruneDated(store, prefix, re, limit, deadline) {
  let n = 0
  for (const name of await folders(store, prefix)) {
    if (Date.now() >= deadline) break
    if (!re.test(name) || name >= limit) continue
    const { blobs } = await store.list({ prefix: `${prefix}${name}/` })
    n += await deleteKeys(store, blobs.map((b) => b.key), deadline)
  }
  return n
}

/** عدّادات الجلسات بلا تاريخ في مفتاحها: يُقرأ حقل last ويُحذف الأقدم من الحدّ (والتالف كذلك) */
async function pruneSessions(store, limitIso, deadline) {
  const { blobs } = await store.list({ prefix: 'sessions/' })
  const stale = []
  let next = 0
  async function worker() {
    for (let i = next++; i < blobs.length && Date.now() < deadline; i = next++) {
      let v = null
      try { v = await store.get(blobs[i].key, { type: 'json' }) } catch { /* تالف */ }
      if (!v || typeof v.last !== 'string' || v.last < limitIso) stale.push(blobs[i].key)
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, blobs.length) }, worker))
  return deleteKeys(store, stale, deadline)
}

/** التنظيف كله على مخازن مُمرَّرة (يُختبر على خادم Blobs المحلي: tools/test-server-functions.mjs) */
export async function pruneAll({ crawl, copy, advisor }, { now = new Date(), budgetMs = TIME_BUDGET_MS } = {}) {
  const deadline = Date.now() + budgetMs
  const c = cutoffs(now)
  const res = {}
  res.crawl = await pruneDated(crawl, '', DAY_RE, c.day, deadline)
  res.copyEvents = await pruneDated(copy, '', MONTH_RE, c.month, deadline)
  res.copyIp = await pruneDated(copy, 'ip/', DAY_RE, c.day, deadline)
  res.copySessions = await pruneSessions(copy, c.iso, deadline)
  res.advisorIp = await pruneDated(advisor, 'ip/', DAY_RE, c.day, deadline)
  res.advisorOp = await pruneDated(advisor, 'op/', DAY_RE, c.day, deadline)
  res.advisorConv = await pruneDated(advisor, 'conv/', DAY_RE, c.day, deadline)
  res.timedOut = Date.now() >= deadline
  return res
}

export default async () => {
  const res = await pruneAll({
    crawl: getStore('crawl-logs'),
    copy: getStore('copy-logs'),
    advisor: getStore({ name: 'advisor', consistency: 'strong' }),
  })
  console.log('prune-logs', JSON.stringify(res))
  return new Response('ok')
}

// يومياً 2 فجراً UTC — قبل المسح الأسبوعي (الاثنين 3 فجراً) بساعة
export const config = { schedule: '0 2 * * *' }
