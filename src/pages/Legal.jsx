import { motion } from 'motion/react'
import Page from '../components/Page.jsx'
import { SplitText } from '../components/motion.jsx'
import { CONTACT_EMAIL } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

// Placeholders. Must be reviewed by qualified counsel for each market before collecting real leads.
const PAGES = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      ['What we collect', 'What you send through our forms (name, work email, company, message) and, only with consent, basic website analytics.'],
      ['Why', 'To reply to you and improve this site. We do not sell personal data.'],
      ['How long', 'Only as long as needed for that purpose. Ask us any time to see, correct or delete your data.'],
      ['Your rights', 'Depending on where you are, laws such as India’s DPDP Act, the GDPR or UK GDPR may give you more rights.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    body: [
      ['This site', 'Information about DataDams services and products. Content may change.'],
      ['Sample data', 'Dashboards and figures shown here are concepts using sample data, not customer results or live integrations.'],
      ['Ownership', 'Site content and branding belong to DataDams unless stated otherwise.'],
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    body: [
      ['Essential', 'Needed for the site to work. They do not track you across other sites.'],
      ['Analytics', 'Only with your consent, to understand how the site is used.'],
      ['Your choice', 'Change it any time through the consent banner or your browser settings.'],
    ],
  },
}

export default function Legal({ kind }) {
  const p = PAGES[kind]
  usePageMeta(p.title)
  return (
    <Page>
      <section className="phero legal">
        <div className="wrap">
          <p className="label">Legal</p>
          <SplitText as="h1" className="h1" text={p.title} onMount delay={0.5} />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}>
            <p className="draft">Draft. To be reviewed by qualified counsel and completed with the company’s legal details before launch.</p>
            {p.body.map(([h, t]) => <div key={h} className="lg"><h2>{h}</h2><p>{t}</p></div>)}
            <div className="lg"><h2>Contact</h2><p>Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p></div>
          </motion.div>
        </div>
      </section>
    </Page>
  )
}
