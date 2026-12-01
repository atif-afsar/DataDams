import { motion } from 'motion/react'
import { STEPS } from '../data/content.js'

const EASE = [0.22, 1, 0.36, 1]
const ACCENT = '#2558ff'
const LINE = '#c6d1e6'
const inView = { once: true }

/* 01 Connect — four platforms feed one DataDams node */
function ConnectArt() {
  const src = [
    { y: 26, c: '#5E8E3E' },
    { y: 62, c: '#E88A00' },
    { y: 98, c: '#0866FF' },
    { y: 134, c: '#EA4335' },
  ]
  return (
    <svg viewBox="0 0 200 175" aria-hidden="true">
      {src.map((s, i) => (
        <g key={s.y}>
          <motion.path
            d={`M74 ${s.y + 8} C110 ${s.y + 8}, 112 87, 140 87`}
            fill="none" stroke={ACCENT} strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="3 3"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={inView}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.08 }}
          />
          <motion.g
            initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView}
            transition={{ duration: 0.5, ease: EASE, delay: 0.08 + i * 0.07 }}
          >
            <rect x="18" y={s.y} width="56" height="16" rx="5" fill="#fff" stroke={LINE} strokeWidth="1.1" />
            <circle cx="28" cy={s.y + 8} r="3.4" fill={s.c} />
            <rect x="36" y={s.y + 6} width="28" height="4" rx="2" fill="#dfe5f1" />
          </motion.g>
        </g>
      ))}
      <motion.g
        initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={inView}
        transition={{ duration: 0.55, ease: EASE, delay: 0.5 }} style={{ transformOrigin: '160px 87px' }}
      >
        <rect x="140" y="67" width="40" height="40" rx="10" fill="#eef3ff" stroke={ACCENT} strokeWidth="1.3" />
        <rect x="150" y="88" width="4.5" height="10" rx="1.5" fill={ACCENT} />
        <rect x="157.5" y="82" width="4.5" height="16" rx="1.5" fill={ACCENT} />
        <rect x="165" y="76" width="4.5" height="22" rx="1.5" fill={ACCENT} />
      </motion.g>
    </svg>
  )
}

/* 02 Refine — messy raw records pass the dam and come out clean and aligned */
function RefineArt() {
  const messy = [
    [22, 40, '#c9d2e4'], [44, 30, '#f2b8a8'], [30, 62, '#c9d2e4'], [58, 54, '#f5d38f'],
    [20, 88, '#f2b8a8'], [48, 80, '#c9d2e4'], [70, 96, '#c9d2e4'], [34, 112, '#f5d38f'],
    [60, 124, '#c9d2e4'], [24, 138, '#f2b8a8'], [50, 146, '#c9d2e4'], [74, 70, '#f2b8a8'],
  ]
  const clean = []
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) clean.push([132 + c * 18, 50 + r * 26])
  return (
    <svg viewBox="0 0 200 175" aria-hidden="true">
      {messy.map(([x, y, f], i) => (
        <motion.rect
          key={i} x={x - 5} y={y - 3.5} width={10 + (i % 3) * 3} height="7" rx="2" fill={f}
          transform={`rotate(${(i % 2 ? 1 : -1) * (6 + (i % 4) * 5)} ${x} ${y})`}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={inView}
          transition={{ duration: 0.4, delay: 0.05 + i * 0.03 }}
        />
      ))}
      {/* The dam */}
      <motion.g
        initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView}
        transition={{ duration: 0.55, ease: EASE, delay: 0.25 }}
      >
        <path d="M96 22 h14 l6 132 h-26 z" fill="#eef3ff" stroke={ACCENT} strokeWidth="1.3" />
        {[50, 80, 110].map((y) => (
          <line key={y} x1="94" x2="114" y1={y} y2={y} stroke={ACCENT} strokeOpacity="0.35" strokeWidth="1" />
        ))}
      </motion.g>
      {clean.map(([x, y], i) => (
        <motion.rect
          key={i} x={x - 7} y={y - 3.5} width="14" height="7" rx="2"
          fill={i % 3 === 2 ? ACCENT : '#9fb7ff'}
          initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView}
          transition={{ duration: 0.45, ease: EASE, delay: 0.5 + i * 0.03 }}
        />
      ))}
      <text x="48" y="168" textAnchor="middle" fontSize="9" fill="#8b95ab" fontFamily="Inter, sans-serif">raw</text>
      <text x="150" y="168" textAnchor="middle" fontSize="9" fill={ACCENT} fontFamily="Inter, sans-serif">refined</text>
    </svg>
  )
}

