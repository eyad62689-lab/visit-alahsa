// خادم محلي يحاكي Netlify للمستشار: يخدم dist/ ساكناً ويوجّه /api/advisor إلى الدالة
// netlify/functions/advisor/advisor.mjs مباشرة (بعدّاد في الذاكرة بدل Blobs) — أصل واحد فلا CORS ولا إعادة بناء.
//
// التشغيل:  ANTHROPIC_API_KEY=… node tools/advisor-dev-server.mjs      (المنفذ ADVISOR_PORT، الافتراضي 8788)
// يلزم dist/ وkb.generated.json (ينتجهما npm run build).
//
// --mock (أو ADVISOR_MOCK=1): بلا مفتاح ولا شبكة — يبثّ جواباً ثابتاً بالبروتوكول نفسه (delta/cards/done)
// لاختبار الواجهة وبطاقاتها وقصّ سطر الروابط؛ ويعيد 503/cap إن بدأ السؤال بـ"cap" و429/rate إن بدأ بـ"rate"
// و503/off إن بدأ بـ"off" — فتُرى مسارات الصمت اللطيف كلها.

import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { readFileSync, existsSync, createReadStream, readdirSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.ADVISOR_STORE ??= 'memory';
const PORT = Number(process.env.ADVISOR_PORT) || 8788;
const MOCK = process.env.ADVISOR_MOCK === '1' || process.argv.includes('--mock');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const FN_PATH = '/api/advisor'; // مسار config.path في advisor.mjs

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.geojson': 'application/geo+json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp4': 'video/mp4', '.webm': 'video/webm', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.pbf': 'application/octet-stream', '.wasm': 'application/wasm' };

