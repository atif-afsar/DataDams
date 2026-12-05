import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { SplitText } from '../components/motion.jsx'
import { CONTACT_EMAIL } from '../data/content.js'
import { LEGAL, LEGAL_LINKS, LEGAL_UPDATED, COMPANY_DETAILS } from '../data/legal.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Legal({ kind }) {
  const p = LEGAL[kind]
  usePageMeta()
  const details = [
    COMPANY_DETAILS.legalName && ['Company', COMPANY_DETAILS.legalName],
    COMPANY_DETAILS.address && ['Address', COMPANY_DETAILS.address],
    COMPANY_DETAILS.gstin && ['GSTIN', COMPANY_DETAILS.gstin],
  ].filter(Boolean)

  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <p className="label">Legal</p>
          <SplitText as="h1" className="h1" text={p.title} onMount delay={0.05} />
        </div>
      </section>
      <section className="legal-body">
        <div className="wrap">
          <p className="lg-meta">Last updated: {LEGAL_UPDATED}</p>
          <p className="lg-intro">{p.intro}</p>
          {p.sections.map(([h, paras]) => (
            <div key={h} className="lg">
              <h2>{h}</h2>
              {paras.map((t) => <p key={t}>{t}</p>)}
            </div>
          ))}
          <div className="lg">
            <h2>Contact us</h2>
            <p>DataDams · Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            {details.map(([k, v]) => <p key={k}>{k}: {v}</p>)}
          </div>
          <nav className="lg-nav" aria-label="Legal pages">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className={l.kind === kind ? 'on' : ''} aria-current={l.kind === kind ? 'page' : undefined}>{l.label}</Link>
            ))}
          </nav>
        </div>
      </section>
    </Page>
  )
}
