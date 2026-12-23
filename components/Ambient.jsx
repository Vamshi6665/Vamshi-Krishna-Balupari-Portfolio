'use client'
// The ambient layer behind every section: three drifting gradient blobs, a soft glow that follows the cursor, and film grain.
// Plus <Particles />, the node-and-line network used in the hero and contact bands (after the reference portfolio).
import { useEffect, useRef } from 'react'

export function Mesh() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${e.clientX}px`)
        el.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <>
      <div ref={ref} className="mesh" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
        <div className="cursor" />
        <div className="veil" />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  )
}

function readRGB(name) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).map(Number)
  return v.length === 3 && v.every((n) => !Number.isNaN(n)) ? v : [180, 160, 255]
}

// A connected-node field. Nodes travel at a steady speed (px per second, so it looks the same on 60 and 120 Hz screens),
// link to neighbours, and steer toward the pointer.
// Pauses when off screen; draws a single still frame for reduced-motion visitors.
export function Particles({ className = '', density = 12000, max = 110 }) {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, nodes = [], raf = 0, running = false, last = 0
    let colors = [readRGB('--g1'), readRGB('--g2'), readRGB('--g3')]
    const mouse = { x: -9999, y: -9999 }

    const seed = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(max, Math.round((w * h) / density))
      const small = w < 640
      nodes = Array.from({ length: n }, (_, i) => {
        const speed = small ? 45 + Math.random() * 55 : 80 + Math.random() * 100
        const angle = Math.random() * Math.PI * 2
        return {
          x: Math.random() * w, y: Math.random() * h,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, speed,
          r: (small ? 1.5 : 2) + Math.random() * (small ? 3 : 5), c: i % 3,
        }
      })
    }

    const draw = (dt = 0) => {
      ctx.clearRect(0, 0, w, h)
      const link = Math.min(210, Math.max(120, w / 7))
      for (const p of nodes) {
        if (!reduce) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy)
          if (d > 1 && d < 220) { p.vx += (dx / d) * 160 * dt; p.vy += (dy / d) * 160 * dt }
          // Steering changes direction only; every node keeps its own speed.
          const k = p.speed / (Math.hypot(p.vx, p.vy) || 1)
          p.vx *= k; p.vy *= k
          p.x += p.vx * dt; p.y += p.vy * dt
          if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx) } else if (p.x > w) { p.x = w; p.vx = -Math.abs(p.vx) }
          if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy) } else if (p.y > h) { p.y = h; p.vy = -Math.abs(p.vy) }
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < link) {
            const [r, g, bl] = colors[a.c]
            ctx.strokeStyle = `rgba(${r},${g},${bl},${(1 - d / link) * 0.6})`
            ctx.lineWidth = 1.1
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
        const md = Math.hypot(mouse.x - a.x, mouse.y - a.y)
        if (md < 240) {
          ctx.strokeStyle = `rgba(${colors[0].join(',')},${(1 - md / 240) * 0.6})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke()
        }
      }
      for (const p of nodes) {
        const [r, g, b] = colors[p.c]
        ctx.fillStyle = `rgba(${r},${g},${b},0.9)`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
      }
    }

    const loop = (now) => { draw(last ? Math.min((now - last) / 1000, 0.2) : 0); last = now; if (running) raf = requestAnimationFrame(loop) }
    const start = () => { if (reduce) { draw(); return } if (!running) { running = true; last = 0; raf = requestAnimationFrame(loop) } }
    const stop = () => { running = false; cancelAnimationFrame(raf) }

    seed(); start()
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0 })
    io.observe(canvas)
    const onResize = () => { seed(); if (reduce) draw() }
    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }
    const parent = canvas.parentElement
    window.addEventListener('resize', onResize)
    parent.addEventListener('pointermove', onMove, { passive: true })
    parent.addEventListener('pointerleave', onLeave)
    const mo = new MutationObserver(() => { colors = [readRGB('--g1'), readRGB('--g2'), readRGB('--g3')]; if (reduce) draw() })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-palette'] })
    return () => {
      stop(); io.disconnect(); mo.disconnect()
      window.removeEventListener('resize', onResize)
      parent.removeEventListener('pointermove', onMove)
      parent.removeEventListener('pointerleave', onLeave)
    }
  }, [density, max])
  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full ${className}`} aria-hidden="true" />
}
