'use client'
import { useState } from 'react'
import { Stroke } from './Ink'
import { PROFILE } from '../data/content'

export default function Contact() {
  const [state, setState] = useState('Copy address')
  const copy = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); setState('Copied') } catch { setState('Select the address to copy it') }
    setTimeout(() => setState('Copy address'), 2200)
  }
  const link = 'min-h-[44px] inline-flex items-center underline underline-offset-[6px] decoration-paper/40 hover:decoration-orange decoration-2'
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-indigo text-paper pt-20 md:pt-28 pb-10">
      <div className="max-w-page mx-auto px-5 md:px-8">
        <h2 id="contact-title" className="font-disp text-[40px] md:text-[68px] leading-[1.04] tracking-[-0.03em] max-w-[15em]">Hiring an AI engineer? Let’s talk.</h2>
        <p className="mt-5 font-serif text-[21px] text-paper/90">Email is the fastest way to reach me.</p>
        <div className="mt-12 flex flex-wrap items-end gap-x-10 gap-y-7">
          <a href={`mailto:${PROFILE.email}`} className="relative font-serif text-[clamp(20px,3.6vw,42px)] leading-tight pb-2">
            {PROFILE.email}
            <Stroke ink="orange" viewBox="0 0 400 20" start={[0, 0.5]} className="left-0 -bottom-2 w-full h-[14px]">
              <path pathLength="1" strokeWidth="6" d="M3 12 C 100 3, 280 3, 397 9" style={{ '--t': '.6s' }} />
            </Stroke>
          </a>
          <button type="button" onClick={copy} className="h-11 px-5 rounded-md border border-paper/50 font-semibold text-[15px] hover:bg-paper hover:text-indigo transition-colors"><span aria-live="polite">{state}</span></button>
        </div>
        <ul className="mt-14 flex flex-wrap gap-x-8 text-[16px] font-medium">
          <li><a className={link} href={PROFILE.phoneHref}>{PROFILE.phone}</a></li>
          <li><a className={link} href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className={link} href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        </ul>
        <footer className="mt-16 pt-6 border-t border-paper/25 flex flex-wrap justify-between gap-3 text-[14.5px] text-paper/85">
          <p>Designed and built by Vamshi Krishna Balupari.</p><a className="underline underline-offset-4" href="#home">Back to top</a>
        </footer>
      </div>
    </section>
  )
}
