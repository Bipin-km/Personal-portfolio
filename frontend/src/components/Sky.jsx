import React, { useEffect, useRef } from 'react'

/*
  Paper sky: ink swirls + twinkling stars on one fixed canvas.

  Swirls are streamlines of a velocity field made of a few point vortices that
  drift on slow Lissajous paths (plus a gentle wind). Each frame we re-trace
  short streamlines from a jittered grid of seeds and stroke them with an
  animated dash, so ink appears to flow along the field.

  Budget: ~150 seeds x 24 steps x 6 vortices per frame, a handful of stroke()
  calls (lines are bucketed by alpha), 30 fps cap, DPR capped at 1.5.
  Pauses when the tab is hidden; draws one still frame for reduced motion.
*/

const INK = '31, 30, 27'
const ACCENT = '180, 83, 42'
const GOLD = '176, 128, 36'

function rand(seed) {
  // small deterministic PRNG so the layout is stable across reloads
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function sparkle(ctx, x, y, r) {
  // four-point star: concave diamond
  const k = r * 0.22
  ctx.moveTo(x, y - r)
  ctx.quadraticCurveTo(x + k, y - k, x + r, y)
  ctx.quadraticCurveTo(x + k, y + k, x, y + r)
  ctx.quadraticCurveTo(x - k, y + k, x - r, y)
  ctx.quadraticCurveTo(x - k, y - k, x, y - r)
}

export default function Sky() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches

    let W = 0
    let H = 0
    let dpr = 1
    let seeds = []
    let stars = []
    let vortices = []
    const pointer = { x: -1e4, y: -1e4, active: 0 }

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const r = rand(7)
      const small = W < 720
      const gap = small ? 86 : 74
      seeds = []
      for (let y = -gap / 2; y < H + gap; y += gap) {
        for (let x = -gap / 2; x < W + gap; x += gap) {
          seeds.push({
            x: x + (r() - 0.5) * gap * 0.9,
            y: y + (r() - 0.5) * gap * 0.9,
            bucket: r() < 0.18 ? 2 : r() < 0.5 ? 1 : 0,
          })
        }
      }

      const area = W * H
      const nStars = Math.min(small ? 34 : 64, Math.round(area / 24000))
      stars = []
      for (let i = 0; i < nStars; i++) {
        const big = r() < 0.12
        stars.push({
          x: r() * W,
          y: r() * H,
          s: big ? 4.5 + r() * 3.5 : 1.4 + r() * 2.2,
          p: r() * Math.PI * 2,
          w: 0.6 + r() * 1.4,
          c: big ? (r() < 0.5 ? ACCENT : GOLD) : INK,
          big,
        })
      }

      const scale = Math.min(W, H)
      vortices = [
        { cx: 0.18, cy: 0.22, ax: 0.08, ay: 0.06, wx: 0.07, wy: 0.05, ph: 0.0, k: 1.0, rr: 0.16 },
        { cx: 0.78, cy: 0.18, ax: 0.07, ay: 0.08, wx: 0.05, wy: 0.06, ph: 1.7, k: -0.9, rr: 0.14 },
        { cx: 0.55, cy: 0.58, ax: 0.1, ay: 0.07, wx: 0.04, wy: 0.07, ph: 3.1, k: 1.1, rr: 0.2 },
        { cx: 0.12, cy: 0.82, ax: 0.06, ay: 0.05, wx: 0.06, wy: 0.04, ph: 4.4, k: -1.0, rr: 0.15 },
        { cx: 0.88, cy: 0.78, ax: 0.06, ay: 0.07, wx: 0.05, wy: 0.05, ph: 5.2, k: 0.95, rr: 0.17 },
        { cx: 0.38, cy: 0.1, ax: 0.09, ay: 0.04, wx: 0.03, wy: 0.06, ph: 2.3, k: -0.7, rr: 0.12 },
      ].map((v) => ({ ...v, R: v.rr * scale }))
    }

    // per-frame vortex positions (pixels)
    const vx = new Float32Array(8)
    const vy = new Float32Array(8)

    let FU = 0
    let FV = 0
    const field = (x, y, n) => {
      let u = 0.32
      let v = -0.06
      for (let i = 0; i < n; i++) {
        const V = vortices[i]
        const dx = x - vx[i]
        const dy = y - vy[i]
        const d2 = dx * dx + dy * dy + V.R * V.R * 0.25
        const f = (V.k * V.R * V.R) / d2
        u += -dy * f * 0.012
        v += dx * f * 0.012
      }
      if (pointer.active > 0.01) {
        const dx = x - pointer.x
        const dy = y - pointer.y
        const d2 = dx * dx + dy * dy + 3600
        const f = (pointer.active * 22000) / d2
        u += -dy * f * 0.012
        v += dx * f * 0.012
      }
      FU = u
      FV = v
    }

    const STEPS = 24
    const STEP = 6.5
    const buckets = [
      { a: 0.07, w: 0.9, dash: [22, 14] },
      { a: 0.12, w: 1.0, dash: [34, 18] },
      { a: 0.2, w: 1.2, dash: [46, 26] },
    ]

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H)
      const n = vortices.length
      for (let i = 0; i < n; i++) {
        const V = vortices[i]
        vx[i] = (V.cx + V.ax * Math.sin(t * V.wx + V.ph)) * W
        vy[i] = (V.cy + V.ay * Math.cos(t * V.wy + V.ph * 0.7)) * H
      }

      // swirls
      ctx.lineCap = 'round'
      for (let b = 0; b < buckets.length; b++) {
        const B = buckets[b]
        ctx.beginPath()
        for (let s = 0; s < seeds.length; s++) {
          const S = seeds[s]
          if (S.bucket !== b) continue
          let x = S.x
          let y = S.y
          ctx.moveTo(x, y)
          for (let k = 0; k < STEPS; k++) {
            field(x, y, n)
            const m = Math.hypot(FU, FV) || 1
            x += (FU / m) * STEP
            y += (FV / m) * STEP
            ctx.lineTo(x, y)
          }
        }
        ctx.setLineDash(B.dash)
        ctx.lineDashOffset = -t * (14 + b * 6)
        ctx.lineWidth = B.w
        ctx.strokeStyle = `rgba(${INK}, ${B.a})`
        ctx.stroke()
      }
      ctx.setLineDash([])

      // stars
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i]
        const tw = 0.5 + 0.5 * Math.sin(t * st.w + st.p)
        const a = st.big ? 0.35 + 0.55 * tw : 0.12 + 0.4 * tw
        const r = st.s * (0.75 + 0.35 * tw)
        ctx.beginPath()
        sparkle(ctx, st.x, st.y, r)
        ctx.fillStyle = `rgba(${st.c}, ${a.toFixed(3)})`
        ctx.fill()
      }
    }

    build()

    if (reduced) {
      draw(12)
      const onResize = () => {
        build()
        draw(12)
      }
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }

    let raf = 0
    let last = 0
    let running = true
    const start = performance.now()
    const FRAME = 1000 / 30

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (now - last < FRAME) return
      last = now
      pointer.active *= 0.96
      draw((now - start) / 1000)
    }
    raf = requestAnimationFrame(loop)

    const onVis = () => {
      if (document.hidden && running) {
        cancelAnimationFrame(raf)
        running = false
      } else if (!document.hidden && !running) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }

    let resizeTimer = 0
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(build, 150)
    }

    const onMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = 1
    }

    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('resize', onResize)
    if (fine) window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="sky" aria-hidden="true" />
}
