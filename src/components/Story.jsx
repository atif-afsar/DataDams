import { useLayoutEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useTransform } from 'motion/react'
import { STORY, SOURCES } from '../data/content.js'
import { Counter } from './motion.jsx'
import { EASE } from '../lib/anim.js'

/* Scattered layouts for the eight source chips, as fractions of the stage.
   Wide stages get a loose scatter; narrow (mobile) stages a jittered two-column
   layout so chips never collide. Positions are clamped inside the stage. */
const SCATTER_WIDE = [
  [0.18, 0.14, -7], [0.66, 0.12, 5], [0.36, 0.33, 3], [0.80, 0.32, -4],
  [0.20, 0.56, 6], [0.58, 0.54, -6], [0.80, 0.76, 4], [0.36, 0.80, -3],
]
const SCATTER_NARROW = [
  [0.28, 0.10, -4], [0.72, 0.17, 3], [0.30, 0.33, 3], [0.70, 0.42, -3],
  [0.26, 0.56, 4], [0.72, 0.66, -4], [0.30, 0.80, 3], [0.70, 0.90, -3],
]
const PAD = 14

function layout(step, box) {
  const { W, H, ws, h } = box
  const narrow = W < 520
  const bottom = narrow ? PAD : 40 // leave room for the caption on desktop
  const clampX = (cx, w) => Math.min(Math.max(cx, w / 2 + PAD), W - w / 2 - PAD)
  const clampY = (cy) => Math.min(Math.max(cy, h / 2 + PAD), H - h / 2 - bottom)

  if (step === 0) {
    const pts = narrow ? SCATTER_NARROW : SCATTER_WIDE
    return ws.map((w, i) => {
      const [fx, fy, r] = pts[i]
      return { x: clampX(fx * W, w) - w / 2, y: clampY(fy * H) - h / 2, rotate: r, opacity: 1, scale: 1 }
    })
  }
  if (step === 1) {
    // one left-aligned column, centred in the stage: the "clean layer"
    const maxW = Math.max(...ws)
    const gap = Math.max(4, Math.min(12, (H - PAD * 2 - bottom - ws.length * h) / (ws.length - 1)))
    const total = ws.length * h + (ws.length - 1) * gap
    const top = Math.max(PAD, (H - bottom + PAD - total) / 2)
    const left = (W - maxW - 26) / 2
    return ws.map((w, i) => ({ x: left, y: top + i * (h + gap), rotate: 0, opacity: 1, scale: 1 }))
  }
  return ws.map((w) => ({ x: W / 2 - w / 2, y: H / 2 - h / 2, rotate: 0, opacity: 0, scale: 0.6 }))
}

