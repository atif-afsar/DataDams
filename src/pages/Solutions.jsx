import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import Demo from '../components/Demo.jsx'
import { SplitText, Reveal, Stagger, ScrollWords, Magnetic } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { Tilt, ProductPreview, Closing } from '../components/Blocks.jsx'
import { QUESTIONS, USE_CASES, MODULES, AI_EXAMPLES, SOURCES } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Solutions() {
  usePageMeta('Commerce Intelligence', 'One connected view of your commerce business: store, marketplaces, ads, payments, returns and profit.')
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>Commerce Intelligence</motion.p>
          <SplitText as="h1" className="h1" text="Know what you *actually* / made this month." onMount delay={0.5} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1, ease: EASE }}>
              Orders, marketplace payouts, ad spend, payments, shipping and returns in one governed view. Every number reconciled. Every number traceable.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 1, ease: EASE }}>
              <Magnetic><Link to="/contact?type=demo" className="btn btn-ink">Request a demo<ArrowRight /></Link></Magnetic>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap"><Tilt><ProductPreview /></Tilt></div>
      </section>

      <section className="sec statement">
        <div className="wrap">
          <p className="label">Six questions</p>
          <ScrollWords className="statement-t" text={QUESTIONS.join(' ')} />
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Plugs into the tools / you *already* use." />
            <Reveal><p className="lede">Through official APIs or file uploads. Never scraping. Each connector is checked for access and approval before we promise it.</p></Reveal>
          </div>
          <Stagger as="ul" className="src-grid" gap={0.05}>
            {SOURCES.map((s) => (
              <motion.li key={s.name} variants={item}><i style={{ background: s.color }} />{s.name}</motion.li>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Where sellers find *the money.*" />
          </div>
          <div className="uc">
            {USE_CASES.map((u, i) => (
              <Reveal key={u.title} className="uc-item" delay={(i % 2) * 0.08}>
                <span className="num">0{i + 1}</span>
                <h3 className="h3">{u.title}</h3>
                <p>{u.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec rule" id="demo">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Try it. *Sample data.*" />
            <Reveal><p className="lede">Clean three messy formats into one table, see the profit report, then ask a question.</p></Reveal>
          </div>
          <Reveal><Demo /></Reveal>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Six dashboards. / Opened every *morning.*" />
            <Reveal><p className="lede">Every metric gets a written definition you agree with, down to how tax, discounts, refunds and fees are treated.</p></Reveal>
          </div>
          <Stagger className="mods" gap={0.06}>
            {MODULES.map((m, i) => (
              <motion.div key={m.title} className="mod" variants={item}>
                <span className="num">0{i + 1}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap ai">
          <div>
            <SplitText className="h2" text="An analyst that *shows its work.*" />
            <Reveal delay={0.1}>
              <p className="lede">Answers come only from your connected data, never from guesses. Each reply states the period, currency, definition and freshness, and links to the rows behind it. If data is missing, it says so.</p>
            </Reveal>
          </div>
          <Stagger className="ai-qs" gap={0.12}>
            {AI_EXAMPLES.map((q) => <motion.p key={q} className="bub me" variants={item}>{q}</motion.p>)}
          </Stagger>
        </div>
      </section>

      <Closing title="See it on *your* numbers." text="We start as a managed service: connect your sources, reconcile with your books, and deliver a profit view you can trust." cta="Request a demo" to="/contact?type=demo" />
    </Page>
  )
}
