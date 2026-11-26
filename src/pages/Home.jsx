import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import Page from '../components/Page.jsx'
import FlowField from '../components/FlowField.jsx'
import Story from '../components/Story.jsx'
import { SplitText, ScrollWords, Reveal, Magnetic, Marquee, Stagger, Line } from '../components/motion.jsx'
import { item, EASE } from '../lib/anim.js'
import { ServiceIndex, Tilt, ProductPreview, Clocks, Closing } from '../components/Blocks.jsx'
import { HERO, STATEMENT, TECH, QUESTIONS, PRINCIPLES, START } from '../data/content.js'
import { scrollToTarget } from '../lib/lenis.js'
import usePageMeta from '../hooks/usePageMeta.js'

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, -80])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section className="hero" ref={ref}>
      <motion.div className="wrap hero-top" style={{ y, opacity: fade }}>
        <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
          {HERO.eyebrow}
        </motion.p>
        <SplitText as="h1" className="display hero-title" text={`${HERO.title.join(' ')} *${HERO.accent}*`} onMount delay={0.55} stagger={0.08} />
        <div className="hero-row">
          <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 1, ease: EASE }}>
            {HERO.sub}
          </motion.p>
          <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1, ease: EASE }}>
            <Magnetic><Link to="/contact" className="btn btn-ink">{HERO.primary}<ArrowRight /></Link></Magnetic>
            <button className="btn btn-line" onClick={() => scrollToTarget('#how', { offset: 0 })}>{HERO.secondary}<ArrowDown /></button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div className="hero-flow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1.6 }}>
        <FlowField />
        <span className="flow-cap l">Scattered sources</span>
        <span className="flow-cap m">DataDams</span>
        <span className="flow-cap r">One clean layer</span>
      </motion.div>
    </section>
  )
}

export default function Home() {
  usePageMeta(null, 'DataDams connects the tools your business runs on, makes every number reconcile, and puts the answers one question away.')

  return (
    <Page>
      <Hero />

      <section className="ticker" aria-label="Technologies we work with">
        <Marquee items={TECH} />
      </section>

      <section className="sec statement">
        <div className="wrap">
          <p className="label">The problem</p>
          <ScrollWords className="statement-t" text={STATEMENT} />
        </div>
      </section>

      <Story />

      <section className="sec">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Six ways we make data *useful.*" />
            <Reveal><p className="lede">From the first pipeline to an assistant that answers from your own numbers. Hire us for one piece, or the whole thing.</p></Reveal>
          </div>
          <ServiceIndex />
          <Reveal className="more"><Link to="/services" className="link">All services in detail<ArrowRight /></Link></Reveal>
        </div>
      </section>

      <section className="sec commerce">
        <div className="wrap">
          <div className="head">
            <div>
              <Reveal><p className="label">Commerce Intelligence</p></Reveal>
              <SplitText className="h2" text="Every channel. / One honest *profit* number." />
            </div>
            <Reveal><p className="lede">For online sellers. We bring store, marketplace, ad, payment and shipping data into one governed view, so you finally know what you made.</p></Reveal>
          </div>
          <Tilt><ProductPreview /></Tilt>
          <div className="qs">
            <Reveal><p className="label">Answered in seconds</p></Reveal>
            <Stagger as="ul" className="qs-list">
              {QUESTIONS.map((q) => <motion.li key={q} variants={item}>{q}</motion.li>)}
            </Stagger>
            <Reveal><Link to="/solutions" className="btn btn-ink">Explore Commerce Intelligence<ArrowRight /></Link></Reveal>
          </div>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Trust is the *product.*" />
            <Reveal><p className="lede">One wrong profit figure costs a customer. So these four rules are not negotiable.</p></Reveal>
          </div>
          <Stagger className="pr-grid" gap={0.1}>
            {PRINCIPLES.map((p, i) => (
              <motion.div key={p.title} className="pr" variants={item}>
                <span className="num pr-no">0{i + 1}</span>
                <h3 className="h3">{p.title}</h3>
                <p>{p.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="Four markets. One team. *Your* hours." />
            <Reveal><p className="lede">We work across time zones, so your questions get answered during your business day.</p></Reveal>
          </div>
          <Clocks />
        </div>
      </section>

      <section className="sec rule">
        <div className="wrap">
          <div className="head">
            <SplitText className="h2" text="How we *start.*" />
            <Reveal><p className="lede">Small first step. Clear scope. No surprises.</p></Reveal>
          </div>
          <ol className="start">
            {START.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08}>
                <Line delay={i * 0.1} />
                <span className="num start-no">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Closing />
    </Page>
  )
}
