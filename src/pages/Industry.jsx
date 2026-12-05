import { motion } from 'motion/react'
import Page from '../components/Page.jsx'
import IndustryCards from '../components/IndustryCards.jsx'
import { SplitText, Reveal, Stagger, Marquee } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { Tilt, SplitButton, Closing } from '../components/Blocks.jsx'
import { industryBySlug } from '../data/content.js'
import Picture from '../components/Picture.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

/* Sample KPI card for one industry (figures are illustrative and labelled) */
function SamplePreview({ ind }) {
  const s = ind.sample
  return (
    <figure className="pp">
      <div className="pp-bar">
        <span className="pp-dots"><i /><i /><i /></span>
        <span className="pp-url">DataDams · {ind.name} Overview</span>
        <span className="tag blue">Sample Data</span>
      </div>
      <div className="pp-body">
        <div className="pp-head">
          <div><h4>{ind.name} Overview</h4><p>{s.label}</p></div>
        </div>
        <div className="pp-kpis">
          {s.kpis.map(([l, v]) => (
            <div key={l}><small>{l}</small><b className="num">{v}</b></div>
          ))}
        </div>
        <div className="pp-ask ind-ask">
          <span>✦</span>
          <div><b>{s.ask}</b><p>{s.answer}</p></div>
        </div>
      </div>
      <figcaption>Sample figures and AI answer for illustration, not real client data.</figcaption>
    </figure>
  )
}

export default function Industry({ slug }) {
  usePageMeta()
  const ind = industryBySlug(slug)
  const contact = `/contact?type=Free%20data%20check&industry=${encodeURIComponent(ind.name)}`

  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Industries · {ind.name}</motion.p>
          <SplitText as="h1" className="h1" text={ind.headline} onMount delay={0.05} />
          <div className="phero-row">
            <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
              {ind.lede}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: EASE }}>
              <SplitButton to={contact} />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <Picture name={`industry-${ind.slug}`} alt={`DataDams for ${ind.name}`} className="pic-banner" ratio="21 / 9" eager />
          <Tilt><SamplePreview ind={ind} /></Tilt>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">The questions</span>
              <span className="blue">your reports answer</span>
            </h2>
            <p className="lede">{ind.problem}</p>
          </div>
          <Stagger className="mods" gap={0.05}>
            {ind.questions.map((m, i) => (
              <motion.div key={m.q} className="mod" variants={item}>
                <span className="num">0{i + 1}</span>
                <h3>{m.q}</h3>
                <p>{m.a}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">The reports</span>
              <span className="blue">you get</span>
            </h2>
            <p className="lede">Each report comes with a short AI summary: what changed, why, and what to look at next.</p>
          </div>
          <Stagger className="mods" gap={0.05}>
            {ind.reports.map((m, i) => (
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
              <span className="ink">What we connect</span>
              <span className="blue">and collect</span>
            </h2>
            <p className="lede">Read-only access through each tool’s official connection. We read only what your reports need.</p>
          </div>
          <Stagger as="ul" className="ints" gap={0.04}>
            {ind.sources.map((x) => (
              <motion.li key={x.name} variants={item} className="int">
                <span className="int-n">{x.name}</span>
                <span className="int-d">{x.data}</span>
                <span className={`tag ${x.tag === 'Starting with' ? 'blue' : ''}`}>{x.tag}</span>
              </motion.li>
            ))}
          </Stagger>
          <p className="note">Using a tool that is not listed? Tell us. We add connections based on what our clients need.</p>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">What “refined”</span>
              <span className="blue">means here</span>
            </h2>
          </div>
          <Stagger className="mods" gap={0.05}>
            {ind.refine.map((m, i) => (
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
              <span className="ink">Built for</span>
              <span className="blue">teams like yours</span>
            </h2>
          </div>
          <div className="uc">
            {ind.audience.map((u, i) => (
              <Reveal key={u.title} className="uc-item" delay={(i % 2) * 0.06}>
                <span className="num">0{i + 1}</span>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '24px 0', borderTop: '1px solid var(--line)' }} aria-label={`${ind.name} tools we work with`}>
        <Marquee items={ind.marquee} speed={50} />
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Other</span>
              <span className="blue">industries</span>
            </h2>
          </div>
          <IndustryCards exclude={ind.slug} />
        </div>
      </section>

      <Closing
        titleLead="Want these reports for"
        titleAccent="your business?"
        text={`Tell us which tools you use. We will check your ${ind.name} data for free and plan your first reports.`}
        to={contact}
      />
    </Page>
  )
}
