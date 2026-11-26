import { useEffect, useRef } from 'react'

/**
 * The DataDams signature: hundreds of chaotic particles drift in from the left,
 * pass through a single gate (the dam) and leave as calm, parallel streams.
 * Particles leave soft trails and gently move away from the cursor.
 */
export default function FlowField({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const LANES = 7
    let W = 0, H = 0, raf = 0, visible = true, t = 0
    const mouse = { x: -999, y: -999 }
    let P = []

    const size = () => {
      const r = cv.getBoundingClientRect()
      W = r.width; H = r.height
      cv.width = W * dpr; cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#FAFAF8'; ctx.fillRect(0, 0, W, H)
    }
    const spawn = (pre) => ({
      x: pre ? Math.random() * W : -20 - Math.random() * 60,
      y: Math.random() * H,
      y0: Math.random() * H,
      lane: Math.floor(Math.random() * LANES),
      v: 0.7 + Math.random() * 1.1,
      ph: Math.random() * Math.PI * 2,
      amp: 14 + Math.random() * 26,
      off: 0,
    })
    const N = () => Math.round(Math.min(260, W / 4.5))

    const step = () => {
      t += 1
      ctx.fillStyle = 'rgba(250,250,248,0.24)'
      ctx.fillRect(0, 0, W, H)

      const gx = W * 0.56, gy = H * 0.5, gap = Math.min(54, H * 0.16)
      const laneGap = (gap * 1.6) / (LANES - 1)

      for (let i = 0; i < P.length; i++) {
        const p = P[i]
        const before = p.x < gx
        p.x += before ? p.v : p.v * 1.7
        const laneY = gy - gap * 0.8 + p.lane * laneGap
        let y
        if (before) {
          const k = Math.max(0, p.x / gx)
          const e = k * k * (3 - 2 * k)
          y = p.y0 + (laneY - p.y0) * e + Math.sin(p.ph + t * 0.02 + p.x * 0.012) * p.amp * (1 - e)
        } else {
          y = laneY
        }
        // cursor repulsion
        const dx = p.x - mouse.x, dy = y - mouse.y, d2 = dx * dx + dy * dy
        if (d2 < 9000) p.off += (dy > 0 ? 1 : -1) * (1 - d2 / 9000) * 2.2
        p.off *= 0.92
        y += p.off

        ctx.beginPath()
        if (before) {
          ctx.fillStyle = `rgba(11,13,18,${0.22 + (p.x / gx) * 0.35})`
          ctx.arc(p.x, y, 1.25, 0, Math.PI * 2)
        } else {
          ctx.fillStyle = 'rgba(45,91,255,0.9)'
          ctx.arc(p.x, y, 1.5, 0, Math.PI * 2)
        }
        ctx.fill()
        if (p.x > W + 20) P[i] = spawn(false)
      }

      // the dam: two calm walls
      ctx.fillStyle = '#0B0D12'
      const wall = (y0, h) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(gx - 2, y0, 4, h, 2); else ctx.rect(gx - 2, y0, 4, h); ctx.fill() }
      wall(H * 0.08, gy - gap - H * 0.08)
      wall(gy + gap, H * 0.92 - gy - gap)
    }

    const loop = () => { if (visible) step(); raf = requestAnimationFrame(loop) }

    size()
    P = Array.from({ length: N() }, () => spawn(true))
    if (reduce) { for (let i = 0; i < 90; i++) step() } else loop()

    const ro = new ResizeObserver(() => { size(); const n = N(); while (P.length < n) P.push(spawn(true)); P.length = n })
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(cv)
    const onMove = (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const onLeave = () => { mouse.x = -999; mouse.y = -999 }
    cv.addEventListener('pointermove', onMove)
    cv.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      cv.removeEventListener('pointermove', onMove); cv.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className={`flow ${className}`} aria-hidden="true" />
}
