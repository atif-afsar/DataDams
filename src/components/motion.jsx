import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useInView, animate } from 'motion/react'
import { EASE } from '../lib/anim.js'

/* Fade + lift when scrolled into view */
export function Reveal({ as = 'div', delay = 0, y = 20, className, children, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/* Staggered children container */
export function Stagger({ as = 'div', className, children, gap = 0.07, delay = 0, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </M>
  )
}

function tokenize(text) {
  let on = false
  return text.split(' ').map((w) => {
    if (w.startsWith('*')) on = true
    const t = { w: w.replaceAll('*', ''), accent: on }
    if (w.endsWith('*')) on = false
    return t
  })
}

/** Masked word-by-word headline reveal (*word* renders italic serif accent, / is line break). */
export function SplitText({ text, as = 'h2', className, delay = 0, stagger = 0.045, onMount = false }) {
  const M = motion[as]
  const words = tokenize(text)
  const label = text.replaceAll('*', '').replaceAll(' / ', ' ')
  const trigger = onMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -8% 0px' } }
  return (
    <M
      className={className}
      aria-label={label}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map(({ w, accent }, i) => {
        if (w === '/') return <br key={i} />
        const next = words[i + 1]
        return (
          <Fragment key={i}>
            <span className="sw" aria-hidden="true">
              <motion.span
                className={accent ? 'serif accent' : undefined}
                variants={{
                  hidden: { y: '108%' },
                  show: { y: '0%', transition: { duration: 0.78, ease: EASE } },
                }}
              >
                {w}
              </motion.span>
            </span>
            {next && next.w !== '/' && ' '}
          </Fragment>
        )
      })}
    </M>
  )
}

/* Element gently follows the cursor */
export function Magnetic({ children, strength = 0.22, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: 'inline-flex' }}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </motion.div>
  )
}

/* Number that counts up when it scrolls into view */
export function Counter({ to, decimals = 0, prefix = '', suffix = '', duration = 1.2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration, ease: EASE, onUpdate: setV })
    return () => c.stop()
  }, [inView, to, duration])
  return <span ref={ref} className="num">{prefix}{v.toFixed(decimals)}{suffix}</span>
}

/* Infinite horizontal ticker */
export function Marquee({ items, speed = 42 }) {
  const row = [...items, ...items]
  return (
    <div className="marquee" style={{ '--speed': `${speed}s` }}>
      <div className="marquee-track">
        {row.map((t, i) => <span key={i} aria-hidden={i >= items.length}>{t}<i /></span>)}
      </div>
    </div>
  )
}

/* Hairline that draws itself */
export function Line({ delay = 0 }) {
  return (
    <motion.div
      className="drawline"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    />
  )
}
