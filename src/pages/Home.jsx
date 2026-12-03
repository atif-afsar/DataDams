import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Plus } from 'lucide-react'
import Page from '../components/Page.jsx'
import HeroIsometric from '../components/HeroIsometric.jsx'
import CapabilitiesGrid from '../components/CapabilitiesGrid.jsx'
import DigestShowcase from '../components/DigestShowcase.jsx'
import IndustryCards from '../components/IndustryCards.jsx'
import { SplitButton, Closing } from '../components/Blocks.jsx'
import { Reveal } from '../components/motion.jsx'
import { HERO } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

const EASE = [0.22, 1, 0.36, 1]

const STACK_LOGOS = [
  {
    name: 'Shopify',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.8 6.4l-1-.2c-.3-.9-1.1-1.5-2-1.5-.3 0-.6.1-.9.2-.4-.7-1-1.1-1.7-1.1-1.6 0-2.5 1.7-2.8 3l-2 .6c-.5.2-.5.2-.6.7L4 19.3l11.2 2.1 5-1.1-3.4-13.9zM13.5 5.8c.3 0 .5.1.7.3-.6.2-1.2.4-1.8.6.2-.5.6-.9 1.1-.9z" />
      </svg>
    ),
  },
  {
    name: 'Amazon',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
        <path d="M5 15.5c4.2 3.2 9.8 3.2 14 0" />
        <path d="M16.5 13.8l2.8 1.5-1.4 2.7" />
        <path d="M8.5 11.5V8a3.5 3.5 0 0 1 7 0v3.5M8.5 10h7" />
      </svg>
    ),
  },
  {
    name: 'Meta Ads',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7.5 16.5c-2 0-3.5-1.7-3.5-4.3C4 9 6 6.5 8.4 6.5c2 0 3.2 1.8 4.1 4.2.9-2.4 2.1-4.2 4.1-4.2 2.4 0 4.4 2.5 4.4 5.7 0 2.6-1.5 4.3-3.5 4.3-1.8 0-3-1.5-4-3.7-1 2.2-2.2 3.7-4 3.7z" />
      </svg>
    ),
  },
  {
    name: 'Google Ads',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5.5 17.5L11.5 6.5" />
        <path d="M18.5 17.5L12.5 6.5" />
        <circle cx="5.5" cy="17.5" r="2.2" />
      </svg>
    ),
  },
  {
    name: 'Flipkart & Myntra',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z" />
        <path d="M9 10V7a3 3 0 0 1 6 0v3" />
      </svg>
    ),
  },
]

export default function Home() {
  usePageMeta()

  return (
    <Page>
      {/* ── Section 1: Hero — what DataDams is, in one line ── */}
      <section className="hero-wrap">
        <div className="hero-glow" aria-hidden="true" />

        <div className="wrap">
          <div className="hero-grid">
            <div>
              <motion.div
                className="hero-badges"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE, delay: 0.05 }}
              >
                <span className="hpill">{HERO.badges[0]}</span>
                <span className="hpill">
                  <i className="hpill-dot" /> {HERO.badges[1]}
                </span>
              </motion.div>

              <h1 className="hero-h1">
                <motion.span
                  className="silver"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: EASE, delay: 0.14 }}
                >
                  {HERO.line1}
                </motion.span>
                <motion.span
                  className="bright"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.24 }}
                >
                  {HERO.line2}
                </motion.span>
              </h1>

              <motion.p
                className="hero-sub"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE, delay: 0.34 }}
              >
                {HERO.sub}
              </motion.p>

              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE, delay: 0.42 }}
              >
                <SplitButton to="/contact" label={HERO.cta} />
                <Link to="/reports#demo" className="hero-sec-link">
                  See a sample report <ArrowRight />
                </Link>
              </motion.div>
            </div>

            <HeroIsometric />
          </div>

          <motion.div
            className="hero-foot"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.52 }}
          >
            <span className="hero-foot-lbl">{HERO.stackLabel}</span>
            <div className="hero-stacks">
              {STACK_LOGOS.map((item) => (
                <span key={item.name} className="hero-stack-item">
                  {item.icon}
                  {item.name}
                </span>
              ))}
              <Link to="/industries" className="hero-stack-item more">
                <Plus />
                {HERO.moreLabel}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Section 2: Connect → Refine → Report → Grow ── */}
      <section className="cap-sec">
        <div className="wrap">
          <Reveal className="s-head">
            <h2 className="s-title">
              <span className="ink">From scattered data</span>
              <span className="blue">to clear growth</span>
            </h2>
            <p className="s-sub">
              Your numbers live in a dozen tools and exports: Shopify and Amazon, Stripe and HubSpot, Jira and Tally. DataDams brings them together in four simple steps.
            </p>
          </Reveal>

          <CapabilitiesGrid />

          <Reveal className="cap-foot" delay={0.1}>
            <Link to="/how-it-works" className="link">
              See how it works <ArrowRight />
            </Link>
            <Link to="/reports#demo" className="link">
              Try the sample report <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Section 3: What the reports show ── */}
      <section className="bento-sec">
        <div className="wrap">
          <Reveal className="s-head">
            <h2 className="s-title">
              <span className="ink">A report for every platform,</span>
              <span className="blue">one view of real profit</span>
            </h2>
            <p className="s-sub">
              Here is what it looks like for an online brand. Platforms show you sales. DataDams shows you what is left after returns, fees, shipping, ads and product costs.
            </p>
            <Link to="/reports" className="link s-action">
              Explore all reports <ArrowRight />
            </Link>
          </Reveal>

          <DigestShowcase />
        </div>
      </section>

      {/* ── Section 4: Industries we serve ── */}
      <section className="bento-sec">
        <div className="wrap">
          <Reveal className="s-head">
            <h2 className="s-title">
              <span className="ink">Not just e-commerce.</span>
              <span className="blue">Built for your industry.</span>
            </h2>
            <p className="s-sub">
              The same method works wherever numbers are spread across tools. Each industry gets its own metrics, reports and AI summaries.
            </p>
            <Link to="/industries" className="link s-action">
              See all industries <ArrowRight />
            </Link>
          </Reveal>

          <IndustryCards />
        </div>
      </section>

      {/* ── Compact Closing CTA ── */}
      <Closing />
    </Page>
  )
}
