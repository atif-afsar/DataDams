import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Plus, BarChart3, CodeXml, Bot, Server } from 'lucide-react'
import Page from '../components/Page.jsx'
import HeroIsometric from '../components/HeroIsometric.jsx'
import CapabilitiesGrid from '../components/CapabilitiesGrid.jsx'
import DigestShowcase from '../components/DigestShowcase.jsx'
import IndustryCards from '../components/IndustryCards.jsx'
import ServiceCards from '../components/ServiceCards.jsx'
import FaqList from '../components/FaqList.jsx'
import Picture from '../components/Picture.jsx'
import { SplitButton, Closing } from '../components/Blocks.jsx'
import { Reveal, Stagger } from '../components/motion.jsx'
import { item } from '../lib/anim.js'
import { HERO } from '../data/content.js'
import { WHY, PROCESS } from '../data/company.js'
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
                <span className="hpill">{HERO.badges[1]}</span>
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
                <Link to="/services" className="hero-sec-link">
                  {HERO.secondary} <ArrowRight />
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

      {/* ── Section 2: What is DataDams, in plain words ── */}
      <section className="cap-sec">
        <div className="wrap intro-box">
          <Reveal>
            <p className="label" style={{ color: 'var(--accent)' }}>What is DataDams?</p>
            <p className="big" style={{ marginTop: 14 }}>
              Most businesses run on a dozen tools that don’t talk to each other. Numbers don’t match, work gets done by hand, and decisions get made on guesswork. <em>We fix that.</em>
            </p>
            <Picture name="home-intro" alt="Scattered business data flowing into one clear, organised system" className="pic-intro" ratio="4 / 3" />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="s-sub" style={{ marginTop: 0, marginBottom: 18 }}>DataDams is a technology company. We help businesses grow with data, software and AI, in four ways:</p>
            <ul className="intro-pts">
              <li><BarChart3 /><span><b>Data & GenAI Reports.</b> We connect your tools and give you clear reports, with AI that explains what changed and why.</span></li>
              <li><CodeXml /><span><b>Custom Software Development.</b> We build web apps, mobile apps, SaaS products and internal tools around how you work.</span></li>
              <li><Bot /><span><b>AI Automation.</b> We automate repetitive work with AI chatbots, document processing and connected workflows.</span></li>
              <li><Server /><span><b>IT Services.</b> We set up and look after your cloud, hosting and data, and provide developers when you need them.</span></li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Section 3: Services ── */}
      <section className="bento-sec">
        <div className="wrap">
          <Reveal className="s-head">
            <h2 className="s-title">
              <span className="ink">Our services</span>
              <span className="blue">use one, or combine them</span>
            </h2>
            <p className="s-sub">
              Each service works on its own. Together they give you one partner for your numbers, your software and your automation.
            </p>
            <Link to="/services" className="link s-action">
              All services <ArrowRight />
            </Link>
          </Reveal>
          <ServiceCards />
        </div>
      </section>

      {/* ── Section 4: Flagship product — Connect → Refine → Report → Grow ── */}
      <section className="cap-sec">
        <div className="wrap">
          <Reveal className="s-head">
            <h2 className="s-title">
              <span className="ink">Data & GenAI Reports:</span>
              <span className="blue">from scattered data to growth</span>
            </h2>
            <p className="s-sub">
              Your numbers live in many tools: Shopify and Amazon, Stripe and HubSpot, Jira and Tally. We bring them together in four simple steps.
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

      {/* ── Section 5: What the reports show ── */}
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

      {/* ── Section 6: Industries we serve ── */}
      <section className="bento-sec">
        <div className="wrap">
          <Reveal className="s-head">
            <h2 className="s-title">
              <span className="ink">Industries</span>
              <span className="blue">we know best</span>
            </h2>
            <p className="s-sub">
              We work with any business that runs on data, and we know these three especially well: what they measure, which tools they use, and what slows them down.
            </p>
            <Link to="/industries" className="link s-action">
              See all industries <ArrowRight />
            </Link>
          </Reveal>

          <IndustryCards />
        </div>
      </section>

      {/* ── Section 7: Why DataDams ── */}
      <section className="cap-sec">
        <div className="wrap">
          <Reveal className="s-head">
            <h2 className="s-title">
              <span className="ink">Why businesses</span>
              <span className="blue">choose DataDams</span>
            </h2>
          </Reveal>
          <Stagger className="mods" gap={0.05}>
            {WHY.map((w, i) => (
              <motion.div key={w.title} className="mod" variants={item}>
                <span className="num">0{i + 1}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── Section 8: How we work ── */}
      <section className="bento-sec">
        <div className="wrap">
          <Reveal className="s-head">
            <h2 className="s-title">
              <span className="ink">How we work,</span>
              <span className="blue">step by step</span>
            </h2>
            <p className="s-sub">Every project, big or small, follows the same five clear steps.</p>
            <Link to="/how-it-works" className="link s-action">
              How we work <ArrowRight />
            </Link>
          </Reveal>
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

      {/* ── Section 9: FAQ ── */}
      <section className="cap-sec">
        <div className="wrap">
          <Reveal className="s-head">
            <h2 className="s-title">
              <span className="ink">Questions</span>
              <span className="blue">we get asked</span>
            </h2>
            <Link to="/faq" className="link s-action">
              All FAQs <ArrowRight />
            </Link>
          </Reveal>
          <FaqList limit={5} />
        </div>
      </section>

      {/* ── Compact Closing CTA ── */}
      <Closing />
    </Page>
  )
}