let handler;
if (MOCK) {
  const { validateRequest, extractLinks, resolveCards } = await import('../netlify/functions/advisor/core.mjs');
  const { normalizePlan, knownFromClientPlan, computeLegs, nameStops, enrichPlan } = await import('../netlify/functions/advisor/concierge.mjs');
  // Concierge protocol in mock mode: a question containing "plan" / «رحلة» also emits status, plan and sources
  // events (a fixed two-day plan from real card entries, with made-up legs), and { op: 'plan' } re-validates the
  // board as the function does. Legs here are placeholders, not distances.
  const fakeLegs = async (wps) => wps.slice(1).map((_, i) => ({ m: 9000 + i * 4200, s: 780 + i * 300 }));
  const MOCK_PLAN = { title: 'Mock plan', prefs: 'family, heritage', days: [
    { label: '', stops: [
      { ref: 'qasr-ibrahim', start: '09:00', minutes: 75 },
      { ref: 'break', name: 'Lunch', start: '12:30', minutes: 60 },
      { ref: 'jabal-al-qarah', start: '16:00', minutes: 120, note: 'Caves stay cool' },
    ] },
    { label: '', stops: [
      { ref: 'jawatha-mosque', start: '09:30', minutes: 45 },
      { ref: 'al-uqair', start: '11:30', minutes: 120 },
    ] },
  ] };
  const boardFrom = async (raw, prev, lang, strict) => {
    const n = normalizePlan(raw, kb, knownFromClientPlan(raw), { strict });
    if (!n.ok) return null;
    nameStops(n.plan, kb, lang);
    await computeLegs(n.plan, prev, kb, fakeLegs);
    return enrichPlan(n.plan, kb, lang);
  };
  const kb = JSON.parse(readFileSync(join(ROOT, 'netlify', 'functions', 'advisor', 'kb.generated.json'), 'utf8'));
  const CANNED = {
    ar: 'جبل القارة يُفتح يومياً من 8:00 ص إلى 12 منتصف الليل، والتذكرة 57 ريالاً للبالغين عبر «أرض الحضارات».\n\nكهوفه تبقى قريبة من 20°م حتى في ذروة الصيف، فهو خيار مناسب لنهار حارّ.\n\n[[links: jabal-al-qarah, page/plan]]',
    en: 'Jabal Al-Qarah is open daily 8:00 am to midnight; adult tickets are SAR 57 via the Land of Civilisations.\n\nIts caves stay close to 20°C even at the height of summer, so it suits a hot day well.\n\n[[links: jabal-al-qarah, page/plan]]',
  };
  const sse = (e, d) => `event: ${e}\ndata: ${JSON.stringify(d)}\n\n`;
  const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  handler = async (req) => {
    const body = await req.json().catch(() => null);
    if (body?.op === 'plan') {
      const plan = await boardFrom(body.plan, body.plan, body.lang === 'ar' ? 'ar' : 'en', false);
      return plan ? json(200, { plan, mode: 'full' }) : json(400, { error: 'plan' });
    }
    const v = validateRequest(body);
    if (!v.ok) return json(v.status, { error: v.error });
    const q = v.messages[v.messages.length - 1].content;
    if (/^cap/i.test(q)) return json(503, { reason: 'cap' });
    if (/^off/i.test(q)) return json(503, { reason: 'off' });
    if (/^rate/i.test(q)) return json(429, { reason: 'rate' });
    const planning = /plan|رحلة/i.test(q);
    const text = (CANNED[v.lang] ?? CANNED.en).replace('\n\n[[links', planning ? '\n\n[[ext]] Mock off-site paragraph: check hours with the venue before you go.\n\n[[links' : '\n\n[[links');
    const enc = new TextEncoder();
    const stream = new ReadableStream({
      async start(c) {
        if (planning) {
          c.enqueue(enc.encode(sse('status', { k: 'update_plan' }))); await new Promise((r) => setTimeout(r, 400));
          c.enqueue(enc.encode(sse('plan', { plan: await boardFrom(MOCK_PLAN, null, v.lang, true) })));
          c.enqueue(enc.encode(sse('sources', { items: [{ kind: 'web', title: 'Example source', host: 'example.org', url: 'https://example.org/' }] })));
        }
        for (const piece of text.match(/.{1,12}/gsu)) { c.enqueue(enc.encode(sse('delta', { t: piece }))); await new Promise((r) => setTimeout(r, 25)); }
        c.enqueue(enc.encode(sse('cards', { cards: resolveCards(extractLinks(text).ids, kb, v.lang) })));
        c.enqueue(enc.encode(sse('done', { stop: 'end_turn', model: 'mock' })));
        c.close();
      },
    });
    return new Response(stream, { headers: { 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store' } });
  };
} else {
  ({ default: handler } = await import('../netlify/functions/advisor/advisor.mjs'));
}

/** جدول ملفات dist (مسار URL مفكوك ← مسار مطلق على القرص) يُبنى مرة عند الإقلاع: الطلب يُستعمل مفتاحَ
 *  بحث فقط، والمسار الذي يُفتح يأتي من الجدول لا من الطلب — فلا تركيب مسار من مدخل ولا حاجة لفحص «..». */
function indexDist(dir, prefix, into) {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, ent.name);
    if (ent.isDirectory()) indexDist(abs, prefix + ent.name + '/', into);
    else if (ent.isFile()) {
      into.set(prefix + ent.name, abs);
      if (ent.name === 'index.html') into.set(prefix, abs);
    }
  }
  return into;
}
const FILES = existsSync(DIST) ? indexDist(DIST, '/', new Map()) : new Map();

function serveStatic(req, res) {
  let key;
  try { key = decodeURIComponent(new URL(req.url, `http://localhost:${PORT}`).pathname); } catch { res.writeHead(400); return res.end(); }
  const file = FILES.get(key);
  if (!file) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('404'); }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
  createReadStream(file).pipe(res);
}

createServer(async (req, res) => {
  if (!req.url.startsWith(FN_PATH)) return serveStatic(req, res);
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const request = new Request(`http://localhost:${PORT}${FN_PATH}`, {
    method: req.method,
    headers: req.headers,
    body: ['GET', 'HEAD', 'OPTIONS'].includes(req.method) ? undefined : Buffer.concat(chunks),
  });
  const response = await handler(request, { ip: req.socket.remoteAddress });
  res.writeHead(response.status, Object.fromEntries(response.headers));
  if (response.body) Readable.fromWeb(response.body).pipe(res); else res.end();
}).listen(PORT, 'localhost', () => console.log(`advisor dev → http://localhost:${PORT}/ (dist + ${FN_PATH}; ${MOCK ? 'MOCK' : 'model ' + (process.env.ADVISOR_MODEL || 'default')})`));
