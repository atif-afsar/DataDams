import { motion } from 'motion/react'
import Page from '../components/Page.jsx'
import IndustryCards from '../components/IndustryCards.jsx'
import { SplitText, Stagger } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { SplitButton, Closing } from '../components/Blocks.jsx'
import { STEPS, INDUSTRIES } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Industries() {
  usePageMeta()
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Industries</motion.p>
          <SplitText as="h1" className="h1" text="One method, built for *your kind of business.*" onMount delay={0.05} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
              An online brand counts profit per order. A SaaS company counts recurring revenue. An IT services firm counts margin per hour. DataDams speaks each one’s language.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: EASE }}>
              <SplitButton to="/contact?type=Free%20data%20check" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <IndustryCards />
          <p className="note">Your industry is not listed? The method works for any business whose numbers are spread across tools. Tell us what you use.</p>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">What each industry</span>
              <span className="blue">gets measured on</span>
            </h2>
            <p className="lede">Same refined data, the metric that matters most to you, and an AI summary that explains it in plain language.</p>
          </div>
          <Stagger as="ul" className="ints" gap={0.04}>
            {INDUSTRIES.map((ind) => (
              <motion.li key={ind.slug} variants={item} className="int">
                <span className="int-n">{ind.name}</span>
                <span className="int-d">{ind.questions.slice(0, 3).map((q) => q.q).join(' · ')}</span>
                <span className="tag blue">{ind.keyMetric}</span>
              </motion.li>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">The same four steps,</span>
              <span className="blue">every industry</span>
            </h2>
          </div>
          <Stagger className="mods" gap={0.05}>
            {STEPS.map((s) => (
              <motion.div key={s.code} className="mod" variants={item}>
                <span className="num">STEP {s.code}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <Closing text="Tell us which tools your business runs on. We will check your data for free and show you what your reports will look like." />
    </Page>
  )
}
