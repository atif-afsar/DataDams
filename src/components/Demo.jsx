import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Counter } from './motion.jsx'
import { EASE } from '../lib/anim.js'

const TABS = ['Clean', 'Report', 'Ask']

const ROWS = [
  ['2026-11-03', 'KRT-BLU-M', '1,299.00', 'Amazon'],
  ['2026-11-04', 'KRT-BLU-M', '1,299.00', 'Amazon'],
  ['2026-11-04', 'TEE-WHT-L', '899.00', 'Shopify'],
  ['2026-11-05', 'TEE-WHT-L', '899.00', 'Shopify'],
]

const QA = [
  { q: 'Which channel is losing money?', a: 'Myntra. It sold ₹6.2L but ended at −₹0.12L after returns, fees and ads. Flipkart is next, at a 4% margin.', s: 'Contribution margin · 30 days · INR' },
  { q: 'Who are my repeat customers?', a: '27% of customers ordered twice or more, and they bring 41% of revenue. Most first bought on Shopify.', s: 'Customer cohorts · 90 days' },
  { q: 'What should I do this week?', a: 'Pause Myntra ads for two weeks, send repeat Shopify buyers a bundle offer, and review Flipkart fees on your three lowest-margin products.', s: 'Margin, cohort and ad-spend metrics' },
]

function Clean() {
  const [done, setDone] = useState(false)
  return (
    <div className="dm-clean">
      <div className="dm-raw">
        <p className="dm-cap">Before · three formats</p>
        <pre>{`"PurchaseDate": "2026-11-03T09:14:22Z"
"sku": "KRT-BLU-M "   "Amount": "1299.00"

04/11/26   | krt-blu-m | Rs 1,299 | amzn
4 Nov      | Tee-WHT-L | ₹899.0   | SHOPIFY
2026-11-05 | TEE WHT L | 899      | shopify.in`}</pre>
      </div>
      <div className="dm-out">
        <div className="dm-out-h">
          <p className="dm-cap">After · one table</p>
          <button className="btn btn-ink btn-sm" onClick={() => setDone((d) => !d)}>{done ? 'Reset' : 'Clean it'}</button>
        </div>
        <table className="dm-table">
          <thead><tr><th>Date</th><th>SKU</th><th>Price ₹</th><th>Channel</th></tr></thead>
          <tbody>
            {done ? ROWS.map((r, i) => (
              <motion.tr key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: EASE, delay: i * 0.12 }}>
                {r.map((c, j) => <td key={j}>{c}</td>)}
              </motion.tr>
            )) : <tr><td colSpan={4} className="dm-empty">Press “Clean it”.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Report() {
  const bars = [['Shopify', 100, '₹2.30L'], ['Amazon', 88, '₹2.02L'], ['Flipkart', 17, '₹0.38L'], ['Myntra', 6, '−₹0.12L']]
  return (
    <div>
      <div className="dm-kpis">
        <div><b><Counter to={46.3} decimals={1} prefix="₹" suffix="L" duration={1.2} /></b><span>Revenue</span></div>
        <div><b><Counter to={4.58} decimals={2} prefix="₹" suffix="L" duration={1.2} /></b><span>Net profit</span></div>
        <div><b><Counter to={9.9} decimals={1} suffix="%" duration={1.2} /></b><span>Margin</span></div>
        <div><b><Counter to={27} suffix="%" duration={1.2} /></b><span>Repeat customers</span></div>
      </div>
      <p className="dm-cap">Profit by channel, after returns, fees and ads</p>
      <div className="dm-bars">
        {bars.map(([n, w, v], i) => (
          <div key={n} className="dm-bar">
            <span>{n}</span>
            <div><motion.i className={v.startsWith('−') ? 'neg' : ''} initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 1.1, ease: EASE, delay: 0.1 + i * 0.08 }} /></div>
            <b className={v.startsWith('−') ? 'neg' : ''}>{v}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

function Ask() {
  const [msgs, setMsgs] = useState([])
  const [busy, setBusy] = useState(false)
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const ask = (i) => {
    if (busy) return
    setBusy(true)
    setMsgs((m) => [...m, { me: true, t: QA[i].q }, { t: '', s: '' }])
    const full = QA[i].a
    let k = 0
    const type = () => {
      k += 2
      setMsgs((m) => { const c = [...m]; c[c.length - 1] = { t: full.slice(0, k), s: k >= full.length ? QA[i].s : '' }; return c })
      if (k < full.length) timers.current.push(setTimeout(type, 16)); else setBusy(false)
    }
    timers.current.push(setTimeout(type, 600))
  }
  const asked = msgs.filter((m) => m.me).map((m) => m.t)
  return (
    <div className="dm-ask">
      <div className="dm-chat" aria-live="polite">
        {msgs.length === 0 && <p className="dm-empty">Pick a question below.</p>}
        {msgs.map((m, i) => (
          <motion.div key={i} className={`bub ${m.me ? 'me' : 'ai'}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
            {m.t || <span className="dots"><i /><i /><i /></span>}
            {m.s && <small>{m.s}</small>}
          </motion.div>
        ))}
      </div>
      <div className="dm-qs">
        {QA.map((x, i) => (
          <button key={i} disabled={busy || asked.includes(x.q)} onClick={() => ask(i)}>{x.q}</button>
        ))}
      </div>
    </div>
  )
}

export default function Demo() {
  const [tab, setTab] = useState(0)
  const refs = useRef([])
  const key = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const n = (i + (e.key === 'ArrowRight' ? 1 : 2)) % 3
    setTab(n); refs.current[n]?.focus()
  }
  return (
    <div className="dm">
      <div className="dm-tabs" role="tablist" aria-label="Demo">
        {TABS.map((t, i) => (
          <button key={t} ref={(el) => (refs.current[i] = el)} role="tab" id={`dt-${i}`} aria-selected={tab === i} aria-controls={`dp-${i}`} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={(e) => key(e, i)}>
            <span className="num">0{i + 1}</span>{t}
            {tab === i && <motion.span layoutId="dmline" className="dm-line" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />}
          </button>
        ))}
      </div>
      <div className="dm-panel" role="tabpanel" id={`dp-${tab}`} aria-labelledby={`dt-${tab}`}>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: EASE }}>
            {tab === 0 && <Clean />}
            {tab === 1 && <Report />}
            {tab === 2 && <Ask />}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="note">Sample data. For clients, every number comes from their own connected sources.</p>
    </div>
  )
}
