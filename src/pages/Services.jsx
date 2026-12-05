import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import ServiceCards from '../components/ServiceCards.jsx'
import FaqList from '../components/FaqList.jsx'
import { SplitText, Stagger } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { SplitButton, Closing } from '../components/Blocks.jsx'
import { SERVICES, ENGAGEMENT, PROCESS } from '../data/company.js'
import usePageMeta from '../hooks/usePageMeta.js'

/* "I want to…" → which service fits */
const PICK = [
  ['See my real profit, revenue or margin across all my tools', 'data-ai-reports'],
  ['Build a web app, mobile app, portal or SaaS product', 'custom-software'],
  ['Stop my team doing the same manual tasks every day', 'ai-automation'],
  ['Set up or manage hosting, cloud, data pipelines or support', 'it-services'],
  ['Add developers or data engineers to my team', 'it-services'],
  ['Answer customer questions automatically, 24/7', 'ai-automation'],
]

export default function Services() {
  usePageMeta()
  const name = (slug) => SERVICES.find((s) => s.slug === slug).name
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Services</motion.p>
          <SplitText as="h1" className="h1" text="Data, software and AI, *under one roof.*" onMount delay={0.05} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
              Four services that work on their own or together: know your numbers, build what you need, automate what slows you down, and keep it all running.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: EASE }}>
              <SplitButton to="/contact" label="Get a Free Consultation" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <ServiceCards />
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Not sure which</span>
              <span className="blue">service you need?</span>
            </h2>
            <p className="lede">Start from what you want to achieve. If it is not listed, just tell us the problem and we will suggest the right approach.</p>
          </div>
          <Stagger as="ul" className="ints" gap={0.04}>
            {PICK.map(([want, slug]) => (
              <motion.li key={want} variants={item} className="int pick">
                <span className="int-n">“I want to {want.charAt(0).toLowerCase() + want.slice(1)}”</span>
                <Link to={`/services/${slug}`} className="link">{name(slug)} <ArrowRight /></Link>
              </motion.li>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">How every</span>
              <span className="blue">project runs</span>
            </h2>
            <p className="lede">The same five clear steps for every service, so you always know what happens next.</p>
          </div>
          <Stagger className="svc-grid-cards steps five" gap={0.06}>
            {PROCESS.map((s) => (
              <motion.article key={s.code} className="svc-card" variants={item}>
                <div>
                  <span className="num">STEP {s.code}</span>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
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
              <span className="ink">Common</span>
              <span className="blue">questions</span>
            </h2>
            <Link to="/faq" className="link s-action">All FAQs <ArrowRight /></Link>
          </div>
          <FaqList limit={6} />
        </div>
      </section>

      <Closing titleLead="Have a project" titleAccent="in mind?" text="Tell us what you want to build, automate or measure. We reply within one working day with next steps." cta="Get a Free Consultation" />
    </Page>
  )
}
