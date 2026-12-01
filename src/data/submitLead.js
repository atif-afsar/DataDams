// Lead submission helper.
// Posts the contact form to our own lead API (server/index.js), which emails
// it to the business inbox and keeps a backup copy on the server.
// In development, Vite proxies /api to the local lead API (see vite.config.js).
// Override with VITE_LEAD_ENDPOINT if the API ever lives elsewhere.

const ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT || '/api/lead'

export async function submitLead(payload) {
  const body = { ...payload, page: window.location.pathname, submittedAt: new Date().toISOString() }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Lead submission failed: ${res.status}`)
    return { ok: true }
  } finally {
    clearTimeout(timer)
  }
}
