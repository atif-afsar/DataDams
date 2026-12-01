import { motion } from 'motion/react'
import Page from '../components/Page.jsx'
import CapabilitiesGrid from '../components/CapabilitiesGrid.jsx'
import { SplitText, Stagger, Marquee } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { SplitButton, Closing } from '../components/Blocks.jsx'
import { STEPS, REFINE_RULES, PLATFORM_MARQUEE } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

const START = [
  { title: 'Free data check', text: 'Tell us which platforms you use. We look at your data and show you what your reports can answer.' },
  { title: 'Setup', text: 'We connect your platforms, refine your past data and build your first reports with you.' },
  { title: 'Ongoing reports', text: 'Your reports refresh on a set schedule, and we add platforms as your business grows.' },
]

export default function HowItWorks() {
  usePageMeta()
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>How It Works</motion.p>
          <SplitText as="h1" className="h1" text="Four steps from scattered data *to growth.*" onMount delay={0.05} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
              You connect your platforms. We refine the data. You get reports you can trust and act on.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: EASE }}>
              <SplitButton to="/contact?type=Free%20data%20check" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <CapabilitiesGrid />
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Who does</span>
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
              <span className="ink">How to</span>
              <span className="blue">get started</span>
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
