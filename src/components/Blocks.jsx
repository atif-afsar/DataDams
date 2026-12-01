import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Reveal } from './motion.jsx'
import { EASE } from '../lib/anim.js'

/* ── Signature Split CTA Button ── */
export function SplitButton({ to = '/contact', label = 'Get Your Free Data Check' }) {
  return (
    <Link to={to} className="btn-split">
      <span className="btn-split-txt">{label}</span>
      <span className="btn-split-ico" aria-hidden="true">
        <ArrowRight />
      </span>
    </Link>
  )
}

/* ── Subtle 3D tilt wrapper for preview showcase ── */
export function Tilt({ children, className = '' }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 150, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 20 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => { mx.set(0); my.set(0) }
  return (
    <div className={className} style={{ perspective: 1400 }} ref={ref} onMouseMove={move} onMouseLeave={leave}>
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
        {children}
      </motion.div>
    </div>
  )
}

/* ── Combined report preview (sample figures, clearly labelled) ── */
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
        <span className="pp-url">DataDams · Combined Report</span>
        <span className="tag blue">Sample Data</span>
      </div>
      <div className="pp-body">
        <div className="pp-head">
          <div><h4>Business Overview</h4><p>Sample brand · all platforms · INR</p></div>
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
          {['Net sales', 'Orders', 'Avg. order', 'Return on ads'].map((l, i) => (
            <div key={l}>
              <small>{l}</small>
              <motion.b
                key={r + i}
                className="num"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE, delay: i * 0.04 }}
              >
                {d.k[i]}
              </motion.b>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 480 120" preserveAspectRatio="none" className="pp-chart" aria-hidden="true">
          <defs>
            <linearGradient id="ppg" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#2558FF" stopOpacity=".18" />
              <stop offset="1" stopColor="#2558FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[30, 60, 90].map((y) => <line key={y} x1="0" x2="480" y1={y} y2={y} stroke="#E9EEF8" />)}
          <motion.path animate={{ d: `${d.d} L480 120 L0 120Z` }} transition={{ duration: 0.7, ease: EASE }} fill="url(#ppg)" />
          <motion.path animate={{ d: d.d }} transition={{ duration: 0.7, ease: EASE }} fill="none" stroke="#2558FF" strokeWidth="2.2" />
        </svg>
        <div className="pp-ask"><span>✦</span>Every number traces back to the platform it came from.</div>
      </div>
      <figcaption>Sample figures for illustration, not real client data.</figcaption>
    </figure>
  )
}

/* ── Compact Dark-Blue Closing Banner ── */
export function Closing({
  titleLead = 'Ready to see your',
  titleAccent = 'real numbers?',
  text = 'Tell us which platforms you sell and advertise on. We will check your data for free and show you what your reports will look like.',
  cta = 'Get Your Free Data Check',
  to = '/contact',
}) {
  return (
    <section className="closing-band">
      <div className="wrap">
        <Reveal className="closing-box">
          <div>
            <h2>{titleLead} <span>{titleAccent}</span></h2>
            <p>{text}</p>
          </div>
          <div className="closing-acts">
            <SplitButton to={to} label={cta} />
            <Link to="/how-it-works" className="hero-sec-link">
              See how it works <ArrowRight />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
