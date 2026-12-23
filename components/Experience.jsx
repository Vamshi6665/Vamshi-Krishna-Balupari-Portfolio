'use client'
// Work experience as flip cards (after the reference portfolio): role on the front, what I did on the back.
// Hover flips on desktop; the button flips on touch and keyboard.
import { useState } from 'react'
import { Icon, SectionTitle } from './ui'
import { ROLES, ROLE_PROJECTS } from '../data/experience'

function FlipCard({ r }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <li className={`flip h-[420px] md:h-[500px] xl:h-[420px] ${flipped ? 'is-flipped' : ''}`}>
      <div className="flip-inner">
        <div className="flip-face glass grad-border rounded-[26px] p-7 flex flex-col">
          <span aria-hidden="true" className="grid place-items-center w-14 h-14 rounded-2xl grad-bg font-disp font-bold text-[18px]">
            {r.mark}
          </span>
          <h3 className="mt-7 font-disp font-semibold text-[22px] leading-tight tracking-[-0.015em]">{r.org}</h3>
          {r.legal && <p className="text-[13px] text-muted mt-1">{r.legal}</p>}
          <p className="mt-4 text-accent text-[16px] font-medium">{r.role}</p>
          <p className="mt-1 text-[14.5px] text-ink/80">{r.dates}</p>
          {r.place && <p className="text-[14px] text-muted">{r.place}</p>}
          <p className="mt-5 text-[15px] leading-relaxed text-ink/80">{r.front}</p>
          <button
            type="button"
            onClick={() => setFlipped(true)}
            tabIndex={flipped ? -1 : 0}
            className="mt-auto self-start inline-flex items-center gap-2 text-[13.5px] text-muted hover:text-ink"
            aria-label={`Show what I did at ${r.org}`}
          >
            <Icon name="flip" className="w-4 h-4" /> What I did here
          </button>
        </div>
        <div className="flip-face flip-back rounded-[26px] p-7 flex flex-col bg-[linear-gradient(150deg,rgb(var(--g1)/.35),rgb(var(--bg-2))_45%,rgb(var(--g2)/.22))] border border-tint/12">
          <p className="text-[13px] text-muted">{r.role}, {r.dates}</p>
          <h3 className="mt-1 font-disp font-semibold text-[17px]">{r.org}</h3>
          <ul className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-ink/90">
            {r.points.map((p) => (
              <li key={p} className="flex gap-2.5"><span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full grad-bg shrink-0" />{p}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setFlipped(false)}
            tabIndex={flipped ? 0 : -1}
            className="mt-auto self-start inline-flex items-center gap-2 text-[13.5px] text-muted hover:text-ink"
            aria-label={`Back to the ${r.org} summary`}
          >
            <Icon name="flip" className="w-4 h-4" /> Back
          </button>
        </div>
      </div>
    </li>
  )
}

function ProjectEntry({ p }) {
  return (
    <li className="glass grad-border rounded-[24px] p-6 flex flex-col">
      <p className="text-accent text-[14.5px] font-medium">{p.client}</p>
      <p className="text-[13px] text-muted">{p.via}</p>
      <h4 className="mt-3 font-disp font-semibold text-[18px] leading-snug tracking-[-0.01em]">{p.title}</h4>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink/75">{p.line}</p>
      <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-ink/85">
        {p.points.map((t) => (
          <li key={t} className="flex gap-2.5"><span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full grad-bg shrink-0" />{t}</li>
        ))}
      </ul>
      <ul className="mt-auto pt-5 flex flex-wrap gap-1.5" aria-label="Built with">
        {p.stack.map((s) => <li key={s} className="px-2 py-0.5 rounded-md bg-tint/[0.06] text-[12px] text-ink/80">{s}</li>)}
      </ul>
    </li>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-20 md:py-24" aria-labelledby="experience-title">
      <div className="max-w-page mx-auto px-5 md:px-8">
        <SectionTitle id="experience-title" ghost="EXPERIENCE" title="Work experience" sub="Hover a card, or tap “What I did here”, to flip it." />
        <ul className="grid md:grid-cols-3 gap-5 md:gap-6">
          {ROLES.map((r) => <FlipCard key={r.org} r={r} />)}
        </ul>
        <h3 className="mt-16 mb-6 text-center font-disp font-semibold text-[22px] md:text-[26px] tracking-[-0.015em]">Projects from these roles</h3>
        <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {ROLE_PROJECTS.map((p) => <ProjectEntry key={p.title} p={p} />)}
        </ul>
      </div>
    </section>
  )
}
