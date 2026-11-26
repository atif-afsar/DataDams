import Lenis from 'lenis'

let instance = null

export function startLenis() {
  if (instance || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return instance
  instance = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
  const raf = (t) => { instance?.raf(t); requestAnimationFrame(raf) }
  requestAnimationFrame(raf)
  return instance
}

export function stopLenis() { instance?.destroy(); instance = null }

export function scrollToTarget(target, opts = {}) {
  if (instance) instance.scrollTo(target, { offset: -80, ...opts })
  else if (typeof target === 'number') window.scrollTo(0, target)
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}
