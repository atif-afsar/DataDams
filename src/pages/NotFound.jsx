import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import { SplitText } from '../components/motion.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function NotFound() {
  usePageMeta()
  return (
    <Page footer={false}>
      <section className="phero nf">
        <div className="wrap">
          <SplitText as="h1" className="display" text="404" onMount delay={0.05} />
          <p className="lede">This page slipped past the dam. Let’s get you back to reconciled ground.</p>
          <div style={{ marginTop: 24 }}>
            <Link to="/" className="btn btn-ink">Back home<ArrowRight /></Link>
          </div>
        </div>
      </section>
    </Page>
  )
}
