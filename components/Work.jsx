'use client'
// Live projects as alternating spreads with ink behind each picture, then the rest and the client work as lists.
import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import { Blob } from './Ink'
import DetailModal, { LiveButton, resolveDetail } from './DetailModal'
import { CLIENTS, PROJECTS } from '../data/projects'
import { CASE_STUDIES } from '../data/content'

const INKS = ['orange', 'indigo', 'teal']

function Picture({ p, i, onOpen }) {
  const paper = p.cover.frame === 'paper'
  const phone = resolveDetail(p).shots.find((s) => s.mobile && !s.src.includes('workflow'))
  return (
    <div data-splash className="relative py-8 md:py-12 px-[7%]">
      <Blob ink={INKS[i % 3]} seed={i + 2} className="-left-[4%] -top-[7%] w-[108%] h-[114%]" />
      <button type="button" onClick={() => onOpen(p)} aria-label={`See how ${p.title} was built`} className={`relative block ${paper ? 'w-[66%] mx-auto' : 'w-full'}`}>
        <img src={p.cover.src} alt="" loading="lazy" className={`block w-full object-cover object-top rounded-lg shadow-[0_24px_50px_-22px_rgb(27_26_46/.6)] ${paper ? 'aspect-[10/11]' : 'aspect-[16/10]'}`} />
        {phone && <img src={phone.src} alt="" loading="lazy" className="absolute w-[21%] -right-[4%] -bottom-[9%] rounded-[12px] border-[3px] border-ink shadow-[0_18px_36px_-14px_rgb(27_26_46/.65)]" />}
      </button>
    </div>
  )
}

function Spread({ p, i, onOpen }) {
  const d = resolveDetail(p)
  return (
    <article className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
      <div className={i % 2 ? 'lg:order-2' : ''}><Picture p={p} i={i} onOpen={onOpen} /></div>
      <div>
        <h3 className="font-disp text-[36px] md:text-[46px] leading-[1.05] tracking-[-0.025em]">{p.title}</h3>
        <p className="mt-4 font-serif text-[20px] leading-[1.5] text-ink/85">{p.line}</p>
        <dl className="mt-7 border-t border-ink/15 pt-5 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-[15px]">
          <div><dt className="text-muted">My part</dt><dd className="mt-0.5 font-medium">{p.role}</dd></div>
          <div><dt className="text-muted">Built with</dt><dd className="mt-0.5 font-medium">{p.stack.slice(0, 5).join(', ')}</dd></div>
          {d.metrics.slice(0, 2).map((m) => <div key={m.label}><dt className="text-muted first-letter:uppercase">{m.label}</dt><dd className="mt-0.5 font-medium">{m.value}</dd></div>)}
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <LiveButton live={p.live} />
          <a className="textlink" href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}>GitHub</a>
          <button type="button" className="textlink" onClick={() => onOpen(p)} aria-label={`How ${p.title} was built`}>How it was built</button>
        </div>
        {p.live.note && <p className="mt-3 text-[14px] text-muted">{p.live.note}</p>}
      </div>
    </article>
  )
}

function Row({ title, line, meta, onClick }) {
  return (
    <li className="border-t border-ink/15">
      <button type="button" onClick={onClick} className="row-btn w-full text-left py-5 grid grid-cols-[1fr_auto] gap-x-6">
        <span className="font-semibold text-[17px]">{title}</span>
        <span className="text-[14.5px] text-muted">{meta}</span>
        <span className="mt-1 font-serif text-[17.5px] leading-[1.45] text-ink/75 max-w-[34em]">{line}</span>
      </button>
    </li>
  )
}

export default function Work() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const live = PROJECTS.filter((p) => p.live), rest = PROJECTS.filter((p) => !p.live && p.id !== 'xai')
  const openCase = (c) => {
    const cs = CASE_STUDIES.find((x) => x.id === c.caseId)
    setOpen({ id: c.id, title: cs?.title || c.name, year: c.years, caseId: c.caseId, cover: { label: c.name } })
  }
  return (
    <section id="work" aria-labelledby="work-title" className="pb-20 md:pb-28">
      <div className="max-w-page mx-auto px-5 md:px-8">
        <h2 id="work-title" className="font-disp text-[32px] md:text-[40px] tracking-[-0.02em]">Work</h2>
        <div className="mt-10 md:mt-14 space-y-20 md:space-y-28">
          {live.map((p, i) => <Spread key={p.id} p={p} i={i} onOpen={setOpen} />)}
        </div>
        <div className="mt-24 md:mt-32 grid lg:grid-cols-2 gap-x-16 gap-y-16">
          <div>
            <h2 className="font-disp text-[28px] md:text-[34px] tracking-[-0.02em] mb-6">More projects</h2>
            <ul className="border-b border-ink/15">{rest.map((p) => <Row key={p.id} title={p.title} line={p.line} meta={p.status || p.year} onClick={() => setOpen(p)} />)}</ul>
          </div>
          <div>
            <h2 className="font-disp text-[28px] md:text-[34px] tracking-[-0.02em] mb-6">Client case studies</h2>
            <ul className="border-b border-ink/15">{CLIENTS.map((c) => <Row key={c.id} title={`${c.name}: ${c.what.charAt(0).toLowerCase()}${c.what.slice(1)}`} line={c.summary.replaceAll('**', '')} meta={c.years} onClick={() => openCase(c)} />)}</ul>
            <p className="mt-4 text-[14.5px] text-muted">The code belongs to the clients. Each case study shows the architecture, my part, and the results.</p>
          </div>
        </div>
      </div>
      <AnimatePresence>{open && <DetailModal key={open.id} item={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
