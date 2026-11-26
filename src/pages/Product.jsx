import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import Page from '../components/Page.jsx'
import { SplitText, Reveal, Stagger, Line } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { Closing } from '../components/Blocks.jsx'
import { JOURNEY, INTEGRATIONS, SECURITY, ROADMAP } from '../data/content.js'
import { submitLead } from '../data/submitLead.js'
import usePageMeta from '../hooks/usePageMeta.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function Waitlist() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) { setErr('Please enter a valid work email.'); return }
    setErr(''); setState('loading')
    try { await submitLead({ kind: 'waitlist', email: email.trim() }); setState('done') }
    catch { setState('idle'); setErr('Something went wrong. Please try again.') }
  }
  if (state === 'done') {
    return (
      <motion.p className="wl-done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="status">
        <Check />You’re on the list. We’ll be in touch when early access opens.
      </motion.p>
    )
  }
  return (
    <form className="wl" onSubmit={submit} noValidate>
      <label htmlFor="wl" className="sr-only">Work email</label>
      <input id="wl" type="email" autoComplete="email" placeholder="Your work email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} aria-describedby={err ? 'wl-e' : undefined} />
      <button className="btn btn-ink" disabled={state === 'loading'}>
        {state === 'loading' ? <><Loader2 className="spin" />Joining</> : <>Join the waitlist<ArrowRight /></>}
      </button>
      {err && <p className="err" id="wl-e" role="alert">{err}</p>}
    </form>
  )
}

/* Pinned section whose cards scroll sideways as you scroll down */
function Journey() {
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  useLayoutEffect(() => {
    const calc = () => setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 48))
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section ref={ref} className="hz" style={{ '--dist': `${dist}px` }}>
      <div className="hz-pin">
        <div className="wrap hz-head">
          <SplitText className="h2" text="Sign up to *answers* in seven steps." />
          <div className="hz-bar"><motion.i style={{ scaleX: bar }} /></div>
        </div>
        <motion.ol ref={track} className="hz-track" style={{ x }}>
          {JOURNEY.map((j, i) => (
            <li key={j.title} className="hz-card">
              <span className="num hz-no">0{i + 1}</span>
              <h3 className="h3">{j.title}</h3>
              <p>{j.text}</p>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}

export default function Product() {
  usePageMeta('Product', 'DataDams Intelligence: a self-serve commerce data and AI analytics platform, now in development. Join the waitlist.')
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>DataDams Intelligence · in development</motion.p>
          <SplitText as="h1" className="h1" text="Commerce Intelligence, / *self-serve.*" onMount delay={0.5} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1, ease: EASE }}>
              Connect your accounts yourself. Get governed metrics, dashboards, scheduled reports and an AI analyst, without a services project. Early access is opening to a small group first.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 1, ease: EASE }}>
              <Waitlist />
            </motion.div>
          </div>
        </div>
      </section>

      <Journey />

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Connectors, *in order.*" />
            <Reveal><p className="lede">Prioritised by what sellers ask for. Each one is confirmed against official API access before we commit a date.</p></Reveal>
          </div>
          <Stagger as="ul" className="ints" gap={0.05}>
            {INTEGRATIONS.map((x) => (
              <motion.li key={x.name} variants={item} className="int">
                <span className="int-n">{x.name}</span>
                <span className="int-d">{x.domains}</span>
                <span className={`tag ${x.stage === 'First' ? 'blue' : ''}`}>{x.stage}</span>
              </motion.li>
            ))}
          </Stagger>
          <p className="note">Roadmap, not live integrations.</p>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Built to hold *other people’s* data." />
            <Reveal><p className="lede">A leak between customers would end the company. So security is designed in from line one.</p></Reveal>
          </div>
          <Stagger className="pr-grid" gap={0.1}>
            {SECURITY.map((s, i) => (
              <motion.div key={s.title} className="pr" variants={item}>
                <span className="num pr-no">0{i + 1}</span>
                <h3 className="h3">{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Where we *are.*" />
            <Reveal><p className="lede">Indicative ranges, not promises. Pricing comes once it is validated with design partners.</p></Reveal>
          </div>
          <ol className="start road">
            {ROADMAP.map((r, i) => (
              <Reveal as="li" key={r.phase} delay={i * 0.1} className={r.now ? 'now' : ''}>
                <Line delay={i * 0.15} />
                <span className="road-t">{r.now ? <span className="tag live"><span className="dot" />Now</span> : <span className="num start-no">0{i + 1}</span>}<small>{r.time}</small></span>
                <h3>{r.phase}</h3>
                <p>{r.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Closing title="Need it *sooner?*" text="Get the same reconciled profit view today as a managed service, while the platform is being built." cta="Request a demo" to="/contact?type=demo" />
    </Page>
  )
}
