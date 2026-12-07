// Weekly owner report of the concierge — scheduled, Monday 04:00 UTC (07:00 in Al-Ahsa).
//
// Reads the last 7 days of the advisor store: the daily aggregates (stats/<day>/web), the per-conversation
// summaries (conv/<day>/<random id>: language, topic labels, content gaps, ended with a plan) and the month's
// spend. None of them holds conversation text or personal data. The report is stored as report/<date> and mailed
// to the owner when the mail variables are set (RESEND_API_KEY, ALERT_EMAIL_TO, ALERT_EMAIL_FROM).

import { getStore } from '@netlify/blobs'
import { buildWeeklyReport, monthlyCap } from './advisor/concierge.mjs'
import { monthKey } from './advisor/core.mjs'
import { sendOwnerEmail } from './advisor/notify.mjs'

const MAX_CONVS = 3000
const CONCURRENCY = 16

const dayOf = (now, back) => new Date(now.getTime() - back * 86400e3).toISOString().slice(0, 10)

async function readAll(store, keys) {
  const out = []
  for (let i = 0; i < keys.length; i += CONCURRENCY) {
    const part = await Promise.all(keys.slice(i, i + CONCURRENCY).map((k) => store.get(k, { type: 'json' }).catch(() => null)))
    out.push(...part.filter(Boolean))
  }
  return out
}

/** Collects the week from a store and builds the report (tested on an in-memory store) */
export async function weeklyReport(store, now = new Date()) {
  const days = Array.from({ length: 7 }, (_, i) => dayOf(now, 7 - i))
  const stats = await readAll(store, days.map((d) => `stats/${d}/web`))
  const keys = []
  for (const d of days) {
    const { blobs } = await store.list({ prefix: `conv/${d}/` })
    for (const b of blobs) if (keys.length < MAX_CONVS) keys.push(b.key)
  }
  const convs = await readAll(store, keys)
  const spend = (await store.get(`spend/${monthKey(now)}`, { type: 'json' }).catch(() => null)) || {}
  return buildWeeklyReport({ from: days[0], to: days[6], stats, convs, spend, cap: monthlyCap() })
}

export default async () => {
  const store = getStore({ name: 'advisor', consistency: 'strong' })
  const now = new Date()
  const report = await weeklyReport(store, now)
  await store.setJSON(`report/${now.toISOString().slice(0, 10)}`, report)
  const mail = await sendOwnerEmail(`زوروا الأحساء: تقرير بلبل الأسبوعي (${report.data.from} إلى ${report.data.to})`, report.text)
  console.log('advisor-report', JSON.stringify({ conversations: report.data.conversations, mail }))
  return new Response('ok')
}

export const config = { schedule: '0 4 * * 1' }
