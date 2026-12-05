import { Plus } from 'lucide-react'
import { FAQ } from '../data/company.js'

/* Accessible FAQ accordion (native <details>, works without JavaScript) */
export default function FaqList({ limit }) {
  const list = limit ? FAQ.slice(0, limit) : FAQ
  return (
    <div className="faq">
      {list.map((f) => (
        <details key={f.q} className="faq-item">
          <summary>
            <span>{f.q}</span>
            <Plus aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}
