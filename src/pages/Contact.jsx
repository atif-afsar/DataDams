import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check, Loader2 } from 'lucide-react'
import Page from '../components/Page.jsx'
import { SplitText } from '../components/motion.jsx'
import { EASE } from '../lib/anim.js'
import { ENQUIRY_TYPES, CONTACT_EMAIL } from '../data/content.js'
import { submitLead } from '../data/submitLead.js'
import { scrollToTarget } from '../lib/lenis.js'
import usePageMeta from '../hooks/usePageMeta.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PRESET = { demo: 'Commerce Intelligence demo', audit: 'Free data audit' }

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
  usePageMeta('Contact', 'Tell us where your data is stuck. We reply within one working day.')
  const [params] = useSearchParams()
  const [v, setV] = useState({ name: '', email: '', company: '', type: PRESET[params.get('type')] || ENQUIRY_TYPES[0], message: '', consent: false, website: '' })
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
    if (v.website) { setStatus('done'); return } // honeypot
    setStatus('loading')
    try {
      const { website: _hp, ...lead } = v
      await submitLead({ kind: 'enquiry', ...lead })
      setStatus('done')
      setTimeout(() => scrollToTarget('.ct-form', { offset: -100 }), 350)
    } catch { setStatus('error') }
  }

  return (
    <Page>
      <section className="phero contact">
        <div className="wrap ct-grid">
          <div className="ct-copy">
            <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>Contact</motion.p>
            <SplitText as="h1" className="h1" text="Tell us where your data is *stuck.*" onMount delay={0.5} />
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1, ease: EASE }}>
              <p className="lede">Which tools you use, and what you wish you knew. A real person replies within one working day.</p>
              <ol className="ct-next">
                <li><span className="num">01</span>We reply and suggest a time.</li>
                <li><span className="num">02</span>A short call about your tools and goals.</li>
                <li><span className="num">03</span>A written list of gaps and quick wins.</li>
              </ol>
              <a className="ct-mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}<ArrowUpRight /></a>
            </motion.div>
          </div>

          <motion.div className="ct-form" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 1, ease: EASE }}>
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div key="ok" className="ct-ok" role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE }}>
                  <motion.span className="ct-tick" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }}><Check /></motion.span>
                  <h2 className="h3">Thank you, {v.name.split(' ')[0] || 'there'}.</h2>
                  <p>Your message is in. We’ll reply to <b>{v.email}</b> within one working day.</p>
                  <Link to="/solutions" className="link">Meanwhile, explore Commerce Intelligence<ArrowRight /></Link>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
                  <div className="two">
                    <Field id="c-name" label="Name *" error={show('name')}><input {...bind('name')} autoComplete="name" /></Field>
                    <Field id="c-email" label="Work email *" error={show('email')}><input {...bind('email')} type="email" autoComplete="email" /></Field>
                  </div>
                  <Field id="c-company" label="Company"><input {...bind('company')} autoComplete="organization" /></Field>

                  <fieldset className="chips">
                    <legend>I’m interested in</legend>
                    {ENQUIRY_TYPES.map((t) => (
                      <label key={t} className={`chip ${v.type === t ? 'on' : ''}`}>
                        <input type="radio" name="type" value={t} checked={v.type === t} onChange={() => setV((s) => ({ ...s, type: t }))} />
                        {t}
                      </label>
                    ))}
                  </fieldset>

                  <Field id="c-message" label="What’s going on? *" error={show('message')}>
                    <textarea {...bind('message')} rows={4} placeholder="e.g. We sell on Shopify and Amazon and can’t see real profit per channel." />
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
