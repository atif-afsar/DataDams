import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import Footer from './Footer.jsx'
import { scrollToTarget } from '../lib/lenis.js'

const CURTAIN = [0.76, 0, 0.24, 1]

/** Wraps every route: curtain transition in/out, content fade, footer. */
export default function Page({ children, footer = true }) {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => scrollToTarget(hash), 700)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <motion.div
        className="curtain"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.75, ease: CURTAIN, delay: 0.05 } }}
        style={{ originY: 0 }}
        aria-hidden="true"
      />
      <motion.div
        className="curtain"
        initial={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.55, ease: CURTAIN } }}
        style={{ originY: 1 }}
        aria-hidden="true"
      />
      <motion.main
        id="main"
        tabIndex={-1}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.35 } }}
        exit={{ opacity: 0, y: -20, transition: { duration: 0.4 } }}
      >
        {children}
      </motion.main>
      {footer && <Footer />}
    </>
  )
}
