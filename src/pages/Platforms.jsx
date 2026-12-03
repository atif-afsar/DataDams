import { motion } from 'motion/react'
import Page from '../components/Page.jsx'
import { SplitText, Stagger } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { SplitButton, Closing } from '../components/Blocks.jsx'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { INTEGRATIONS, SECURITY, INDUSTRIES } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Platforms() {
  usePageMeta()
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Platforms</motion.p>
          <SplitText as="h1" className="h1" text="Works with the tools *you already use.*" onMount delay={0.05} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
              We connect through each platform’s official access, read only what your reports need, and never change anything in your accounts.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: EASE }}>
              <SplitButton to="/contact?type=Free%20data%20check" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">E-commerce:</span>
              <span className="blue">what we collect from each platform</span>
            </h2>
            <p className="lede">Only the data that goes into your reports. Product costs come from one simple sheet you share once.</p>
          </div>
          <Stagger as="ul" className="ints" gap={0.04}>
            {INTEGRATIONS.map((x) => (
              <motion.li key={x.name} variants={item} className="int">
                <span className="int-n">{x.name}</span>
                <span className="int-d">{x.domains}</span>
                <span className={`tag ${x.stage === 'Starting with' ? 'blue' : ''}`}>{x.stage}</span>
              </motion.li>
            ))}
          </Stagger>
          <p className="note">Using a platform that is not listed? Tell us. We add platforms based on what our clients need.</p>
        </div>
      </section>

      {INDUSTRIES.filter((ind) => ind.slug !== 'ecommerce').map((ind) => (
        <section key={ind.slug} className="sec sm rule">
          <div className="wrap">
            <div className="head">
              <h2 className="s-title">
                <span className="ink">{ind.name}:</span>
                <span className="blue">the tools we connect</span>
              </h2>
              <Link to={`/industries/${ind.slug}`} className="link s-action">{ind.name} reports <ArrowRight /></Link>
            </div>
            <Stagger as="ul" className="ints" gap={0.04}>
              {ind.sources.map((x) => (
                <motion.li key={x.name} variants={item} className="int">
                  <span className="int-n">{x.name}</span>
                  <span className="int-d">{x.data}</span>
                  <span className="tag">{x.tag}</span>
                </motion.li>
              ))}
            </Stagger>
          </div>
        </section>
      ))}

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Your data</span>
              <span className="blue">stays safe</span>
            </h2>
          </div>
          <Stagger className="pr-grid" gap={0.07}>
            {SECURITY.map((s, i) => (
              <motion.div key={s.title} className="pr" variants={item}>
                <span className="num pr-no">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <Closing titleLead="Use these" titleAccent="tools?" text="Connect them once and get a clear report for each, plus one view of the numbers that matter." />
    </Page>
  )
}
