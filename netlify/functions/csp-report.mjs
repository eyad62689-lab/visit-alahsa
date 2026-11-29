// استقبال بلاغات CSP من المتصفحات — سياسة Content-Security-Policy-Report-Only الصارمة (tools/gen-csp-hashes.mjs).
//
// كل بلاغ سطر واحد في سجل الدالة («csp-violation» + JSON مختصر) يُقرأ من لوحة Netlify؛ لا تخزين في Blobs
// ولا عنوان IP ولا رابط كامل: مسار الصفحة، والتوجيه، والمصدر المحجوب (أصله فقط أو inline)، وبداية النص
// إن أرسله المتصفح (report-sample). الغرض قياس ما كانت السياسة الصارمة ستحجبه قبل أن تصير نافذة.
//
// الصيغتان: application/csp-report ({"csp-report": {...}}) من report-uri، وapplication/reports+json
// (مصفوفة {type, body}) من Reporting API.

const MAX_BODY = 16_384
const clip = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '')

/** الأصل وحده من رابط، أو الكلمة كما هي (inline، eval، data…) */
export function sourceOf(uri) {
  const s = clip(uri, 300)
  try { const u = new URL(s); return u.protocol.startsWith('http') ? u.origin : u.protocol.replace(':', '') } catch { return s }
}

const pathOf = (uri) => { try { return decodeURIComponent(new URL(clip(uri, 600)).pathname).slice(0, 200) } catch { return '' } }

/** بلاغ واحد بصيغتَيه إلى سجل مختصر ثابت الحقول */
export function normalize(r) {
  if (!r || typeof r !== 'object') return null
  const directive = clip(r['effective-directive'] ?? r.effectiveDirective ?? r['violated-directive'] ?? r.violatedDirective, 40)
  if (!directive) return null
  return {
    page: pathOf(r['document-uri'] ?? r.documentURL),
    directive,
    blocked: sourceOf(r['blocked-uri'] ?? r.blockedURL),
    sample: clip(r['script-sample'] ?? r.sample, 60),
    disposition: clip(r.disposition, 12),
  }
}

/** علامة ClientRouter في astro: وحدة فارغة src="data:application/javascript," يُلحقها بعد كل تنقّل إلى صفحة
 *  فيها وحدات مضمَّنة. السياسة النافذة تحجبها أيضاً (لا data: في script-src) ولا يتعطّل بها شيء، فلا تُسجَّل
 *  وإلا ملأت السجل بسطر لكل تنقّل. */
export const isRouterSentinel = (r) => r.directive === 'script-src-elem' && r.blocked === 'data' && !r.sample

export function parseReports(body) {
  if (Array.isArray(body)) return body.filter((x) => x?.type === 'csp-violation').map((x) => normalize(x.body)).filter(Boolean)
  if (body && typeof body === 'object' && body['csp-report']) return [normalize(body['csp-report'])].filter(Boolean)
  return []
}

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 })
  const text = await req.text()
  if (text.length > MAX_BODY) return new Response(null, { status: 413 })
  let body
  try { body = JSON.parse(text) } catch { return new Response(null, { status: 400 }) }
  for (const r of parseReports(body).filter((x) => !isRouterSentinel(x)).slice(0, 20)) console.log('csp-violation', JSON.stringify(r))
  return new Response(null, { status: 204 })
}

// حدّ معدّل المنصة: صفحة واحدة فيها عشرات السكربتات المحجوبة ترسل عشرات البلاغات دفعة، فالحدّ سخي لكل
// عنوان ويمنع الإغراق
export const config = {
  path: '/api/csp-report',
  rateLimit: { windowLimit: 120, windowSize: 60, aggregateBy: ['ip', 'domain'] },
}