/* 03 Report — one report card with a row per platform */
function ReportArt() {
  const rows = [
    ['#5E8E3E', 92],
    ['#E88A00', 80],
    ['#0866FF', 58],
    ['#EA4335', 40],
  ]
  return (
    <svg viewBox="0 0 200 175" aria-hidden="true">
      <motion.g
        initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView}
        transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
      >
        <rect x="34" y="20" width="132" height="138" rx="10" fill="#fff" stroke={LINE} strokeWidth="1.2" />
        <rect x="46" y="32" width="54" height="6" rx="3" fill="#18223a" />
        <rect x="46" y="44" width="34" height="4" rx="2" fill="#dfe5f1" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={46 + i * 38} y="58" width="32" height="22" rx="5" fill={i === 2 ? '#eef3ff' : '#f6f8fc'} stroke={i === 2 ? ACCENT : 'none'} strokeWidth="1" />
            <rect x={51 + i * 38} y="63" width="14" height="3" rx="1.5" fill="#c3cce0" />
            <rect x={51 + i * 38} y="70" width="20" height="5" rx="2" fill={i === 2 ? ACCENT : '#7d8aa6'} />
          </g>
        ))}
      </motion.g>
      {rows.map(([c, w], i) => (
        <g key={c}>
          <circle cx="50" cy={98 + i * 14} r="3" fill={c} />
          <rect x="58" y={95 + i * 14} width="96" height="6" rx="3" fill="#eef1f7" />
          <motion.rect
            x="58" y={95 + i * 14} height="6" rx="3" fill={ACCENT} fillOpacity={0.35 + (3 - i) * 0.18}
            initial={{ width: 0 }} whileInView={{ width: w }} viewport={inView}
            transition={{ duration: 0.7, ease: EASE, delay: 0.35 + i * 0.08 }}
          />
        </g>
      ))}
    </svg>
  )
}

/* 04 Grow — profit trending up */
function GrowArt() {
  const line = 'M30 132 C52 128 62 116 82 114 S112 100 126 88 S154 62 170 40'
  return (
    <svg viewBox="0 0 200 175" aria-hidden="true">
      <defs>
        <linearGradient id="growFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.18" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[60, 96, 132].map((y) => (
        <line key={y} x1="26" x2="178" y1={y} y2={y} stroke="#e8edf8" strokeWidth="1" />
      ))}
      <line x1="26" x2="178" y1="150" y2="150" stroke={LINE} strokeWidth="1.2" />
      <motion.path
        d={`${line} L170 150 L30 150 Z`} fill="url(#growFill)"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={inView}
        transition={{ duration: 0.8, delay: 0.5 }}
      />
      <motion.path
        d={line} fill="none" stroke={ACCENT} strokeWidth="2.2" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={inView}
        transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
      />
      {[[30, 132], [82, 114], [126, 88]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill="#fff" stroke={ACCENT} strokeWidth="1.4" />
      ))}
      <motion.g
        initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={inView}
        transition={{ duration: 0.45, ease: EASE, delay: 1.1 }} style={{ transformOrigin: '170px 40px' }}
      >
        <circle cx="170" cy="40" r="11" fill={ACCENT} />
        <path d="M165.5 43 L170 37.5 L174.5 43 M170 37.5 V46" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
    </svg>
  )
}

const ARTS = [ConnectArt, RefineArt, ReportArt, GrowArt]

export default function CapabilitiesGrid() {
  return (
    <div className="cap-grid">
      {STEPS.map((item, i) => {
        const Art = ARTS[i]
        return (
          <motion.article
            key={item.code}
            className="cap-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.65, ease: EASE, delay: i * 0.08 }}
          >
            <div className="cap-code">STEP {item.code}</div>
            <div className="cap-art">
              <Art />
            </div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </motion.article>
        )
      })}
    </div>
  )
}
