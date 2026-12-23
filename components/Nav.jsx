'use client'
import { useEffect, useState } from 'react'
import { Icon } from './ui'
import { PROFILE } from '../data/content'

const LINKS = [['work', 'Work'], ['experience', 'Experience'], ['research', 'Research'], ['about', 'About']]

export default function Nav() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ;['home', ...LINKS.map((l) => l[0]), 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-paper border-b border-ink/10">
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 bg-deep px-4 py-2 z-10">Skip to work</a>
      <nav aria-label="Main" className="max-w-page mx-auto h-16 px-5 md:px-8 flex items-center justify-between">
        <a href="#home" className="font-semibold text-[16px] min-h-[44px] inline-flex items-center"><span className="sm:hidden">Vamshi Krishna</span><span className="hidden sm:inline">Vamshi Krishna Balupari</span></a>
        <ul className="hidden md:flex items-center gap-8 ml-auto mr-8">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="navlink text-[15.5px] font-medium" aria-current={active === id ? 'true' : undefined}>
                {label}
                <svg viewBox="0 0 100 7" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M1 4 C 25 1, 60 2, 99 4" /></svg>
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${PROFILE.email}`} className="ml-auto md:ml-0 mr-2 md:mr-0 h-10 px-4 inline-flex items-center rounded-md bg-indigo text-paper font-semibold text-[14.5px] hover:bg-ink transition-colors">Email me</a>
        <button type="button" className="md:hidden grid place-items-center w-11 h-11 -mr-2" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} className="w-6 h-6" />
        </button>
      </nav>
      {open && (
        <ul id="menu" className="md:hidden px-5 pb-5 border-t border-ink/10">
          {LINKS.map(([id, label]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 font-serif text-[24px]">{label}</a></li>)}
        </ul>
      )}
    </header>
  )
}
