// بصمات CSP للسكربتات المضمَّنة — بديل 'unsafe-inline' في script-src (تدقيق الكود 2026-11-28، M8).
//
// لماذا بصمات لا nonce: الموقع ساكن، وClientRouter يجلب HTML الصفحة التالية ويشغّل سكربتاتها في المستند
// المفتوح نفسه تحت سياسته هو. nonce يتغيّر مع كل استجابة فيُحجب كل سكربت مضمَّن بعد أول تنقّل. البصمة
// ثابتة بثبات النص، فتكفي قائمة واحدة لكل الموقع تحملها كل صفحة — بشرط أن يبقى عدد النصوص المختلفة صغيراً:
// سكربت define:vars يتغيّر نصّه مع كل صفحة فيضيف بصمة لكل صفحة (لذلك نُقلت بيانات الهيرو إلى data-hero).
//
// ما تحكمه script-src من المضمَّن: كل <script> بلا src نوعه JS أو module أو فارغ. كتل JSON وJSON-LD لا
// تُنفَّذ فلا تُحسب. لا معالجات أحداث مضمَّنة ولا روابط javascript: في الموقع (يحرسه C86).
//
// دوال نقية يختبر كسرها tools/test-csp-hashes.mjs؛ يستعملها gen-csp-hashes.mjs (يكتب dist/_headers)
// وC86 في check-consistency.

import { createHash } from 'node:crypto'

const EXEC_TYPE_RE = /^(text\/javascript|application\/javascript|module)$/i

/** السكربتات المضمَّنة في HTML بسماتها ونصوصها — مسحاً بالمواضع (تعبير وسوم يُسقط CodeQL js/bad-tag-filter).
 *  تصغير ASCII وحده: toLowerCase يحوّل «İ» التركية إلى محرفين فتنزاح المواضع بعدها. */
export function inlineScripts(html) {
  const out = []
  const lower = html.replace(/[A-Z]+/g, (s) => s.toLowerCase())
  let i = 0
  for (;;) {
    const open = lower.indexOf('<script', i)
    if (open === -1) break
    const gt = lower.indexOf('>', open)
    if (gt === -1) break
    const next = lower.charAt(open + 7)
    if (next !== '>' && next !== ' ' && next !== '\t' && next !== '\n' && next !== '\r') { i = gt + 1; continue }
    const close = lower.indexOf('</script', gt)
    if (close === -1) break
    out.push({ attrs: html.slice(open + 7, gt), text: html.slice(gt + 1, close) })
    i = close + 8
  }
  return out
}

/** هل يحكم script-src هذا السكربت المضمَّن (يُنفَّذ ولا src له)؟ */
export function isExecutableInline(attrs) {
  if (/\ssrc\s*=/i.test(attrs)) return false
  const type = /\stype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)
  return !type || EXEC_TYPE_RE.test(type[1])
}

export const scriptHash = (text) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`

/** مُجمِّع تراكمي: صفحة صفحة، ولا يحتفظ إلا بالبصمات (حمل HTML الصفحات كلها أسقط بناء نتلايفي، طلب 377) */
export function createHashCollector() {
  const hashes = new Map() // البصمة ← أول صفحة ظهرت فيها
  const inlineHandlers = []
  let pages = 0, scripts = 0
  return {
    add(rel, html) {
      pages++
      for (const { attrs, text } of inlineScripts(html)) {
        if (!isExecutableInline(attrs)) continue
        scripts++
        const h = scriptHash(text)
        if (!hashes.has(h)) hashes.set(h, rel)
      }
      // معالجات الأحداث وروابط javascript: لا تُبصَم (unsafe-hashes) — يكفي أن تُرصد فتُرفض
      if (/<[a-z][^>]*\son[a-z]+\s*=/i.test(html) || /\shref\s*=\s*["']?\s*javascript:/i.test(html)) inlineHandlers.push(rel)
    },
    result() {
      return { hashes: [...hashes.keys()].sort((a, b) => a.localeCompare(b)), firstSeen: hashes, inlineHandlers, stats: { pages, scripts, distinct: hashes.size } }
    },
  }
}

/** تقسيم سياسة CSP إلى توجيهات بترتيبها: [[الاسم، [القيم]]] */
export function parsePolicy(policy) {
  return policy.split(';').map((d) => d.trim()).filter(Boolean).map((d) => {
    const [name, ...values] = d.split(/\s+/)
    return [name.toLowerCase(), values]
  })
}

export const serializePolicy = (directives) => directives.map(([n, v]) => [n, ...v].join(' ')).join('; ')

/** السياسة الصارمة من السياسة النافذة: script-src بلا 'unsafe-inline' ومعه البصمات و'report-sample'،
 *  وبقية التوجيهات كما هي؛ وreport-uri إن مُرِّر. */
export function strictPolicy(policy, hashes, reportUri) {
  const dirs = parsePolicy(policy)
  const at = dirs.findIndex(([n]) => n === 'script-src')
  if (at === -1) throw new Error('السياسة بلا script-src')
  const kept = dirs[at][1].filter((v) => v !== "'unsafe-inline'" && !/^'sha(256|384|512)-/.test(v) && v !== "'report-sample'")
  dirs[at] = ['script-src', [...kept, "'report-sample'", ...hashes]]
  const out = dirs.filter(([n]) => n !== 'report-uri')
  if (reportUri) out.push(['report-uri', [reportUri]])
  return serializePolicy(out)
}

/** قيمة رأس في كتلة مسار من ملف _headers بصيغة Netlify (المسار في سطر، والرؤوس بإزاحة تحته) */
export function headerInBlock(headersFile, pathPattern, name) {
  const lines = headersFile.split(/\r?\n/)
  let inBlock = false
  for (const line of lines) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue
    if (!/^\s/.test(line)) { inBlock = line.trim() === pathPattern; continue }
    if (!inBlock) continue
    const m = /^\s+([^:]+):\s*(.*)$/.exec(line)
    if (m && m[1].trim().toLowerCase() === name.toLowerCase()) return m[2]
  }
  return null
}

/** يضع رأساً (أو يستبدله) في كتلة المسار، بعد آخر رأس فيها */
export function setHeaderInBlock(headersFile, pathPattern, name, value) {
  const eol = headersFile.includes('\r\n') ? '\r\n' : '\n'
  const lines = headersFile.split(/\r?\n/)
  let start = -1, last = -1
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (!line.trim() || line.trimStart().startsWith('#')) continue
    if (!/^\s/.test(line)) { if (start !== -1) break; if (line.trim() === pathPattern) start = i; continue }
    if (start === -1) continue
    const m = /^\s+([^:]+):/.exec(line)
    if (m && m[1].trim().toLowerCase() === name.toLowerCase()) { lines[i] = `  ${name}: ${value}`; return lines.join(eol) }
    last = i
  }
  if (start === -1) throw new Error(`لا كتلة للمسار ${pathPattern} في _headers`)
  lines.splice((last === -1 ? start : last) + 1, 0, `  ${name}: ${value}`)
  return lines.join(eol)
}
