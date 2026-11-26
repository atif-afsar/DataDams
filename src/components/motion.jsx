import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring, useInView, animate } from 'motion/react'

import { EASE } from '../lib/anim.js'

/* Fade + lift when scrolled into view */
export function Reveal({ as = 'div', delay = 0, y = 28, className, children, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/* Staggered children container */
export function Stagger({ as = 'div', className, children, gap = 0.08, delay = 0, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </M>
  )
}

// *wrapped* runs (possibly several words) become accents, "/" is a line break.
function tokenize(text) {
  let on = false
  return text.split(' ').map((w) => {
    if (w.startsWith('*')) on = true
    const t = { w: w.replaceAll('*', ''), accent: on }
    if (w.endsWith('*')) on = false
    return t
  })
}

/**
 * Masked word-by-word headline reveal.
 * Wrap a word in *asterisks* to render it as the serif italic accent.
 */
export function SplitText({ text, as = 'h2', className, delay = 0, stagger = 0.06, onMount = false }) {
  const M = motion[as]
  const words = tokenize(text)
  const label = text.replaceAll('*', '').replaceAll(' / ', ' ')
  const trigger = onMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <M className={className} aria-label={label} {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {words.map(({ w, accent }, i) => {
        if (w === '/') return <br key={i} />
        const next = words[i + 1]
        return (
          <Fragment key={i}>
            <span className="sw" aria-hidden="true">
              <motion.span
                className={accent ? 'serif accent' : undefined}
                variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0, transition: { duration: 1.1, ease: EASE } } }}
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

/* Paragraph whose words light up as you scroll through it */
export function ScrollWords({ text, className }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  )
}
function Word({ p, range, children }) {
  const opacity = useTransform(p, range, [0.14, 1])
  return <><motion.span aria-hidden="true" style={{ opacity }}>{children}</motion.span>{' '}</>
}

/* Element gently follows the cursor */
export function Magnetic({ children, strength = 0.3, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.div ref={ref} className={className} style={{ x: sx, y: sy, display: 'inline-flex' }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </motion.div>
  )
}

/* Number that counts up when it scrolls into view */
export function Counter({ to, decimals = 0, prefix = '', suffix = '', duration = 1.6 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration, ease: EASE, onUpdate: setV })
    return () => c.stop()
  }, [inView, to, duration])
  return <span ref={ref} className="num">{prefix}{v.toFixed(decimals)}{suffix}</span>
}

/* Infinite horizontal ticker */
export function Marquee({ items, speed = 40 }) {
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
      transition={{ duration: 1.4, ease: EASE, delay }}
    />
  )
}
