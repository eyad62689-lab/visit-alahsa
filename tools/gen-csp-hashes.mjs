// postbuild: يبصم كل سكربت مضمَّن في dist ويكتب السياسة الصارمة في dist/_headers (تدقيق 2026-11-28، M8).
//
// المرحلة الأولى (هذه): السياسة الصارمة رأس Content-Security-Policy-Report-Only بجانب النافذة — المتصفح لا
// يحجب بها شيئاً بل يبلّغ /api/csp-report (netlify/functions/csp-report.mjs) بكل ما كانت ستحجبه. حين تمضي
// أيام على الإنتاج بلا بلاغ تُرفع 'unsafe-inline' من النافذة وتصير هذه هي النافذة (المرحلة الثانية).
//
// المصدر public/_headers لا يتغيّر: البصمات تتبع نصوص dist، فتُحسب بعد كل بناء ولا تُكتب يدوياً أبداً.
// يُخفق البناء إن وُجد معالج حدث مضمَّن أو رابط javascript: (لا يُبصمان)، أو طال الرأس فوق الحدّ.

import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createHashCollector, headerInBlock, setHeaderInBlock, strictPolicy } from './csp-hashes.mjs'

export const REPORT_URI = '/api/csp-report'
export const REPORT_ONLY = 'Content-Security-Policy-Report-Only'
// حدّ طول الرأس: الخوادم الوسيطة والمتصفحات تقبل رؤوساً أطول، لكن تجاوزه يعني أن سكربتاً يتغيّر نصّه مع
// الصفحة عاد (بصمة لكل صفحة) — الإصلاح نقل بياناته إلى سمة data-* لا رفع الحدّ.
export const MAX_POLICY_LENGTH = 6000

// المجلد ثابت لا وسيط: أداة البناء لا تقرأ مساراً حراً من سطر الأوامر
const DIST = path.resolve('dist')

async function listHtml(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...(await listHtml(p)))
    else if (e.name.endsWith('.html')) out.push(p)
  }
  return out
}

const collector = createHashCollector()
for (const f of await listHtml(DIST)) collector.add(path.relative(DIST, f).split(path.sep).join('/'), await readFile(f, 'utf8'))
const { hashes, inlineHandlers, stats } = collector.result()

const headersPath = path.join(DIST, '_headers')
const headers = await readFile(headersPath, 'utf8')
const enforced = headerInBlock(headers, '/*', 'Content-Security-Policy')
if (!enforced) { console.error('gen-csp-hashes: لا Content-Security-Policy في كتلة /* من dist/_headers'); process.exit(1) }

if (inlineHandlers.length) {
  console.error(`gen-csp-hashes: معالج حدث مضمَّن أو رابط javascript: في ${inlineHandlers.length} صفحة (أولها ${inlineHandlers[0]}) — لا يُبصم؛ انقله إلى سكربت`)
  process.exit(1)
}

const policy = strictPolicy(enforced, hashes, REPORT_URI)
if (policy.length > MAX_POLICY_LENGTH) {
  console.error(`gen-csp-hashes: السياسة ${policy.length} محرفاً (الحدّ ${MAX_POLICY_LENGTH}) لـ${stats.distinct} نصاً مختلفاً — سكربت يتغيّر نصّه مع الصفحة؟`)
  process.exit(1)
}

await writeFile(headersPath, setHeaderInBlock(headers, '/*', REPORT_ONLY, policy))
console.log(`gen-csp-hashes: ${stats.distinct} بصمة لـ${stats.scripts} سكربتاً مضمَّناً في ${stats.pages} صفحة؛ ${REPORT_ONLY} ${policy.length} محرفاً`)
