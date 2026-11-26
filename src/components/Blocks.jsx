import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SERVICES, MARKETS } from '../data/content.js'
import { SplitText, Magnetic, Reveal } from './motion.jsx'
import { EASE } from '../lib/anim.js'

/* ── Services as an editorial index. Rows flood with ink on hover. ── */
export function ServiceIndex() {
  return (
    <ul className="sidx">
      {SERVICES.map((s, i) => (
        <Reveal as="li" key={s.id} delay={i * 0.05}>
          <Link to={`/services#${s.id}`} className="sidx-row">
            <span className="sidx-no num">0{i + 1}</span>
            <span className="sidx-title">{s.title}</span>
            <span className="sidx-line">{s.line}</span>
            <span className="sidx-go"><ArrowUpRight /></span>
          </Link>
        </Reveal>
      ))}
    </ul>
  )
}

/* ── 3D tilt that follows the pointer, plus scroll-in scale ── */
export function Tilt({ children, className = '' }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 18 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  const lift = useTransform(scrollYProgress, [0, 1], [12, 0])
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => { mx.set(0); my.set(0) }
  return (
    <div className={`tilt ${className}`} ref={ref} onMouseMove={move} onMouseLeave={leave}>
      <motion.div style={{ rotateX: rx, rotateY: ry, scale, y: lift }} className="tilt-in">
        {children}
      </motion.div>
    </div>
  )
}

/* ── Minimal product preview (concept) ── */
const RANGES = {
  '7D': { k: ['₹10.8L', '1,962', '₹551', '3.4×'], d: 'M0 90 C50 84 80 70 120 74 S190 56 240 60 S320 36 360 44 S430 26 480 20' },
  '30D': { k: ['₹46.3L', '8,420', '₹550', '3.1×'], d: 'M0 100 C40 92 60 96 96 80 S150 82 190 66 S250 74 290 50 S350 58 390 34 S450 40 480 16' },
  '90D': { k: ['₹1.32Cr', '24,180', '₹546', '2.9×'], d: 'M0 104 C60 98 90 80 140 84 S210 66 250 70 S320 46 370 52 S440 26 480 24' },
}
export function ProductPreview() {
  const [r, setR] = useState('30D')
  const d = RANGES[r]
  return (
    <figure className="pp">
      <div className="pp-bar">
        <span className="pp-dots"><i /><i /><i /></span>
        <span className="pp-url">app.datadams · Overview</span>
        <span className="tag live"><span className="dot" />Synced 12m ago</span>
      </div>
      <div className="pp-body">
        <div className="pp-head">
          <div><h4>Overview</h4><p>All channels · INR</p></div>
          <div className="seg" role="group" aria-label="Date range">
            {Object.keys(RANGES).map((k) => (
              <button key={k} aria-pressed={k === r} onClick={() => setR(k)}>
                {k === r && <motion.span layoutId="seg" className="seg-on" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                <span>{k}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="pp-kpis">
          {['Net sales', 'Orders', 'Avg. order', 'ROAS'].map((l, i) => (
            <div key={l}><small>{l}</small>
              <motion.b key={r + i} className="num" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: i * 0.04 }}>{d.k[i]}</motion.b>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 480 120" preserveAspectRatio="none" className="pp-chart" aria-hidden="true">
          <defs><linearGradient id="ppg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2D5BFF" stopOpacity=".16" /><stop offset="1" stopColor="#2D5BFF" stopOpacity="0" /></linearGradient></defs>
          {[30, 60, 90].map((y) => <line key={y} x1="0" x2="480" y1={y} y2={y} stroke="#EDEDE8" />)}
          <motion.path animate={{ d: `${d.d} L480 120 L0 120Z` }} transition={{ duration: 0.8, ease: EASE }} fill="url(#ppg)" />
          <motion.path animate={{ d: d.d }} transition={{ duration: 0.8, ease: EASE }} fill="none" stroke="#2D5BFF" strokeWidth="2" />
        </svg>
        <div className="pp-ask"><span>✦</span>Which campaigns had the lowest ROAS last month?</div>
      </div>
      <figcaption>Concept preview. Sample data, not customer results.</figcaption>
    </figure>
  )
}

/* ── Four live clocks ── */
function time(tz) {
  try { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date()) } catch { return '--:--' }
}
export function Clocks() {
  const [, tick] = useState(0)
  useEffect(() => { const id = setInterval(() => tick((n) => n + 1), 20000); return () => clearInterval(id) }, [])
  return (
    <ul className="clocks">
      {MARKETS.map((m, i) => (
        <Reveal as="li" key={m.name} delay={i * 0.08} className="clock">
          <span className="clock-t num">{time(m.tz)}</span>
          <span className="clock-n">{m.name}</span>
          <span className="clock-f">{m.focus}</span>
        </Reveal>
      ))}
    </ul>
  )
}

/* ── Closing call to action ── */
export function Closing({
  title = 'Let’s make your numbers *agree.*',
  text = 'Start with a free data audit. One short call, a written list of gaps and quick wins. No obligation.',
  cta = 'Book a free data audit',
  to = '/contact',
}) {
  return (
    <section className="sec closing">
      <div className="wrap">
        <SplitText as="h2" className="h1 closing-t" text={title} />
        <Reveal className="closing-row" delay={0.2}>
          <p className="lede">{text}</p>
          <Magnetic strength={0.35}>
            <Link to={to} className="btn btn-ink closing-btn">{cta}<ArrowRight /></Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  )
}
