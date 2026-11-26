import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV, CONTACT_EMAIL } from '../data/content.js'
import { startLenis, stopLenis } from '../lib/lenis.js'

const EASE = [0.22, 1, 0.36, 1]
const MENU = [{ to: '/', label: 'Home' }, ...NAV, { to: '/contact', label: 'Contact' }]

export default function Header() {
  const { pathname } = useLocation()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [hover, setHover] = useState(null)
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname // navigating closes the menu automatically

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(y > 20)
    if (y > 240 && y > prev + 2) setHidden(true)
    else if (y < prev - 2 || y <= 240) setHidden(false)
  })

  useEffect(() => {
    if (!open) return
    stopLenis()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') setOpenOn(null) }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      startLenis()
    }
  }, [open])

  return (
    <>
      <motion.header
        className={`hdr ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}
        animate={{ y: hidden && !open ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="wrap hdr-in">
          <Link to="/" aria-label="DataDams home" className="hdr-logo"><Logo /></Link>

          <nav className="hdr-nav" aria-label="Primary" onMouseLeave={() => setHover(null)}>
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className="hdr-link" onMouseEnter={() => setHover(n.to)}>
                {({ isActive }) => (
                  <>
                    {hover === n.to && (
                      <motion.span layoutId="navpill" className="hdr-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                    )}
                    <span className="hdr-txt">{n.label}</span>
                    {isActive && <motion.span layoutId="navdot" className="hdr-dot" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hdr-end">
            <Link to="/contact" className="btn btn-ink btn-sm hdr-cta">Let’s talk</Link>
            <button
              className="hdr-menu"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpenOn(open ? null : pathname)}
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <span className={`burger ${open ? 'x' : ''}`} aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="wrap menu-nav" aria-label="Mobile">
              {MENU.map((n, i) => (
                <div className="menu-row" key={n.to}>
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.05 }}
                  >
                    <Link to={n.to} className={`menu-link ${pathname === n.to ? 'on' : ''}`}>
                      <span className="menu-no">0{i + 1}</span>{n.label}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              className="wrap menu-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
            >
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}<ArrowUpRight /></a>
              <span>India · USA · UK · UAE</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
