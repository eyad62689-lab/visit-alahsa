// Owner e-mail through Resend, with the same environment variables as the weekly content scan
// (RESEND_API_KEY, ALERT_EMAIL_TO, ALERT_EMAIL_FROM). A missing key is a quiet skip: the caller logs the note.

const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

/** Sends a plain-text body as a right-to-left HTML mail. Returns a short status note (never throws). */
export async function sendOwnerEmail(subject, text, env = process.env) {
  const apiKey = env.RESEND_API_KEY
  const to = env.ALERT_EMAIL_TO
  if (!apiKey || !to) return 'skipped: RESEND_API_KEY or ALERT_EMAIL_TO is not set'
  const from = env.ALERT_EMAIL_FROM || 'onboarding@resend.dev'
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject, html: `<div dir="rtl" style="white-space:pre-wrap;font-family:sans-serif">${escapeHtml(text)}</div>` }),
    })
    return res.ok ? 'sent' : `failed: ${res.status}`
  } catch {
    return 'failed: network'
  }
}