function Chips({ step }) {
  const refs = useRef([])
  const [box, setBox] = useState(null)

  useLayoutEffect(() => {
    // Measure the stage via our own parent: child effects run before the parent's ref is attached.
    const el = refs.current[0]?.parentElement
    if (!el) return
    const measure = () => {
      const ws = refs.current.map((c) => c?.offsetWidth || 120)
      setBox({ W: el.clientWidth, H: el.clientHeight, ws, h: refs.current[0]?.offsetHeight || 36 })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const targets = box ? layout(step, box) : null

  return SOURCES.map((s, i) => (
    <motion.div
      key={s.name}
      ref={(el) => (refs.current[i] = el)}
      className="schip"
      initial={false}
      animate={targets ? targets[i] : { opacity: 0 }}
      transition={{ duration: 1, ease: EASE, delay: step === 1 ? i * 0.035 : (7 - i) * 0.02 }}
    >
      <i style={{ background: s.color }} />
      <span>{s.name}</span>
      <motion.b
        aria-hidden="true"
        initial={false}
        animate={{ opacity: step === 1 ? 1 : 0, scale: step === 1 ? 1 : 0.4 }}
        transition={{ duration: 0.4, delay: step === 1 ? 0.5 + i * 0.04 : 0 }}
      >✓</motion.b>
    </motion.div>
  ))
}

function Report() {
  return (
    <motion.div className="srep" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }} transition={{ duration: 0.8, ease: EASE }}>
      <div className="srep-top">
        <div>
          <small>Profit · last 30 days</small>
          <b className="num"><Counter to={4.58} decimals={2} prefix="₹" suffix="L" /></b>
        </div>
        <span className="tag live"><span className="dot" />Reconciled</span>
      </div>
      <svg viewBox="0 0 400 140" className="srep-chart" preserveAspectRatio="none" aria-hidden="true">
        {[35, 70, 105].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#E7E7E2" strokeDasharray="2 5" />)}
        <motion.path
          d="M0 120 C40 112 60 98 90 100 S150 70 190 76 S250 44 290 50 S350 22 400 14"
          fill="none" stroke="#2D5BFF" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
        />
      </svg>
      <div className="srep-rows">
        {[['Shopify', 100, '₹2.30L'], ['Amazon', 88, '₹2.02L'], ['Flipkart', 17, '₹0.38L'], ['Myntra', 6, '−₹0.12L']].map(([n, w, v], i) => (
          <div key={n} className="srep-row">
            <span>{n}</span>
            <div className="srep-trk"><motion.i className={v.startsWith('−') ? 'neg' : ''} initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 1.2, ease: EASE, delay: 0.5 + i * 0.08 }} /></div>
            <b className={v.startsWith('−') ? 'neg' : ''}>{v}</b>
          </div>
        ))}
      </div>
      <p className="srep-note">Sample data</p>
    </motion.div>
  )
}

function Ask() {
  const answer = 'Myntra. It sold ₹6.2L but ended at −₹0.12L after returns, fees and ads. Flipkart is next, at a 4% margin.'
  return (
    <motion.div className="sask" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }} transition={{ duration: 0.8, ease: EASE }}>
      <motion.div className="bub me" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6, ease: EASE }}>
        Which channel is losing money?
      </motion.div>
      <motion.div className="bub ai" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6, ease: EASE }}>
        <motion.span initial="h" animate="s" variants={{ h: {}, s: { transition: { staggerChildren: 0.025, delayChildren: 1.1 } } }}>
          {answer.split(' ').map((w, i) => (
            <motion.span key={i} variants={{ h: { opacity: 0 }, s: { opacity: 1 } }}>{w} </motion.span>
          ))}
        </motion.span>
        <motion.small initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}>
          Contribution margin · last 30 days · INR · synced 12 min ago
        </motion.small>
      </motion.div>
    </motion.div>
  )
}

export default function Story() {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const next = Math.min(STORY.length - 1, Math.max(0, Math.floor(p * STORY.length)))
    setStep((cur) => (cur === next ? cur : next))
  })
  const s = STORY[step]

  return (
    <section ref={ref} className="story" id="how" style={{ '--steps': STORY.length }}>
      <div className="story-pin">
        <div className="wrap story-grid">
          <div className="story-copy">
            <p className="label">How it works</p>
            <ol className="story-steps" aria-label="Steps">
              {STORY.map((x, i) => (
                <li key={x.key} className={i === step ? 'on' : i < step ? 'done' : ''}>
                  <span className="num">0{i + 1}</span>{x.label}
                </li>
              ))}
            </ol>
            <div className="story-text">
              <AnimatePresence mode="wait">
                <motion.div key={s.key} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.6, ease: EASE }}>
                  <h2 className="h2">{s.title}</h2>
                  <p className="lede">{s.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="story-bar"><motion.i style={{ scaleX: bar }} /></div>
          </div>

          <div className="story-stage" aria-hidden="true">
            <div className="stage-grid" />
            <Chips step={step} />
            <AnimatePresence mode="wait">
              {step === 2 && <Report key="r" />}
              {step === 3 && <Ask key="a" />}
            </AnimatePresence>
            <span className="stage-cap">{['Scattered sources', 'One clean layer', 'Report', 'Ask'][step]}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
