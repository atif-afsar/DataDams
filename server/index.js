// DataDams lead API
// ─────────────────────────────────────────────────────────────
// POST /api/lead  → validates the contact form, saves a backup copy
// to leads.jsonl, and emails the lead to LEAD_TO (datadams032@gmail.com).
// GET  /api/health → { ok: true }
//
// Runs behind nginx (which serves the static site). Config via .env:
//   PORT, LEAD_TO, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ALLOWED_ORIGIN
// Without SMTP_USER/SMTP_PASS it runs in "dry run" mode: leads are saved
// and printed, not emailed (useful locally).
// ─────────────────────────────────────────────────────────────
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import nodemailer from 'nodemailer'

const DIR = path.dirname(fileURLToPath(import.meta.url))

// Minimal .env loader (no extra dependency)
const envFile = path.join(DIR, '.env')
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}

const PORT = Number(process.env.PORT || 8787)
const LEAD_TO = process.env.LEAD_TO || 'datadams032@gmail.com'
const SMTP_USER = process.env.SMTP_USER || ''
const SMTP_PASS = (process.env.SMTP_PASS || '').replace(/\s+/g, '')
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || ''
const LEADS_FILE = process.env.LEADS_FILE || path.join(DIR, 'leads.jsonl')
const DRY_RUN = !SMTP_USER || !SMTP_PASS

const transport = DRY_RUN
  ? nodemailer.createTransport({ jsonTransport: true })
  : nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })

// ── Simple per-IP rate limit: 5 leads / 10 minutes ──
const hits = new Map()
function limited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 5000) hits.clear()
  return list.length > 5
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// eslint-disable-next-line no-control-regex -- strip control characters from user input
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B-\u001F]/g, '').trim().slice(0, max)
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

function validate(body) {
  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 160),
    type: clean(body.type, 80),
    industry: clean(body.industry, 60),
    message: clean(body.message, 4000),
    page: clean(body.page, 200),
  }
  if (!lead.name) return { error: 'Name is required.' }
  if (!EMAIL_RE.test(lead.email)) return { error: 'A valid email is required.' }
  if (lead.message.length < 10) return { error: 'Please add a short message.' }
  if (body.consent !== true) return { error: 'Consent is required.' }
  return { lead }
}

function send(res, status, data) {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  if (ALLOWED_ORIGIN) headers['Access-Control-Allow-Origin'] = ALLOWED_ORIGIN
  res.writeHead(status, headers)
  res.end(JSON.stringify(data))
}

async function handleLead(req, res) {
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString().split(',')[0].trim()
  if (limited(ip)) return send(res, 429, { ok: false, error: 'Too many requests. Please try again later.' })

  let raw = ''
  for await (const chunk of req) {
    raw += chunk
    if (raw.length > 20000) return send(res, 413, { ok: false, error: 'Too large.' })
  }
  let body
  try { body = JSON.parse(raw) } catch { return send(res, 400, { ok: false, error: 'Bad request.' }) }

  // Honeypot: bots fill the hidden "website" field. Pretend success.
  if (body.website) return send(res, 200, { ok: true })

  const { lead, error } = validate(body)
  if (error) return send(res, 422, { ok: false, error })

  const record = { ...lead, ip, receivedAt: new Date().toISOString() }

  // 1) Always keep a copy, even if email fails
  try { fs.appendFileSync(LEADS_FILE, JSON.stringify(record) + '\n') } catch (e) { console.error('[lead] save failed', e.message) }

  // 2) Email it to the business inbox
  const rows = [
    ['Name', lead.name], ['Email', lead.email], ['Company', lead.company || '—'],
    ['Industry', lead.industry || '—'],
    ['Looking for', lead.type || '—'], ['Page', lead.page || '/'], ['Received', record.receivedAt],
  ]
  try {
    const info = await transport.sendMail({
      from: `"DataDams Website" <${SMTP_USER || LEAD_TO}>`,
      to: LEAD_TO,
      replyTo: `"${lead.name.replace(/"/g, '')}" <${lead.email}>`,
      subject: `New lead: ${lead.name}${lead.company ? ` (${lead.company})` : ''} · ${lead.industry ? `${lead.industry} · ` : ''}${lead.type || 'Enquiry'}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${lead.message}\n\nReply to this email to answer ${lead.name} directly.`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#0d121f">
        <h2 style="margin:0 0 12px;color:#2558ff">New website lead</h2>
        <table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#626c84">${k}</td><td><b>${esc(v)}</b></td></tr>`).join('')}</table>
        <p style="margin:16px 0 6px;color:#626c84">Message</p>
        <div style="white-space:pre-wrap;padding:12px;background:#f4f6fc;border-radius:8px">${esc(lead.message)}</div>
        <p style="color:#626c84;font-size:12px">Reply to this email to answer ${esc(lead.name)} directly.</p></div>`,
    })
    if (DRY_RUN) console.log('[lead] DRY RUN (no SMTP set), email not sent:\n', info.message.toString().slice(0, 400))
    else console.log(`[lead] emailed ${lead.email} → ${LEAD_TO}`)
  } catch (e) {
    // Lead is saved on disk; tell the visitor it worked so they are not lost.
    console.error('[lead] email failed (saved to file):', e.message)
  }
  return send(res, 200, { ok: true })
}

const server = http.createServer((req, res) => {
  const url = (req.url || '').split('?')[0]
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    })
    return res.end()
  }
  if (url === '/api/health') return send(res, 200, { ok: true, dryRun: DRY_RUN })
  if (url === '/api/lead' && req.method === 'POST') {
    return handleLead(req, res).catch((e) => { console.error(e); send(res, 500, { ok: false, error: 'Server error.' }) })
  }
  send(res, 404, { ok: false, error: 'Not found.' })
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[DataDams lead API] http://127.0.0.1:${PORT} → ${LEAD_TO}${DRY_RUN ? '  (DRY RUN: set SMTP_USER/SMTP_PASS to send email)' : ''}`)
})
