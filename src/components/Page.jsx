import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import Footer from './Footer.jsx'
import { scrollToTarget } from '../lib/lenis.js'

const EASE = [0.22, 1, 0.36, 1]

/** Wraps every route with instant entry, subtle cross-fade, and compact footer. */
export default function Page({ children, footer = true }) {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => scrollToTarget(hash), 350)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <motion.main
        id="main"
        tabIndex={-1}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.4, ease: EASE } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
      >
        {children}
      </motion.main>
      {footer && <Footer />}
    </>
  )
}
