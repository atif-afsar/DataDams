import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV, CONTACT_EMAIL } from '../data/content.js'
import { startLenis, stopLenis } from '../lib/lenis.js'

const EASE = [0.22, 1, 0.36, 1]
const MENU = [{ to: '/', label: 'Home' }, ...NAV, { to: '/contact', label: 'Contact' }]

export default function Header() {
  const { pathname } = useLocation()
  const [solid, setSolid] = useState(false)
  const [hover, setHover] = useState(null)
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname

  useEffect(() => {
    const sync = () => {
      const hero = document.querySelector('.hero-wrap, .phero')
      if (hero) {
        setSolid(hero.getBoundingClientRect().bottom <= 92)
      } else {
        setSolid(true)
      }
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [pathname])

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
      <header className={`hdr ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}>
        <div className="wrap hdr-in">
          <div className="hdr-brand">
            <Link to="/" aria-label="DataDams home"><Logo /></Link>
          </div>

          <nav className="hdr-nav" aria-label="Primary" onMouseLeave={() => setHover(null)}>
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) => `hdr-link ${isActive ? 'active' : ''}`}
                onMouseEnter={() => setHover(n.to)}
              >
                {({ isActive }) => (
                  <>
                    {hover === n.to && (
                      <motion.span
                        layoutId="navpill"
                        className="hdr-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="hdr-txt">{n.label}</span>
                    {isActive && <motion.span layoutId="navdot" className="hdr-dot" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hdr-end">
            <Link to="/reports#demo" className="hdr-ghost">Sample Report</Link>
            <Link to="/contact" className="hdr-cta">Let’s Talk</Link>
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
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="wrap menu-nav" aria-label="Mobile">
              {MENU.map((n, i) => (
                <div className="menu-row" key={n.to}>
                  <motion.div
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '105%' }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.08 + i * 0.04 }}
                  >
                    <Link to={n.to} className={`menu-link ${pathname === n.to ? 'on' : ''}`}>
                      <span className="menu-no">0{i + 1}</span>{n.label}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <div className="wrap menu-foot">
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}<ArrowUpRight /></a>
              <span>Turn Data Into Growth</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
