import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import { SplitText, Stagger } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { CONTACT_EMAIL } from '../data/content.js'
import Picture from '../components/Picture.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

const ROLES = [
  { title: 'Full-stack developers', text: 'React, Node.js and Python, building web apps, SaaS products and integrations.' },
  { title: 'Data engineers & analysts', text: 'Pipelines, warehouses and reports that turn messy data into clear numbers.' },
  { title: 'AI & automation engineers', text: 'LLM-based assistants, document processing and workflow automation.' },
  { title: 'UI/UX designers', text: 'Simple, clear interfaces for dashboards, apps and websites.' },
]

const CULTURE = [
  { title: 'Real problems', text: 'Work directly on problems that businesses feel every day.' },
  { title: 'Learn across fields', text: 'Data, software, AI and cloud, all in one team.' },
  { title: 'Ownership', text: 'Small team, so your work ships and matters.' },
]

export default function Careers() {
  usePageMeta()
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Career application – DataDams')}`
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Careers</motion.p>
          <SplitText as="h1" className="h1" text="Build with data, software *and AI.*" onMount delay={0.05} />
          <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
            We are a growing team and always happy to hear from talented people. Send your CV and a short note about what you would like to work on.
          </motion.p>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <Picture name="careers-workspace" alt="A calm, modern workspace for building data, software and AI products" className="pic-banner" ratio="21 / 9" eager />
          <div className="head">
            <h2 className="s-title">
              <span className="ink">People we</span>
              <span className="blue">look for</span>
            </h2>
            <p className="lede">No open roles are listed right now, but we review every application for these areas.</p>
          </div>
          <Stagger className="mods" gap={0.05}>
            {ROLES.map((r, i) => (
              <motion.div key={r.title} className="mod" variants={item}>
                <span className="num">0{i + 1}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Why work</span>
              <span className="blue">with us</span>
            </h2>
          </div>
          <Stagger className="models models-top">
            {CULTURE.map((c, i) => (
              <motion.div key={c.title} className="model" variants={item}>
                <span className="num start-no">0{i + 1}</span>
                <h3 className="h3">{c.title}</h3>
                <p>{c.text}</p>
              </motion.div>
            ))}
          </Stagger>
          <p style={{ marginTop: 28 }}>
            <a className="ct-mail" href={mail}>Apply: {CONTACT_EMAIL}<ArrowUpRight /></a>
          </p>
        </div>
      </section>
    </Page>
  )
}
