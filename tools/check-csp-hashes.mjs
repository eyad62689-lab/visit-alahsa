// C86 — السياسة الصارمة (بصمات بلا 'unsafe-inline') تغطي كل سكربت مضمَّن في dist.
//
// gen-csp-hashes.mjs (postbuild) يكتبها في dist/_headers؛ هذا الفحص يقابلها بالصفحات المبنية نفسها بعده،
// فلا يمرّ بناء فيه سكربت مضمَّن ستحجبه السياسة حين تصير نافذة. دالة نقية يُختبر كسرها في الذاكرة
// (tools/test-csp-hashes.mjs).
//
// يحرس:
//   (أ) الرأس الصارم حاضر في /* بلا 'unsafe-inline' في script-src، ومعه report-uri.
//   (ب) بصمة كل سكربت مضمَّن منفَّذ في كل صفحة في script-src الصارم.
//   (ج) لا معالج حدث مضمَّن ولا رابط javascript: (لا يُبصمان).
//   (د) الصارمة لا تخالف النافذة إلا في script-src وreport-uri — فلا تنجرف بقية التوجيهات بين الرأسين.
//   (هـ) طول الرأس دون الحدّ (بصمة لكل صفحة = سكربت يتغيّر نصّه مع الصفحة).

import { parseHeadersFile } from './check-headers.mjs'
import { parsePolicy } from './csp-hashes.mjs'

export const STRICT_HEADER = 'Content-Security-Policy-Report-Only'
export const ENFORCED_HEADER = 'Content-Security-Policy'
export const MAX_LENGTH = 6000

/**
 * @param {{ headers: string, collected: { hashes: string[], firstSeen: Map<string,string>, inlineHandlers: string[], stats: object } }} input
 */
export function checkCspHashes({ headers, collected }) {
  const problems = []
  const { rules } = parseHeadersFile(headers)
  const block = rules.get('/*') ?? []
  const get = (name) => block.find(([n]) => n.toLowerCase() === name.toLowerCase())?.[1] ?? null
  const strict = get(STRICT_HEADER)
  const enforced = get(ENFORCED_HEADER)
  if (strict === null) return { problems: [`_headers: /* بلا ${STRICT_HEADER} (يكتبه tools/gen-csp-hashes.mjs بعد البناء)`], stats: collected.stats }

  const sd = parsePolicy(strict)
  const scriptSrc = sd.find(([n]) => n === 'script-src')?.[1] ?? []
  if (!scriptSrc.length) problems.push('السياسة الصارمة بلا script-src')
  if (scriptSrc.includes("'unsafe-inline'")) problems.push("السياسة الصارمة تحمل 'unsafe-inline' في script-src")
  if (!sd.some(([n, v]) => n === 'report-uri' && v.length === 1)) problems.push('السياسة الصارمة بلا report-uri')

  const allowed = new Set(scriptSrc)
  const missing = collected.hashes.filter((h) => !allowed.has(h))
  for (const h of missing.slice(0, 5)) problems.push(`سكربت مضمَّن بلا بصمة في السياسة الصارمة: ${h.slice(0, 22)}… (أول ظهوره ${collected.firstSeen.get(h)})`)
  if (missing.length > 5) problems.push(`و${missing.length - 5} بصمة أخرى ناقصة`)

  for (const rel of collected.inlineHandlers.slice(0, 3)) problems.push(`${rel}: معالج حدث مضمَّن أو رابط javascript: — لا يُبصم`)

  if (enforced !== null) {
    const norm = (dirs) => dirs.filter(([n]) => n !== 'script-src' && n !== 'report-uri').map(([n, v]) => [n, ...v].join(' ')).join('; ')
    if (norm(sd) !== norm(parsePolicy(enforced))) problems.push('السياسة الصارمة تخالف النافذة في غير script-src — يجب أن تُشتق منها')
  }
  if (strict.length > MAX_LENGTH) problems.push(`السياسة الصارمة ${strict.length} محرفاً فوق الحدّ ${MAX_LENGTH}`)

  return { problems, stats: { ...collected.stats, policyLength: strict.length, hashesInPolicy: scriptSrc.filter((v) => v.startsWith("'sha256-")).length } }
}
