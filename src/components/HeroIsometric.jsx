import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { SAMPLE } from '../data/content.js'

const EASE = [0.22, 1, 0.36, 1]

const PLATFORMS = [
  { id: 'shopify', name: 'Shopify', tag: 'Your store', color: '#7be05b', y: 69 },
  { id: 'amazon', name: 'Amazon', tag: 'Marketplace', color: '#ffb03a', y: 131 },
  { id: 'meta', name: 'Meta Ads', tag: 'Facebook & Instagram', color: '#6ea8ff', y: 193 },
  { id: 'google', name: 'Google Ads', tag: 'Search & Shopping', color: '#ff7b6b', y: 255 },
]

export default function HeroIsometric() {
  const ref = useRef(null)
  const [active, setActive] = useState(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 20 })
  const ty = useSpring(useTransform(my, [-0.5, 0.5], [-5, 5]), { stiffness: 120, damping: 20 })

  const handleMove = (e) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const report = SAMPLE.platforms[active] || SAMPLE.platforms.all

  return (
    <div
      ref={ref}
      className="hflow-stage"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label="Diagram: your store, marketplace and ad platforms connect to DataDams, which refines the data into a report for each platform"
    >
      <motion.div className="hflow-board" style={{ x: tx, y: ty }}>
        {/* Desktop Horizontal SVG Animated Connector Pipes */}
        <svg className="hflow-lines" viewBox="0 0 560 324" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#689eff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2558ff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="outBeam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7eb0ff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          <circle cx="228" cy="162" r="78" fill="url(#hubGlow)" />

          {PLATFORMS.map((p, idx) => {
            const isSel = active === p.id
            const dimmed = active && !isSel
            const path = `M 162 ${p.y} C 188 ${p.y}, 188 162, 224 162`
            return (
              <g key={p.id}>
                <motion.path
                  d={path}
                  fill="none"
                  stroke={isSel ? p.color : 'rgba(195, 218, 255, 0.36)'}
                  strokeWidth={isSel ? '2.2' : '1.4'}
                  strokeOpacity={dimmed ? 0.2 : 1}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: EASE, delay: 0.2 + idx * 0.08 }}
                />
                <circle r={isSel ? '3.4' : '2.4'} fill={p.color} opacity={dimmed ? 0.25 : 0.95}>
                  <animateMotion dur={`${2.4 + idx * 0.25}s`} repeatCount="indefinite" path={path} />
                </circle>
              </g>
            )
          })}

          {[116, 162, 208].map((targetY, idx) => {
            const outPath = `M 250 162 C 276 162, 276 ${targetY}, 302 ${targetY}`
            return (
              <g key={targetY}>
                <motion.path
                  d={outPath}
                  fill="none"
                  stroke="url(#outBeam)"
                  strokeWidth={idx === 1 ? '2.2' : '1.4'}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.55 + idx * 0.08 }}
                />
                <circle r="2.6" fill="#ffffff">
                  <animateMotion dur={`${2 + idx * 0.3}s`} repeatCount="indefinite" path={outPath} />
                </circle>
              </g>
            )
          })}
        </svg>

        {/* Incoming Platform Cards */}
        <div className="hflow-sources">
          {PLATFORMS.map((p, i) => {
            const isSel = active === p.id
            return (
              <motion.button
                key={p.id}
                type="button"
                className={`hflow-src ${isSel ? 'on' : ''}`}
                onMouseEnter={() => setActive(p.id)}
                onFocus={() => setActive(p.id)}
                onClick={() => setActive(isSel ? null : p.id)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, ease: EASE, delay: 0.1 + i * 0.07 }}
              >
                <span className="hflow-src-dot" style={{ background: p.color }} />
                <span className="hflow-src-txt">
                  <b>{p.name}</b>
                  <small>{p.tag}</small>
                </span>
              </motion.button>
            )
          })}
        </div>

        {/* Mobile Vertical Converging Connector (visible <= 720px) */}
        <svg className="hflow-vlines" viewBox="0 0 300 44" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 75 0 C 75 24, 146 18, 146 44" fill="none" stroke="rgba(195,218,255,0.45)" strokeWidth="1.6" />
          <path d="M 225 0 C 225 24, 154 18, 154 44" fill="none" stroke="rgba(195,218,255,0.45)" strokeWidth="1.6" />
          <circle r="2.8" fill="#7be05b">
            <animateMotion dur="2s" repeatCount="indefinite" path="M 75 0 C 75 24, 146 18, 146 44" />
          </circle>
          <circle r="2.8" fill="#6ea8ff">
            <animateMotion dur="2.3s" repeatCount="indefinite" path="M 225 0 C 225 24, 154 18, 154 44" />
          </circle>
        </svg>

        {/* Center Node: DataDams refines the raw data */}
        <motion.div
          className="hflow-hub"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
        >
          <div className="hflow-hub-ring" aria-hidden="true" />
          <div className="hflow-hub-box">
            <span className="hflow-hub-mark">D</span>
            <div className="hflow-hub-copy">
              <b>DataDams</b>
              <small>Refines data</small>
            </div>
          </div>
        </motion.div>

        {/* Mobile Vertical Outgoing Beam (visible <= 720px) */}
        <svg className="hflow-vlines hflow-vlines-out" viewBox="0 0 300 32" preserveAspectRatio="none" aria-hidden="true">
          <line x1="150" y1="0" x2="150" y2="32" stroke="rgba(145,190,255,0.85)" strokeWidth="2.2" />
          <circle r="3" fill="#ffffff">
            <animateMotion dur="1.5s" repeatCount="indefinite" path="M 150 0 L 150 32" />
          </circle>
        </svg>

        {/* Output Node: the report for the selected platform (or all platforms) */}
        <motion.div
          className="hflow-report"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.4 }}
        >
          <div className="hflow-rep-top">
            <span className="hflow-rep-badge">{active ? 'PLATFORM REPORT' : 'COMBINED REPORT'}</span>
            <span className="hflow-rep-pill">Sample</span>
          </div>

          <div className="hflow-rep-title">
            {report.name}
          </div>
          <p className="hflow-rep-sub">
            {report.note}
          </p>

          <svg viewBox="0 0 180 44" className="hflow-spark" aria-hidden="true">
            <defs>
              <linearGradient id="hSparkFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6ea8ff" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#6ea8ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 36 C25 32 45 28 70 24 C95 20 115 26 140 14 C155 8 168 6 180 4 L180 44 L0 44 Z"
              fill="url(#hSparkFill)"
            />
            <motion.path
              d="M0 36 C25 32 45 28 70 24 C95 20 115 26 140 14 C155 8 168 6 180 4"
              fill="none"
              stroke="#9cc4ff"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 0.55 }}
            />
          </svg>

          <div className="hflow-rows">
            {report.rows.map(([label, value], i) => (
              <motion.div
                key={`${active}-${label}`}
                className={`hflow-row ${i === report.rows.length - 1 ? 'key' : ''}`}
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: EASE, delay: i * 0.05 }}
              >
                <span>{label}</span>
                <b>{value}</b>
              </motion.div>
            ))}
          </div>

          <div className="hflow-rep-foot">
            <span className="hpill-dot" />
            <span>Hover a platform to see its report</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
