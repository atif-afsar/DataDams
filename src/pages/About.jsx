import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import { SplitText, Reveal, Stagger } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { Closing } from '../components/Blocks.jsx'
import { PRINCIPLES } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function About() {
  usePageMeta()
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>About DataDams</motion.p>
          <SplitText as="h1" className="h1" text="We help growing businesses *turn data into growth.*" onMount delay={0.05} />
          <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
            A dam gathers a scattered river and turns it into steady, useful power. DataDams does the same with the data spread across the tools your business runs on, whether you sell products online, run a SaaS company or deliver IT services.
          </motion.p>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Why we</span>
              <span className="blue">started</span>
            </h2>
          </div>
          <div className="duo">
            <Reveal className="duo-card">
              <span className="num">THE PROBLEM</span>
              <h3 className="h2">Your numbers live in five places</h3>
              <p>Your store, billing system, CRM, timesheets and ad accounts each show one piece of the picture. None of them agree, and none of them show what the business actually keeps.</p>
            </Reveal>
            <Reveal className="duo-card" delay={0.08}>
              <span className="num">OUR ANSWER</span>
              <h3 className="h2">One refined source of truth</h3>
              <p>We bring every platform together, refine the data with one set of rules, and give you a clear report for each platform plus one view of the numbers that matter, explained in plain language by AI.</p>
              <Link to="/how-it-works" className="link">See how it works<ArrowRight /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">What we</span>
              <span className="blue">stand for</span>
            </h2>
          </div>
          <Stagger className="pr-grid" gap={0.07}>
            {PRINCIPLES.map((b, i) => (
              <motion.div key={b.title} className="pr" variants={item}>
                <span className="num pr-no">0{i + 1}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <Closing />
    </Page>
  )
}
