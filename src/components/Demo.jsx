import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Counter } from './motion.jsx'
import { EASE } from '../lib/anim.js'
import { SAMPLE } from '../data/content.js'

const TABS = ['Refine the data', 'Get the report']

const ROWS = [
  ['2026-11-03', 'KRT-BLU-M', '1,299.00', 'Amazon'],
  ['2026-11-04', 'KRT-BLU-M', '1,299.00', 'Amazon'],
  ['2026-11-04', 'TEE-WHT-L', '899.00', 'Shopify'],
  ['2026-11-05', 'TEE-WHT-L', '899.00', 'Shopify'],
]

function Clean() {
  const [done, setDone] = useState(false)
  return (
    <div className="dm-clean">
      <div className="dm-raw">
        <p className="dm-cap">Raw · the same orders, exported three different ways</p>
        <pre>{`"PurchaseDate": "2026-11-03T09:14:22Z"
"sku": "KRT-BLU-M "   "Amount": "1299.00"

04/11/26   | krt-blu-m | Rs 1,299 | amzn
4 Nov      | Tee-WHT-L | ₹899.0   | SHOPIFY
2026-11-05 | TEE WHT L | 899      | shopify.in`}</pre>
      </div>
      <div className="dm-out">
        <div className="dm-out-h">
          <p className="dm-cap">Refined · one clean table</p>
          <button className="btn btn-ink btn-sm" onClick={() => setDone((d) => !d)}>{done ? 'Reset' : 'Refine it'}</button>
        </div>
        <table className="dm-table">
          <thead><tr><th>Date</th><th>SKU</th><th>Price ₹</th><th>Channel</th></tr></thead>
          <tbody>
            {done ? ROWS.map((r, i) => (
              <motion.tr key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: EASE, delay: i * 0.12 }}>
                {r.map((c, j) => <td key={j}>{c}</td>)}
              </motion.tr>
            )) : <tr><td colSpan={4} className="dm-empty">Press “Refine it”.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Report() {
  const ch = SAMPLE.channelProfit
  const max = Math.max(...ch.map(([, v]) => Math.abs(v)))
  const money = (v) => `${v < 0 ? '−' : ''}₹${Math.abs(v).toFixed(2).replace(/0$/, '')}L`
  return (
    <div>
      <div className="dm-kpis">
        <div><b><Counter to={46.3} decimals={1} prefix="₹" suffix="L" duration={1.2} /></b><span>Net sales</span></div>
        <div><b><Counter to={14.9} decimals={1} prefix="₹" suffix="L" duration={1.2} /></b><span>Ad spend</span></div>
        <div><b><Counter to={4.58} decimals={2} prefix="₹" suffix="L" duration={1.2} /></b><span>Real profit</span></div>
        <div><b><Counter to={9.9} decimals={1} suffix="%" duration={1.2} /></b><span>Profit margin</span></div>
      </div>
      <p className="dm-cap">Profit by sales channel, after returns, fees, shipping and ads</p>
      <div className="dm-bars">
        {ch.map(([n, v], i) => (
          <div key={n} className="dm-bar">
            <span>{n}</span>
            <div><motion.i className={v < 0 ? 'neg' : ''} initial={{ width: 0 }} animate={{ width: `${Math.max((Math.abs(v) / max) * 100, 4)}%` }} transition={{ duration: 1.1, ease: EASE, delay: 0.1 + i * 0.08 }} /></div>
            <b className={v < 0 ? 'neg' : ''}>{money(v)}</b>
          </div>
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
    const n = (i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length
    setTab(n); refs.current[n]?.focus()
  }
  return (
    <div className="dm">
      <div className="dm-tabs" role="tablist" aria-label="Sample report demo">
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
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="note">Sample data. For clients, every number comes from their own connected platforms.</p>
    </div>
  )
}
