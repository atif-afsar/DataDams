// Lead submission helper.
// The handoff requires leads to reach a secure backend/CRM, not a mailto link.
// Set VITE_LEAD_ENDPOINT in a .env file to a real endpoint (e.g. your API, Formspree,
// HubSpot form endpoint). Until then, submissions are simulated so the UI states
// (loading / success / error) can be reviewed.

const ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT

export async function submitLead(payload) {
  const body = { ...payload, page: window.location.pathname, submittedAt: new Date().toISOString() }

  if (!ENDPOINT) {
    await new Promise((r) => setTimeout(r, 900))
    if (import.meta.env.DEV) console.info('[DataDams] Lead (simulated, set VITE_LEAD_ENDPOINT):', body)
    return { ok: true, simulated: true }
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`Lead submission failed: ${res.status}`)
  return { ok: true }
}
