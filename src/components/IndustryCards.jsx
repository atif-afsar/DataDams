import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Stagger } from './motion.jsx'
import { item } from '../lib/anim.js'
import { INDUSTRIES } from '../data/content.js'
import Picture from './Picture.jsx'

/* One card per industry, linking to /industries/<slug>.
   Pass `exclude` to hide the current industry (used for "other industries"). */
export default function IndustryCards({ exclude }) {
  const list = INDUSTRIES.filter((i) => i.slug !== exclude)
  return (
    <Stagger className={`svc-grid-cards ind-grid n${list.length}`} gap={0.06}>
      {list.map((ind, n) => (
        <motion.div key={ind.slug} variants={item}>
          <Link to={`/industries/${ind.slug}`} className="svc-card ind-card">
            <div>
              <Picture name={`industry-${ind.slug}`} alt="" className="card-thumb" />
              <div className="ind-top">
                <span className="num">0{n + 1}</span>
              </div>
              <h2>{ind.name}</h2>
              <p>{ind.short}</p>
              <ul className="svc-pts">
                {ind.reports.slice(0, 3).map((r) => <li key={r.title}>{r.title.replace(/ Report$/, '')}</li>)}
              </ul>
            </div>
            <span className="link">Explore {ind.name} reports <ArrowRight /></span>
          </Link>
        </motion.div>
      ))}
    </Stagger>
  )
}
