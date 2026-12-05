import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import ServiceCards from '../components/ServiceCards.jsx'
import IndustryCards from '../components/IndustryCards.jsx'
import { SplitText, Reveal, Stagger } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { Closing } from '../components/Blocks.jsx'
import { PRINCIPLES } from '../data/content.js'
import Picture from '../components/Picture.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function About() {
  usePageMeta()
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>About DataDams</motion.p>
          <SplitText as="h1" className="h1" text="We help businesses *turn data into growth.*" onMount delay={0.05} />
          <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
            DataDams is a technology company offering data reporting, custom software development, AI automation and IT services. We work with online brands, SaaS companies and IT service firms.
          </motion.p>
        </div>
      </section>

      <section className="sec sm">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Why the name</span>
              <span className="blue">DataDams?</span>
            </h2>
          </div>
          <Picture name="about-dam" alt="A dam turning a scattered river into steady power, shown as flowing data" className="pic-banner" ratio="21 / 9" />
          <div className="duo">
            <Reveal className="duo-card">
              <span className="num">THE IDEA</span>
              <h3 className="h2">A dam turns a scattered river into power</h3>
              <p>A river on its own floods in one place and runs dry in another. A dam gathers it, controls it and turns it into steady, useful power. Business data is the same: spread across many tools, it causes confusion. Gathered and refined, it powers better decisions.</p>
            </Reveal>
            <Reveal className="duo-card" delay={0.08}>
              <span className="num">WHAT WE DO WITH IT</span>
              <h3 className="h2">Data first, then software and AI</h3>
              <p>We start by bringing your data together and making it trustworthy. On that foundation we build the software, automations and AI assistants your business needs, so every tool works from the same, correct numbers.</p>
              <Link to="/services" className="link">Explore our services<ArrowRight /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">The problem</span>
              <span className="blue">we solve</span>
            </h2>
          </div>
          <div className="duo">
            <Reveal className="duo-card">
              <span className="num">THE PROBLEM</span>
              <h3 className="h2">Too many tools, not enough clarity</h3>
              <p>Your store, billing, CRM, timesheets and ad accounts each show one piece of the picture. Numbers don’t agree, teams copy data by hand, and simple questions like “are we actually making money?” take days to answer.</p>
            </Reveal>
            <Reveal className="duo-card" delay={0.08}>
              <span className="num">OUR ANSWER</span>
              <h3 className="h2">One partner for data, software and AI</h3>
              <p>We connect your tools into one trusted source of truth, report on it clearly with AI summaries, build software where off-the-shelf tools fall short, and automate the manual work in between.</p>
              <Link to="/how-it-works" className="link">See how we work<ArrowRight /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="duo">
            <Reveal className="duo-card">
              <span className="num">OUR MISSION</span>
              <h3 className="h2">Make every business data-driven</h3>
              <p>Give growing businesses the clear numbers, smart software and AI automation that used to be available only to large companies with big tech teams.</p>
            </Reveal>
            <Reveal className="duo-card" delay={0.08}>
              <span className="num">OUR VISION</span>
              <h3 className="h2">Decisions made on facts, not guesswork</h3>
              <p>A world where every business owner can ask a simple question about their business and get a correct, clear answer in seconds.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">What we</span>
              <span className="blue">do</span>
            </h2>
          </div>
          <ServiceCards />
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">Who we</span>
              <span className="blue">work with</span>
            </h2>
          </div>
          <IndustryCards />
        </div>
      </section>

      <section className="sec sm rule">
        <div className="wrap">
          <div className="head">
            <h2 className="s-title">
              <span className="ink">What we</span>
              <span className="blue">stand for</span>
            </h2>
          </div>
          <Stagger className="pr-grid" gap={0.07}>
            {PRINCIPLES.map((b, i) => (
              <motion.div key={b.title} className="pr" variants={item}>
                <span className="num pr-no">0{i + 1}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <Closing />
    </Page>
  )
}
