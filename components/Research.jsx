'use client'
import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Button, Rich } from './ui'
import { Blob } from './Ink'
import DetailModal from './DetailModal'
import { PAPER } from '../data/research'
import { PROJECTS } from '../data/projects'

export default function Research() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const xai = PROJECTS.find((p) => p.id === 'xai')
  return (
    <section id="research" aria-labelledby="research-title" className="bg-mint py-20 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-8 grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-14 lg:gap-20 items-center">
        <div>
          <p className="text-[15.5px]">{PAPER.journal}, {PAPER.issue}, {PAPER.date}</p>
          <h2 id="research-title" className="mt-4 font-disp text-[36px] md:text-[54px] leading-[1.05] tracking-[-0.028em]">{PAPER.title.replace('Reader AI', 'Reader\u00a0AI')}</h2>
          <p className="mt-5 text-[15.5px] leading-relaxed text-ink/80"><Rich text={PAPER.authors.join(', ')} /></p>
          <p className="mt-6 font-serif text-[20px] leading-[1.55] max-w-[36em]">{PAPER.summary} {PAPER.part}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={PAPER.href} variant="grad" iconRight="external">Read the paper</Button>
            <Button href={PAPER.pdf} icon="download" download={PAPER.pdfName}>Download PDF</Button>
          </div>
          <p className="mt-4 text-[14.5px] text-ink/75">Open access. DOI {PAPER.doi}</p>
        </div>
        <div data-splash className="relative px-[14%] py-10">
          <Blob ink="teal" seed={9} className="inset-0 w-full h-full" />
          <a href={PAPER.pdf} target="_blank" rel="noopener noreferrer" aria-label="Open the paper PDF" className="relative block rotate-[3deg] hover:rotate-0 transition-transform duration-300">
            <img src="/images/paper-page.webp" alt="First page of the published paper" loading="lazy" className="w-full bg-deep shadow-[0_26px_50px_-20px_rgb(27_26_46/.55)]" />
          </a>
        </div>
      </div>
      <div className="max-w-page mx-auto px-5 md:px-8 mt-16">
        <div className="border-t border-ink/20 pt-7 md:flex items-baseline justify-between gap-10">
          <p className="font-serif text-[20px] leading-[1.5] max-w-[38em]"><strong className="font-semibold">{xai.title}.</strong> {xai.line}</p>
          <div className="mt-3 md:mt-0 flex gap-6 shrink-0">
            <button type="button" className="textlink" onClick={() => setOpen(xai)}>Read the studies</button>
            <a className="textlink" href={xai.github} target="_blank" rel="noopener noreferrer" aria-label={`${xai.title} on GitHub`}>GitHub</a>
          </div>
        </div>
      </div>
      <AnimatePresence>{open && <DetailModal key={open.id} item={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
