import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Logo from './Logo.jsx'
import { CONTACT_EMAIL, INDUSTRIES } from '../data/content.js'
import { scrollToTarget } from '../lib/lenis.js'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div>
            <Logo />
            <p className="small" style={{ marginTop: 10, maxWidth: 320 }}>
              DataDams connects the tools your business runs on, refines the data, and delivers a clear report for every platform, with AI summaries.
            </p>
            <a className="ftr-mail" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
              <ArrowUpRight />
            </a>
          </div>
          <div className="ftr-cols">
            <div>
              <h4>Company</h4>
              <Link to="/industries">Industries</Link>
              <Link to="/how-it-works">How It Works</Link>
              <Link to="/reports">Reports</Link>
              <Link to="/platforms">Platforms</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div>
              <h4>Industries</h4>
              {INDUSTRIES.map((i) => (
                <Link key={i.slug} to={`/industries/${i.slug}`}>{i.name}</Link>
              ))}
              <Link to="/reports">Sample report</Link>
            </div>
            <div>
              <h4>Legal</h4>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>
        </div>

        <div className="ftr-bot">
          <span>© {YEAR} DataDams · Turn Data Into Growth</span>
          <button className="ftr-up" onClick={() => scrollToTarget(0, { offset: 0 })}>
            Back to top
            <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
