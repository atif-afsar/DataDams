import { motion } from 'motion/react'
import Page from '../components/Page.jsx'
import Demo from '../components/Demo.jsx'
import IndustryCards from '../components/IndustryCards.jsx'
import { SplitText, Reveal, Stagger } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { Tilt, ProductPreview, SplitButton, Closing } from '../components/Blocks.jsx'
import { REPORTS, AUDIENCE } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Reports() {
  usePageMeta()
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Reports</motion.p>
          <SplitText as="h1" className="h1" text="A clear report for *every platform you use.*" onMount delay={0.05} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
              Every report is built from the same refined data, so Shopify, your marketplaces and your ad accounts finally agree on the numbers. Running SaaS or IT services? See your industry’s reports below.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: EASE }}>
              <SplitButton to="/contact?type=Free%20data%20check" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <Tilt><ProductPreview /></Tilt>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">The reports</span>
              <span className="blue">you get</span>
            </h2>
            <p className="lede">Start with the reports you need most. Add more as you connect more platforms.</p>
          </div>
          <Stagger className="mods" gap={0.05}>
            {REPORTS.map((m, i) => (
              <motion.div key={m.title} className="mod" variants={item}>
                <span className="num">0{i + 1}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec sm rule" id="demo">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">From raw exports</span>
              <span className="blue">to a finished report</span>
            </h2>
            <p className="lede">Try it on sample data: refine three messy exports into one table, then see the report it produces.</p>
          </div>
          <Reveal><Demo /></Reveal>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Built for</span>
              <span className="blue">online brands like yours</span>
            </h2>
          </div>
          <div className="uc">
            {AUDIENCE.map((u, i) => (
              <Reveal key={u.title} className="uc-item" delay={(i % 2) * 0.06}>
                <span className="num">0{i + 1}</span>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Not an online brand?</span>
              <span className="blue">Reports for your industry</span>
            </h2>
            <p className="lede">The reports above are for e-commerce. SaaS companies and IT service firms get their own.</p>
          </div>
          <IndustryCards exclude="ecommerce" />
        </div>
      </section>

      <Closing titleLead="Want these reports for" titleAccent="your brand?" text="Tell us where you sell and advertise. We will check your data for free and plan your first reports." />
    </Page>
  )
}
