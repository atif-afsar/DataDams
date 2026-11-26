import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import { SplitText, Reveal, Stagger, Marquee, Line } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { Closing } from '../components/Blocks.jsx'
import { SERVICES, PROCESS, TECH } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

const MODELS = [
  { title: 'Project', text: 'A fixed-scope build with clear milestones. A pipeline, a warehouse, a dashboard suite, an assistant.' },
  { title: 'Managed', text: 'We build and run your data platform on a monthly retainer, adding sources as you grow.' },
  { title: 'Advisory', text: 'Architecture reviews, strategy and a practical roadmap. Starts with a free audit.' },
]

export default function Services() {
  usePageMeta('Services', 'Data engineering, business intelligence, AI & LLM solutions, cloud data platforms, automation and custom apps.')
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>Services</motion.p>
          <SplitText as="h1" className="h1" text="Everything between raw data and a *good decision.*" onMount delay={0.5} />
          <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1, ease: EASE }}>
            Hands-on consulting across the whole data lifecycle. Bring us one problem or the entire stack.
          </motion.p>
        </div>
      </section>

      <section className="svc-list">
        <div className="wrap">
          {SERVICES.map((s, i) => (
            <article key={s.id} id={s.id} className="svc">
              <Line />
              <div className="svc-grid">
                <Reveal className="svc-no num">0{i + 1}</Reveal>
                <div className="svc-main">
                  <SplitText as="h2" className="h2" text={s.title} />
                  <Reveal delay={0.1}><p className="svc-line serif">{s.line}</p></Reveal>
                </div>
                <Reveal className="svc-side" delay={0.15}>
                  <p>{s.body}</p>
                  <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <Link to="/contact" className="link">Discuss this<ArrowRight /></Link>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="How we *deliver.*" />
            <Reveal><p className="lede">Good technology starts with the business problem. Then four clear stages, with plain-English updates throughout.</p></Reveal>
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
            <SplitText className="h2" text="Three ways to *work together.*" />
            <Reveal><p className="lede">Pick the shape that fits. Switch later if it stops fitting.</p></Reveal>
          </div>
          <Stagger className="models">
            {MODELS.map((m) => (
              <motion.div key={m.title} className="model" variants={item}>
                <h3 className="h3">{m.title}</h3>
                <p>{m.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="ticker big" aria-label="Technologies">
        <Marquee items={TECH} speed={55} />
      </section>

      <Closing title="Not sure where to *start?*" text="Tell us what you are trying to solve. We will suggest a practical first step, even if it is a small one." cta="Talk to us" />
    </Page>
  )
}
