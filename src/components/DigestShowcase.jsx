import { motion } from 'motion/react'
import { Droplets, BarChart3 } from 'lucide-react'
import { SAMPLE, QUESTIONS } from '../data/content.js'

const EASE = [0.22, 1, 0.36, 1]
const fmt = (v) => {
  const a = Math.abs(v)
  const oneDp = a >= 1 && Math.abs(Math.round(a * 10) - a * 10) < 1e-9
  return `${v < 0 ? '−' : ''}₹${a.toFixed(oneDp ? 1 : 2).replace(/\.0$/, '')}L`
}

/* Build waterfall geometry: each cost bar hangs from the running total */
function waterfallRows() {
  const max = SAMPLE.waterfall[0].value
  let running = 0
  return SAMPLE.waterfall.map((s) => {
    let from, to
    if (s.kind === 'total') { from = 0; to = s.value; running = s.value }
    else if (s.kind === 'result') { from = 0; to = s.value }
    else { to = running; from = running + s.value; running = from }
    return { ...s, left: (from / max) * 100, width: ((to - from) / max) * 100 }
  })
}

const card = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -8% 0px' },
  transition: { duration: 0.65, ease: EASE, delay },
})

export default function DigestShowcase() {
  const rows = waterfallRows()
  const net = SAMPLE.waterfall[0].value + SAMPLE.waterfall[1].value
  const profit = SAMPLE.waterfall[SAMPLE.waterfall.length - 1].value
  const maxCh = Math.max(...SAMPLE.channelProfit.map(([, v]) => Math.abs(v)))
  const loser = SAMPLE.channelProfit.find(([, v]) => v < 0)

  return (
    <>
      <div className="bento-shell">
        {/* Card 1: Raw sales refined down to real profit */}
        <motion.div className="bcard" {...card()}>
          <div className="bcard-head">
            <span className="bcard-title"><Droplets />Where the money goes</span>
            <span className="tag blue">Combined</span>
          </div>
          <p className="bcard-lede">Platforms report gross sales. We refine it down to what you actually keep.</p>

          <div className="wf" role="img" aria-label={`Waterfall: gross sales ${fmt(rows[0].value)} minus returns, fees, shipping, ad spend and product cost leaves real profit of ${fmt(profit)}`}>
            {rows.map((r, i) => (
              <div key={r.label} className={`wf-row ${r.kind || 'cost'}`}>
                <span className="wf-l">{r.label}</span>
                <span className="wf-trk">
                  <motion.i
                    style={{ left: `${r.left}%` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${r.width}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.09 }}
                  />
                </span>
                <b className="wf-v num">{fmt(r.value)}</b>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Card 2: Profit by sales channel */}
        <motion.div className="bcard" {...card(0.1)}>
          <div className="bcard-head">
            <span className="bcard-title"><BarChart3 />Profit by sales channel</span>
            <span className="tag blue">Per platform</span>
          </div>

          <div className="bkpis">
            <div>
              <div className="bkpi-v num">{fmt(net)}</div>
              <div className="bkpi-l">Net sales, all channels</div>
            </div>
            <div>
              <div className="bkpi-v num">{fmt(profit)}</div>
              <div className="bkpi-l">Real profit after every cost</div>
            </div>
          </div>

          <div className="ch-bars">
            {SAMPLE.channelProfit.map(([name, v], i) => (
              <div key={name} className="ch-bar">
                <span>{name}</span>
                <div>
                  <motion.i
                    className={v < 0 ? 'neg' : ''}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max((Math.abs(v) / maxCh) * 100, 4)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.08 }}
                  />
                </div>
                <b className={`num ${v < 0 ? 'neg' : ''}`}>{fmt(v)}</b>
              </div>
            ))}
          </div>

          {loser && (
            <p className="ch-insight">
              <b>Finding:</b> {loser[0]} looks busy on sales but loses money once returns and fees are counted.
            </p>
          )}
        </motion.div>

        {/* Card 3: What every report answers */}
        <motion.aside className="digest-card" aria-label="Questions every report answers" {...card(0.16)}>
          <div className="digest-top">
            <h3>Every report answers</h3>
            <span className="tag blue">6 questions</span>
          </div>
          <div className="digest-list">
            {QUESTIONS.map((item, i) => (
              <div key={item.q} className="digest-item">
                <div className="digest-row">
                  <b><span className="digest-no num">0{i + 1}</span>{item.q}</b>
                </div>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>
      <p className="bento-note">Sample figures for illustration · {SAMPLE.label}. Client reports use their own connected data.</p>
    </>
  )
}
