// تسجيل الزواحف (طبقة الحماية ٣) — Netlify لا تتيح سجلات الطلبات للدوال،
// فتسجّل هذه الـ Edge Function عيّنة من طلبات الصفحات في Blobs ليحللها
// theft-scan أسبوعياً (زاحف يسحب الموقع كاملاً = معدل مرتفع/UA غير معتاد).
//
// حِرص الأداء: تعمل على مسارات الصفحات فقط (الأصول مستثناة في config أدناه)،
// وتسجّل الطلبات البوتية كلها + عيّنة 5% من البقية، وأي فشل فيها لا يمس الزائر.
// الخصوصية (PDPL): hash SHA-256 مُملَّح للـ IP فقط — لا عنوان خام.

import { getStore } from '@netlify/blobs'
import { classifyBot } from './lib/bot-kinds.mjs'

const BOT_RE = /bot|crawl|spider|scrape|fetch|slurp|python|curl|wget|httpx|http[-_ ]?client|go-http|node-fetch|axios|scrapy|headless|phantom|selenium|playwright|puppeteer/i
const SAMPLE_RATE = 0.05

// ملح التجزئة كما في ipHashSalt (advisor/core.mjs): لا تجزئة بلا ملح، فالعنوان يبقى null حين لا سرّ متاحاً.
// الاشتقاق من المفتاح بـHKDF-SHA256 بمعاملات SALT_HKDF نفسها فيتطابق الناتج مع دوال Node
async function ipSalt() {
  const salt = Deno.env.get('IP_HASH_SALT')
  if (salt) return salt
  const key = Deno.env.get('ANTHROPIC_API_KEY')
  if (!key) return null
  const enc = new TextEncoder()
  const base = await crypto.subtle.importKey('raw', enc.encode(key), 'HKDF', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode('va-ip-salt'), info: enc.encode('ip-hash') }, base, 256)
  return Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

async function hashIp(ip, salt) {
  if (!ip || !salt) return null
  const data = new TextEncoder().encode(salt + ip)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32)
}

async function logRequest(request, context, ua, isBot) {
  const now = new Date()
  const store = getStore('crawl-logs')
  const { bot, botKind } = classifyBot(ua)
  const entry = {
    ts: now.toISOString(),
    path: new URL(request.url).pathname.slice(0, 300),
    ua: ua.slice(0, 300),
    isBot,
    bot,
    botKind,
    ipHash: await hashIp(context.ip, await ipSalt()),
    country: context.geo?.country?.code || null,
  }
  // مفتاح يومي — يسهّل على theft-scan قصر التحليل على أيام الأسبوع الأخير
  const key = `${now.toISOString().slice(0, 10)}/${now.getTime()}-${crypto.randomUUID().slice(0, 8)}`
  await store.setJSON(key, entry)
}

export default async (request, context) => {
  try {
    const ua = request.headers.get('user-agent') || ''
    const isBot = ua === '' || BOT_RE.test(ua)
    if (isBot || Math.random() < SAMPLE_RATE) {
      // لا نحجب الاستجابة لأحد — ولا لـGooglebot: الانتظار كان يضيف زمن كتابة Blob
      // إلى كل طلب زحف. waitUntil يُبقي الكتابة حيّة بعد الردّ حيث يدعمه المضيف.
      const p = logRequest(request, context, ua, isBot).catch(() => {})
      if (typeof context.waitUntil === 'function') context.waitUntil(p)
    }
  } catch { /* التسجيل لا يعطّل تقديم الصفحة بأي حال */ }
  return context.next()
}

export const config = {
  path: '/*',
  excludedPath: [
    '/_astro/*', '/img/*', '/fonts/*', '/video/*', '/vendor/*', '/pagefind/*',
    '/.netlify/*', '/*.png', '/*.ico', '/*.svg', '/*.webmanifest', '/*.txt', '/*.xml', '/*.json',
  ],
  onError: 'bypass',
}
