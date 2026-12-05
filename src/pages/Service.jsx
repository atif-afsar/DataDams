import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import Page from '../components/Page.jsx'
import ServiceCards from '../components/ServiceCards.jsx'
import { SERVICE_ICONS } from '../lib/serviceIcons.js'
import IndustryCards from '../components/IndustryCards.jsx'
import { SplitText, Reveal, Stagger } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { SplitButton, Closing } from '../components/Blocks.jsx'
import { serviceBySlug, PROCESS } from '../data/company.js'
import Picture from '../components/Picture.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Service({ slug }) {
  usePageMeta()
  const s = serviceBySlug(slug)
  const Icon = SERVICE_ICONS[s.icon]
  const contact = `/contact?type=${encodeURIComponent(s.name)}`
  const isReports = slug === 'data-ai-reports'

  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Services · {s.name}</motion.p>
          <SplitText as="h1" className="h1" text={s.headline} onMount delay={0.05} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
              {s.short}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: EASE }}>
              <SplitButton to={contact} label={s.cta} />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <Picture name={`service-${s.slug}`} alt={`${s.name} by DataDams`} className="pic-banner" ratio="21 / 9" eager />
        </div>
        <div className="wrap srv-what">
          <Reveal className="duo-card">
            <span className="srv-ico" aria-hidden="true"><Icon /></span>
            <h2 className="h2">What it is</h2>
            <p>{s.what}</p>
            {isReports && (
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                <Link to="/reports#demo" className="link">See a sample report <ArrowRight /></Link>
                <Link to="/platforms" className="link">Tools we connect <ArrowRight /></Link>
              </div>
            )}
          </Reveal>
          <Reveal className="srv-for" delay={0.08}>
            <span className="num">WHO IT IS FOR</span>
            <p>{s.forWho}</p>
            <ul>
              {s.outcomes.map((o) => <li key={o}><Check />{o}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">What we</span>
              <span className="blue">deliver</span>
            </h2>
          </div>
          <Stagger className="mods" gap={0.05}>
            {s.deliver.map((m, i) => (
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
              <span className="ink">What it looks like</span>
              <span className="blue">in practice</span>
            </h2>
            <p className="lede">Typical examples of the work. These are illustrations, not client case studies.</p>
          </div>
          <ul className="ex-list">
            {s.examples.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">How we</span>
              <span className="blue">deliver it</span>
            </h2>
            <Link to="/how-it-works" className="link s-action">How we work <ArrowRight /></Link>
          </div>
          <Stagger className="svc-grid-cards steps five" gap={0.06}>
            {PROCESS.map((p) => (
              <motion.article key={p.code} className="svc-card" variants={item}>
                <div>
                  <span className="num">STEP {p.code}</span>
                  <h2>{p.title}</h2>
                  <p>{p.text}</p>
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
              <span className="ink">Industries</span>
              <span className="blue">we know best</span>
            </h2>
          </div>
          <IndustryCards />
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Other</span>
              <span className="blue">services</span>
            </h2>
          </div>
          <ServiceCards exclude={s.slug} />
        </div>
      </section>

      <Closing titleLead="Interested in" titleAccent={`${s.name}?`} text="Tell us what you need. We reply within one working day, and the first consultation is free." cta={s.cta} to={contact} />
    </Page>
  )
}
