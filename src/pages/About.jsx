import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import { SplitText, Reveal, ScrollWords, Stagger, Line } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { Clocks, Closing } from '../components/Blocks.jsx'
import { PROCESS } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

const BELIEFS = [
  { title: 'Business first', text: 'We start with the decision you need to make, not the tool we like.' },
  { title: 'Trust is earned', text: 'We test, reconcile and write things down. One wrong number undoes months of work.' },
  { title: 'Plain words', text: 'If we cannot explain it simply, we have not understood it yet.' },
  { title: 'Built to hand over', text: 'Documented, maintainable systems your team can own when we step back.' },
]

export default function About() {
  usePageMeta('About', 'DataDams exists to make business data connected, understandable and useful.')
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>About</motion.p>
          <SplitText as="h1" className="h1" text="Data should be *connected,* / understood, and used." onMount delay={0.5} />
          <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1, ease: EASE }}>
            We combine engineering discipline, analytical thinking and applied AI to help teams move from fragmented systems to confident decisions.
          </motion.p>
        </div>
      </section>

      <section className="sec statement">
        <div className="wrap">
          <p className="label">Why “DataDams”</p>
          <ScrollWords className="statement-t" text="A dam takes scattered water and turns it into steady, usable power. We do the same with data: hold it in one place, keep it clean, and release it as answers." />
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="One team, *two* things." />
            <Reveal><p className="lede">Services pay the bills today and teach us what customers need. Products scale what we learn.</p></Reveal>
          </div>
          <div className="duo">
            <Reveal className="duo-card">
              <span className="num">01</span>
              <h3 className="h2">Consulting</h3>
              <p>Project, managed and advisory work across data engineering, analytics, cloud and AI.</p>
              <Link to="/services" className="link">Services<ArrowRight /></Link>
            </Reveal>
            <Reveal className="duo-card" delay={0.1}>
              <span className="num">02</span>
              <h3 className="h2">Intelligence</h3>
              <p>Our own software, starting with a commerce data and AI analytics platform for online sellers.</p>
              <Link to="/product" className="link">Product<ArrowRight /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="What we *believe.*" />
          </div>
          <Stagger className="pr-grid" gap={0.1}>
            {BELIEFS.map((b, i) => (
              <motion.div key={b.title} className="pr" variants={item}>
                <span className="num pr-no">0{i + 1}</span>
                <h3 className="h3">{b.title}</h3>
                <p>{b.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="How we *work.*" />
          </div>
          <ol className="start">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.tag} delay={i * 0.08}>
                <Line delay={i * 0.1} />
                <span className="num start-no">0{i + 1}</span>
                <h3>{p.tag}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Where we *work.*" />
            <Reveal><p className="lede">India, the United States, the United Kingdom and the UAE.</p></Reveal>
          </div>
          <Clocks />
        </div>
      </section>

      <Closing title="Let’s build what *comes next.*" cta="Work with us" />
    </Page>
  )
}
