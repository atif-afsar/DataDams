import { motion } from 'motion/react'
import Page from '../components/Page.jsx'
import CapabilitiesGrid from '../components/CapabilitiesGrid.jsx'
import { SplitText, Stagger, Marquee } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { SplitButton, Closing } from '../components/Blocks.jsx'
import { STEPS, REFINE_RULES, PLATFORM_MARQUEE } from '../data/content.js'
import { PROCESS, ENGAGEMENT } from '../data/company.js'
import usePageMeta from '../hooks/usePageMeta.js'

const START = [
  { title: 'Free data check', text: 'Tell us which tools you use. We look at your data and show you what your reports can answer.' },
  { title: 'Setup', text: 'We connect your tools, refine your past data and build your first reports with you.' },
  { title: 'Ongoing reports', text: 'Your reports and AI summaries refresh on a set schedule, and we add tools as your business grows.' },
]

export default function HowItWorks() {
  usePageMeta()
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>How We Work</motion.p>
          <SplitText as="h1" className="h1" text="Clear steps, *no surprises.*" onMount delay={0.05} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
              Whether we are building your reports, your software or your automations, you always know what we are doing, what it costs and what comes next.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: EASE }}>
              <SplitButton to="/contact" label="Get a Free Consultation" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Every project,</span>
              <span className="blue">five steps</span>
            </h2>
            <p className="lede">For custom software, AI automation and IT services, this is how we take an idea to a working result.</p>
          </div>
          <Stagger className="svc-grid-cards steps five" gap={0.06}>
            {PROCESS.map((p) => (
              <motion.article key={p.code} className="svc-card" variants={item}>
                <div>
                  <span className="num">STEP {p.code}</span>
                  <h2>{p.title}</h2>
                  <p>{p.text}</p>
                </div>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Ways to</span>
              <span className="blue">work with us</span>
            </h2>
          </div>
          <Stagger className="models models-top">
            {ENGAGEMENT.map((m, i) => (
              <motion.div key={m.title} className="model" variants={item}>
                <span className="num start-no">0{i + 1}</span>
                <h3 className="h3">{m.title}</h3>
                <p>{m.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">How Data & GenAI Reports work:</span>
              <span className="blue">Connect, Refine, Report, Grow</span>
            </h2>
            <p className="lede">Our reporting service follows four steps of its own, from scattered data to clear numbers you can act on.</p>
          </div>
          <CapabilitiesGrid />
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Reports: who does</span>
              <span className="blue">what</span>
            </h2>
            <p className="lede">Your part takes minutes. The heavy lifting is ours.</p>
          </div>
          <Stagger className="svc-grid-cards steps" gap={0.06}>
            {STEPS.map((s) => (
              <motion.article key={s.code} className="svc-card" variants={item}>
                <div>
                  <span className="num">STEP {s.code}</span>
                  <h2>{s.title}</h2>
                  <p className="svc-who"><b>You:</b> {s.you}</p>
                  <p className="svc-who"><b>DataDams:</b></p>
                  <ul className="svc-pts">
                    {s.we.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">What “refined”</span>
              <span className="blue">actually means</span>
            </h2>
            <p className="lede">Raw platform exports disagree with each other. These are the rules we apply so every report tells the same story.</p>
          </div>
          <Stagger className="mods" gap={0.05}>
            {REFINE_RULES.map((m, i) => (
              <motion.div key={m.title} className="mod" variants={item}>
                <span className="num">0{i + 1}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Getting started</span>
              <span className="blue">with reports</span>
            </h2>
          </div>
          <Stagger className="models models-top">
            {START.map((m, i) => (
              <motion.div key={m.title} className="model" variants={item}>
                <span className="num start-no">0{i + 1}</span>
                <h3 className="h3">{m.title}</h3>
                <p>{m.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section style={{ padding: '24px 0', borderTop: '1px solid var(--line)' }} aria-label="Platforms we work with">
        <Marquee items={PLATFORM_MARQUEE} speed={50} />
      </section>

      <Closing />
    </Page>
  )
}
