import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { SERVICE_ICONS } from '../lib/serviceIcons.js'
import Picture from './Picture.jsx'
import { Stagger } from './motion.jsx'
import { item } from '../lib/anim.js'
import { SERVICES } from '../data/company.js'

/* One card per service, linking to /services/<slug>.
   Pass `exclude` to hide the current service ("other services"). */
export default function ServiceCards({ exclude }) {
  const list = SERVICES.filter((s) => s.slug !== exclude)
  return (
    <Stagger className={`svc-grid-cards ind-grid n${list.length}`} gap={0.06}>
      {list.map((s) => {
        const Icon = SERVICE_ICONS[s.icon]
        return (
          <motion.div key={s.slug} variants={item}>
            <Link to={`/services/${s.slug}`} className="svc-card ind-card srv-card">
              <div>
                <Picture name={`service-${s.slug}`} alt="" className="card-thumb" />
                <span className="srv-ico" aria-hidden="true"><Icon /></span>
                <h2>{s.name}</h2>
                <p>{s.short}</p>
                <ul className="svc-pts">
                  {s.deliver.slice(0, 4).map((d) => <li key={d.title}>{d.title}</li>)}
                </ul>
              </div>
              <span className="link">Learn more <ArrowRight /></span>
            </Link>
          </motion.div>
        )
      })}
    </Stagger>
  )
}
