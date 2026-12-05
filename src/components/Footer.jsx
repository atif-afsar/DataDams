import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Logo from './Logo.jsx'
import { CONTACT_EMAIL, INDUSTRIES } from '../data/content.js'
import { SERVICES, COMPANY_LINE } from '../data/company.js'
import { LEGAL_LINKS } from '../data/legal.js'
import { scrollToTarget } from '../lib/lenis.js'

const YEAR = new Date().getFullYear()

const COMPANY = [
  { to: '/about', label: 'About Us' },
  { to: '/how-it-works', label: 'How We Work' },
  { to: '/reports', label: 'Sample Report' },
  { to: '/platforms', label: 'Integrations' },
  { to: '/faq', label: 'FAQ' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div>
            <Logo />
            <p className="small" style={{ marginTop: 10, maxWidth: 320 }}>
              {COMPANY_LINE} Data & GenAI reports, custom software, AI automation and IT services.
            </p>
            <a className="ftr-mail" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
              <ArrowUpRight />
            </a>
          </div>
          <div className="ftr-cols c4">
            <div>
              <h4>Services</h4>
              {SERVICES.map((s) => <Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>)}
            </div>
            <div>
              <h4>Company</h4>
              {COMPANY.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
            </div>
            <div>
              <h4>Industries</h4>
              {INDUSTRIES.map((i) => <Link key={i.slug} to={`/industries/${i.slug}`}>{i.name}</Link>)}
            </div>
            <div>
              <h4>Legal</h4>
              {LEGAL_LINKS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
            </div>
          </div>
        </div>

        <div className="ftr-bot">
          <span>© {YEAR} DataDams. All rights reserved. · Turn Data Into Growth</span>
          <button className="ftr-up" onClick={() => scrollToTarget(0, { offset: 0 })}>
            Back to top
            <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
