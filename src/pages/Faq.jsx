import { motion } from 'motion/react'
import Page from '../components/Page.jsx'
import FaqList from '../components/FaqList.jsx'
import { SplitText } from '../components/motion.jsx'
import { EASE } from '../lib/anim.js'
import { Closing } from '../components/Blocks.jsx'
import { CONTACT_EMAIL } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Faq() {
  usePageMeta()
  return (
    <Page>
      <section className="phero">
        <div className="wrap">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>FAQ</motion.p>
          <SplitText as="h1" className="h1" text="Frequently asked *questions.*" onMount delay={0.05} />
          <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease: EASE }}>
            Straight answers about what we do, how we work, pricing and data safety. Can’t find your question? Email <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: '#fff', textDecoration: 'underline' }}>{CONTACT_EMAIL}</a>.
          </motion.p>
        </div>
      </section>
      <section className="sec sm">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <FaqList />
        </div>
      </section>
      <Closing titleLead="Still have" titleAccent="questions?" text="Book a free consultation and ask us anything. We reply within one working day." />
    </Page>
  )
}
