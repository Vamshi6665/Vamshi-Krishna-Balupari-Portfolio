'use client'
// Three drops of ink that live on the page. They fall in at the top, become the hero's pen strokes,
// then race down the page as you scroll and burst into the shape behind each project.
// Landing spots are plain elements: <Blob ink="orange" /> or <Stroke ink="orange" />.
import { useEffect, useRef } from 'react'

const INKS = ['indigo', 'orange', 'teal']
const N = 11

// A closed, wobbling outline around the origin. Same output on server and client for t = 0.
export function blobPath(seed, t, grow, kick = 0, calm = 1) {
  const pts = []
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2
    const r = grow * (86 + calm * 9 * Math.sin(seed * 3.1 + i * 2.3 + t * 1.3) + calm * 7 * Math.sin(seed * 1.7 + i * 3.7 - t * 0.9) + kick * 16 * Math.sin(i * 2.1 + t * 11))
    pts.push([Math.cos(a) * r, Math.sin(a) * r])
  }
  let d = ''
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i + N - 1) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N]
    if (!i) d += `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}

// calm: 1 is a lively splash, near 0 is almost a circle.
export function Blob({ ink, seed = 1, calm = 1, className = '' }) {
  return (
    <svg data-land="blob" data-ink={ink} data-seed={seed} data-calm={calm} viewBox="-100 -100 200 200" preserveAspectRatio="none" aria-hidden="true" className={`absolute overflow-visible pointer-events-none ${className}`}>
      <path d={blobPath(seed, 0, 1, 0, calm)} fill={`rgb(var(--${ink}))`} />
    </svg>
  )
}

export function Stroke({ ink, viewBox, className = '', children, start = [0, 0.5] }) {
  return (
    <svg data-land="stroke" data-ink={ink} data-sx={start[0]} data-sy={start[1]} viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true" className={`stroke absolute overflow-visible pointer-events-none ${className}`} style={{ stroke: `rgb(var(--${ink}))` }}>
      {children}
    </svg>
  )
}

export function replayInk() { window.dispatchEvent(new Event('ink:replay')) }

// Teardrop pointing along its direction of travel.
function dropPath(x, y, r, vx, vy) {
  const sp = Math.hypot(vx, vy), s = Math.min(sp / 700, 1)
  const a = Math.atan2(vy, vx), c = Math.cos(a), n = Math.sin(a)
  const R = r * (1 - 0.18 * s), tail = r * (1 + 2.6 * s)
  const p = (u, v) => `${(x + u * c - v * n).toFixed(1)} ${(y + u * n + v * c).toFixed(1)}`
  const k = 0.5523 * R
  return `M${p(R, 0)}C${p(R, k)} ${p(k, R)} ${p(0, R)}C${p(-k, R)} ${p(-tail, k * (1 - s))} ${p(-tail, 0)}C${p(-tail, -k * (1 - s))} ${p(-k, -R)} ${p(0, -R)}C${p(k, -R)} ${p(R, -k)} ${p(R, 0)}Z`
}

export default function Ink() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const paths = [...ref.current.querySelectorAll('path')]
    const lands = [...document.querySelectorAll('[data-land]')].map((el) => ({
      el, kind: el.dataset.land, ink: INKS.indexOf(el.dataset.ink), seed: +el.dataset.seed || 1, calm: +el.dataset.calm,
      path: el.querySelector('path'), grow: 0, gv: 0, want: 0, kick: 0, box: null, visible: false,
    }))
    lands.forEach((l) => { if (l.kind === 'blob') l.path.setAttribute('d', '') })
    const io = new IntersectionObserver((es) => es.forEach((e) => { const l = lands.find((x) => x.el === e.target); if (l) l.visible = e.isIntersecting }), { rootMargin: '40px' })
    lands.forEach((l) => io.observe(l.el))

    let raf = 0, last = 0, clock = 0, scroll = window.scrollY, intro = 0
    const ptr = { x: 0, y: 0 }
    const drops = INKS.map((_, i) => ({ i, x: -50, y: -80, vx: 0, vy: 0, r: 0, land: null, inside: false, since: 0 }))

    const begin = () => {
      intro = window.scrollY < innerHeight * 0.5 ? 1.15 : 0
      const wide = innerWidth > 760, left = Math.max(20, (innerWidth - 1240) / 2 + 32)
      lands.forEach((l) => { if (l.kind === 'stroke') l.el.classList.remove('drawn') })
      if (!intro) lands.forEach((l) => l.kind === 'stroke' && l.el.classList.add('drawn'))
      drops.forEach((d, i) => {
        Object.assign(d, { x: left + (wide ? 34 : 22) + i * (wide ? 92 : 58), y: -60 - i * 90, vx: 0, vy: 500, r: wide ? 25 : 16, land: null, inside: false, since: 0 })
      })
    }

    const release = (d) => {
      const b = d.land?.el.getBoundingClientRect()
      if (b && d.inside) { d.x = b.left + b.width / 2; d.y = Math.max(-20, Math.min(innerHeight + 20, b.top + b.height / 2)); d.vx = 0; d.vy = 0 }
      if (d.land?.kind === 'blob') d.land.want = 0
      d.land = null; d.inside = false; d.since = 0
    }

    const frame = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.04) : 0.016
      last = now; clock += dt
      const vh = innerHeight, vw = innerWidth, wide = vw > 760
      const ds = window.scrollY - scroll; scroll = window.scrollY
      for (const l of lands) l.box = l.visible ? l.el.getBoundingClientRect() : null

      if (intro > 0) {
        // Fall and bounce just above the headline.
        intro -= dt
        const floor = wide ? 126 : 104
        for (const d of drops) {
          d.vy += 3600 * dt; d.y += d.vy * dt
          if (d.y > floor && d.vy > 0) { d.y = floor; d.vy *= -0.55 }
        }
      } else {
        for (const d of drops) {
          let best = null, score = 1e9
          for (const l of lands) {
            if (l.ink !== d.i || !l.box) continue
            const cy = l.box.top + l.box.height / 2
            if (cy < vh * 0.02 || cy > vh * 0.9) continue
            const s = Math.abs(cy - vh * 0.5)
            if (s < score) { score = s; best = l }
          }
          // Stay with a shape until it has properly left the screen.
          const hold = d.inside && d.land?.box && d.land.box.bottom > 40 && d.land.box.top < vh - 40
          if (!hold && best !== d.land) { release(d); d.land = best }
          d.since += dt

          let tx, ty
          if (d.land) {
            const b = d.land.box || d.land.el.getBoundingClientRect(), stroke = d.land.kind === 'stroke'
            tx = b.left + b.width * (stroke ? +d.land.el.dataset.sx : 0.5)
            ty = b.top + b.height * (stroke ? +d.land.el.dataset.sy : 0.5)
          } else {
            const edge = Math.max(wide ? 24 : 9, (vw - 1240) / 2 - 22)
            tx = d.i === 1 ? vw - edge : edge
            ty = vh * [0.36, 0.52, 0.72][d.i] + Math.sin(clock * 2.2 + d.i * 2) * 26
            tx += (ptr.x - vw / 2) * 0.012; ty += (ptr.y - vh / 2) * 0.05
          }
          if (d.inside) { d.x = tx; d.y = ty; d.r += (0 - d.r) * Math.min(1, dt * 16); continue }
          d.y -= ds * 0.5
          d.vx += ((tx - d.x) * 70 - d.vx * 10.5) * dt
          d.vy += ((ty - d.y) * 70 - d.vy * 10.5) * dt
          d.x += d.vx * dt; d.y += d.vy * dt
          const rr = d.land ? (wide ? 19 : 12) : (wide ? 10 : 6)
          d.r += (rr - d.r) * Math.min(1, dt * 7)
          if (d.land && (Math.hypot(tx - d.x, ty - d.y) < 46 || d.since > 1.1)) {
            d.inside = true
            if (d.land.kind === 'stroke') d.land.el.classList.add('drawn')
            else { d.land.want = 1; d.land.gv = 5; d.land.kick = 1 }
          }
        }
      }

      for (const l of lands) {
        if (l.kind !== 'blob' || (!l.box && l.grow < 0.01)) continue
        if (!l.box) { l.grow = 0; l.gv = 0; continue }
        l.gv += ((l.want - l.grow) * 95 - l.gv * 11) * dt
        l.grow = Math.max(0, l.grow + l.gv * dt)
        l.kick *= Math.exp(-dt * 2.6)
        l.path.setAttribute('d', l.grow < 0.01 ? '' : blobPath(l.seed, clock, l.grow, l.kick, l.calm))
      }
      drops.forEach((d, i) => paths[i].setAttribute('d', d.r < 0.6 ? '' : dropPath(d.x, d.y, d.r, d.vx, d.vy)))
      raf = requestAnimationFrame(frame)
    }

    const onPtr = (e) => { ptr.x = e.clientX; ptr.y = e.clientY }
    // Touching a picture sets its ink rippling.
    const onOver = (e) => {
      const f = e.target.closest?.('[data-splash]')
      if (!f || f.contains(e.relatedTarget)) return
      const l = lands.find((x) => f.contains(x.el)); if (l) l.kick = 1
    }
    const onVis = () => { cancelAnimationFrame(raf); last = 0; if (!document.hidden) raf = requestAnimationFrame(frame) }
    begin(); raf = requestAnimationFrame(frame)
    addEventListener('pointermove', onPtr, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    addEventListener('ink:replay', begin)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      removeEventListener('pointermove', onPtr); removeEventListener('ink:replay', begin)
      document.removeEventListener('pointerover', onOver); document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return (
    <svg ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full z-30 pointer-events-none">
      {INKS.map((c) => <path key={c} fill={`rgb(var(--${c}))`} />)}
    </svg>
  )
}
