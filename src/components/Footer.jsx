import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { CONTACT_EMAIL, SERVICES } from '../data/content.js'
import { scrollToTarget } from '../lib/lenis.js'

const YEAR = new Date().getFullYear()
const WORD = 'DataDams'

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div className="ftr-lead">
            <p className="h3">Have a question about your data?</p>
            <a className="ftr-mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}<ArrowUpRight /></a>
          </div>
          <div className="ftr-cols">
            <div>
              <h4>Explore</h4>
              <Link to="/services">Services</Link>
              <Link to="/solutions">Commerce Intelligence</Link>
              <Link to="/product">Product</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div>
              <h4>Services</h4>
              {SERVICES.slice(0, 5).map((s) => <Link key={s.id} to={`/services#${s.id}`}>{s.title}</Link>)}
            </div>
            <div>
              <h4>Legal</h4>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>
        </div>

        <div className="ftr-word" aria-hidden="true">
          {WORD.split('').map((c, i) => (
            <span key={i} className="ftr-ch">
              <motion.span
                initial={{ y: '100%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              >{c}</motion.span>
            </span>
          ))}
        </div>

        <div className="ftr-bot">
          <span>© {YEAR} DataDams</span>
          <span>Turn data into growth.</span>
          <button className="ftr-up" onClick={() => scrollToTarget(0, { offset: 0 })}>Back to top<ArrowUp /></button>
        </div>
      </div>
    </footer>
  )
}
