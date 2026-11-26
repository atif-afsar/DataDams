import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Page from '../components/Page.jsx'
import { SplitText } from '../components/motion.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function NotFound() {
  usePageMeta('Not found')
  return (
    <Page footer={false}>
      <section className="nf">
        <div className="wrap">
          <SplitText as="h1" className="display" text="404" onMount delay={0.5} />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
            <p className="lede">This page slipped past the dam. Let’s get you somewhere useful.</p>
            <Link to="/" className="btn btn-ink">Back home<ArrowRight /></Link>
          </motion.div>
        </div>
      </section>
    </Page>
  )
}
