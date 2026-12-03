import Page from '../components/Page.jsx'
import { SplitText } from '../components/motion.jsx'
import { CONTACT_EMAIL } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

const PAGES = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      ['What we collect', 'Details submitted via our forms (name, work email, company, message) and, with consent, essential analytics.'],
      ['Why', 'To respond to enquiries and improve this website. We never sell personal data.'],
      ['Retention', 'Only as long as needed to serve your request. Contact us anytime to review or delete your data.'],
      ['Your rights', 'Depending on region, laws such as India’s DPDP Act, GDPR, or UK GDPR may apply.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    body: [
      ['This site', 'Overview of DataDams data and reporting services for e-commerce, SaaS and IT services businesses. Content may be updated periodically.'],
      ['Sample figures', 'Dashboards and digest cards shown are conceptual previews with sample numbers, not live customer results.'],
      ['Ownership', 'All site content and branding belong to DataDams unless noted otherwise.'],
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    body: [
      ['Essential', 'Required for core navigation and performance. They do not track you across third-party sites.'],
      ['Analytics', 'Enabled only with consent to understand aggregate page traffic.'],
      ['Control', 'Adjust your preferences anytime in your browser settings.'],
    ],
  },
}

export default function Legal({ kind }) {
  const p = PAGES[kind]
  usePageMeta()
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
          <p className="draft">Draft placeholder. To be reviewed by legal counsel before production lead collection.</p>
          {p.body.map(([h, t]) => <div key={h} className="lg"><h2>{h}</h2><p>{t}</p></div>)}
          <div className="lg"><h2>Contact</h2><p>Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p></div>
        </div>
      </section>
    </Page>
  )
}
