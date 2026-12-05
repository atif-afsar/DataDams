import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check, Loader2 } from 'lucide-react'
import Page from '../components/Page.jsx'
import { SplitText } from '../components/motion.jsx'
import { EASE } from '../lib/anim.js'
import { ENQUIRY_TYPES, CONTACT_EMAIL, INDUSTRIES, INDUSTRY_OPTIONS } from '../data/content.js'
import { SERVICES } from '../data/company.js'
import { submitLead } from '../data/submitLead.js'
import { scrollToTarget } from '../lib/lenis.js'
import usePageMeta from '../hooks/usePageMeta.js'

/* Example messages for the non-reporting services */
const SERVICE_HINTS = {
  'custom-software': 'e.g. We want a web app where customers can place bulk orders and track them. We currently manage this on WhatsApp and Excel.',
  'ai-automation': 'e.g. Our team spends hours answering the same customer questions and copying invoice data into Tally. We want to automate this.',
  'it-services': 'e.g. We need help moving our website and app to a reliable cloud setup, with backups and monthly maintenance.',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please tell us your name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid work email.'
  if (v.message.trim().length < 10) e.message = 'A sentence or two helps us prepare (10+ characters).'
  if (!v.consent) e.consent = 'Please agree so we can reply.'
  return e
}

function Field({ id, label, error, children }) {
  return (
    <div className={`fld ${error ? 'bad' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p className="err" id={`${id}-e`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{error}</motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  usePageMeta()
  const [params] = useSearchParams()
  const initialType = ENQUIRY_TYPES.includes(params.get('type')) ? params.get('type') : ''
  const initialIndustry = INDUSTRY_OPTIONS.includes(params.get('industry')) ? params.get('industry') : ''
  const [v, setV] = useState({ name: '', email: '', company: '', industry: initialIndustry, type: initialType, message: '', consent: false, website: '' })
  const chosen = INDUSTRIES.find((i) => i.name === v.industry)
  const service = SERVICES.find((s) => s.name === v.type)
  const placeholder = SERVICE_HINTS[service?.slug]
    || chosen?.placeholder
    || 'e.g. Tell us what your business does, which tools you use, and what you want to measure, build or automate.'
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const errors = useMemo(() => validate(v), [v])
  const show = (k) => (touched[k] ? errors[k] : undefined)
  const bind = (k) => ({
    id: `c-${k}`,
    value: v[k],
    onChange: (e) => setV((s) => ({ ...s, [k]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    'aria-invalid': !!show(k),
    'aria-describedby': show(k) ? `c-${k}-e` : undefined,
  })

  const submit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true, consent: true })
    const first = ['name', 'email', 'message', 'consent'].find((k) => errors[k])
    if (first) { document.getElementById(`c-${first}`)?.focus(); return }
    if (v.website) { setStatus('done'); return }
    setStatus('loading')
    try {
      const { website: _hp, ...lead } = v
      await submitLead({ kind: 'enquiry', ...lead })
      setStatus('done')
      setTimeout(() => scrollToTarget('.ct-form', { offset: -100 }), 250)
    } catch { setStatus('error') }
  }

  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Contact</motion.p>
          <SplitText as="h1" className="h1" text="Let’s talk about *your business.*" onMount delay={0.05} />
          <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
            Tell us what you want to measure, build or automate. We reply within one working day, and the first consultation is free.
          </motion.p>
        </div>
      </section>

      <section className="ct-sec">
        <div className="wrap ct-grid">
          <div>
            <h2 className="s-title" style={{ fontSize: 'clamp(26px, 3vw, 36px)' }}>
              <span className="ink">What happens</span>
              <span className="blue">next</span>
            </h2>
            <ol className="ct-next">
              <li><span className="num">01</span>We reply within one working day.</li>
              <li><span className="num">02</span>A short, free call to understand your business, your tools and your goals.</li>
              <li><span className="num">03</span>A written proposal with scope, timeline and cost. No obligation.</li>
            </ol>
            <a className="ct-mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}<ArrowUpRight /></a>
          </div>

          <motion.div className="ct-form" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: EASE }}>
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div key="ok" className="ct-ok" role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: EASE }}>
                  <motion.span className="ct-tick" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}><Check /></motion.span>
                  <h2 className="h3">Thank you, {v.name.split(' ')[0] || 'there'}.</h2>
                  <p className="small">Your message is recorded. We’ll follow up with <b>{v.email}</b> within one working day.</p>
                  <Link to={service ? `/services/${service.slug}` : '/services'} className="link">Explore our services<ArrowRight /></Link>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
                  <div className="two">
                    <Field id="c-name" label="Name *" error={show('name')}><input {...bind('name')} autoComplete="name" /></Field>
                    <Field id="c-email" label="Work email *" error={show('email')}><input {...bind('email')} type="email" autoComplete="email" /></Field>
                  </div>
                  <Field id="c-company" label="Company"><input {...bind('company')} autoComplete="organization" /></Field>

                  <fieldset className="chips">
                    <legend>What do you need?</legend>
                    {ENQUIRY_TYPES.map((t) => (
                      <label key={t} className={`chip ${v.type === t ? 'on' : ''}`}>
                        <input type="radio" name="type" value={t} checked={v.type === t} onChange={() => setV((s) => ({ ...s, type: t }))} />
                        {t}
                      </label>
                    ))}
                  </fieldset>

                  <fieldset className="chips">
                    <legend>Your industry</legend>
                    {INDUSTRY_OPTIONS.map((t) => (
                      <label key={t} className={`chip ${v.industry === t ? 'on' : ''}`}>
                        <input type="radio" name="industry" value={t} checked={v.industry === t} onChange={() => setV((s) => ({ ...s, industry: t }))} />
                        {t}
                      </label>
                    ))}
                  </fieldset>

                  <Field id="c-message" label="Tell us about your business and what you need *" error={show('message')}>
                    <textarea {...bind('message')} rows={4} placeholder={placeholder} />
                  </Field>

                  <div className="hp" aria-hidden="true">
                    <label htmlFor="c-website">Website</label>
                    <input id="c-website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => setV((s) => ({ ...s, website: e.target.value }))} />
                  </div>

                  <div className={`fld ${show('consent') ? 'bad' : ''}`}>
                    <label className="consent">
                      <input type="checkbox" id="c-consent" checked={v.consent} onChange={(e) => setV((s) => ({ ...s, consent: e.target.checked }))} onBlur={() => setTouched((t) => ({ ...t, consent: true }))} aria-invalid={!!show('consent')} aria-describedby={show('consent') ? 'c-consent-e' : undefined} />
                      <span>DataDams may use these details to reply to me, as described in the <Link to="/privacy">Privacy Policy</Link>.</span>
                    </label>
                    {show('consent') && <p className="err" id="c-consent-e">{errors.consent}</p>}
                  </div>

                  {status === 'error' && <p className="err box" role="alert">That didn’t send. Please try again, or email {CONTACT_EMAIL}.</p>}

                  <button className="btn btn-ink submit" disabled={status === 'loading'}>
                    {status === 'loading' ? <><Loader2 className="spin" />Sending</> : <>Send message<ArrowRight /></>}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </Page>
  )
}
