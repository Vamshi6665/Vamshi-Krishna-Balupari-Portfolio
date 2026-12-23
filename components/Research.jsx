'use client'
// Published paper (read online or download the PDF) and the explainable-AI studies.
import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Button, Rich, SectionTitle } from './ui'
import DetailModal from './DetailModal'
import { PAPER } from '../data/research'
import { PROJECTS } from '../data/projects'

export default function Research() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const xai = PROJECTS.find((p) => p.id === 'xai')
  return (
    <section id="research" className="relative z-10 py-20 md:py-24" aria-labelledby="research-title">
      <div className="max-w-page mx-auto px-5 md:px-8">
        <SectionTitle id="research-title" ghost="RESEARCH" title="Research and publication" sub="The paper is open access: read it online or download the PDF." />
        <article className="glass grad-border rounded-[28px] p-6 md:p-9 grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-8 lg:gap-12 items-center">
          <div>
            <p className="text-[13.5px] text-muted">{PAPER.journal}, {PAPER.issue}. Published {PAPER.date}</p>
            <h3 className="mt-3 font-disp font-bold text-[25px] md:text-[32px] leading-[1.12] tracking-[-0.02em]">{PAPER.title}</h3>
            <p className="mt-4 text-[14.5px] text-muted leading-relaxed"><Rich text={PAPER.authors.join(', ')} /></p>
            <p className="mt-4 text-[15.5px] text-ink/80 leading-relaxed max-w-[64ch]">{PAPER.summary} {PAPER.part}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Button href={PAPER.href} variant="grad" icon="doc" iconRight="external">Read the paper</Button>
              <Button href={PAPER.pdf} icon="download" download={PAPER.pdfName}>Download PDF</Button>
            </div>
            <p className="mt-4 text-[13px] text-muted break-words">DOI: {PAPER.doi}</p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {PAPER.facts.map((f) => (
              <div key={f.label} className="rounded-2xl bg-shade/20 border border-tint/[0.06] p-4 md:p-5">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-disp font-semibold text-[28px] md:text-[34px] leading-none grad-text inline-block">{f.value}</dd>
                <dd className="mt-2 text-[13px] text-muted leading-snug">{f.label}</dd>
              </div>
            ))}
          </dl>
        </article>
        <article className="mt-5 glass grad-border rounded-[28px] p-6 md:px-9 md:py-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-[13.5px] text-muted">{xai.role}</p>
            <h3 className="mt-1.5 font-disp font-semibold text-[20px] tracking-[-0.01em]">{xai.title}</h3>
            <p className="mt-2 text-[15px] text-ink/80 leading-relaxed max-w-[64ch]">{xai.line}</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Button size="sm" icon="doc" onClick={() => setOpen(xai)}>Read the studies</Button>
            <Button size="sm" icon="github" href={xai.github} aria-label={`${xai.title} on GitHub`}>GitHub</Button>
          </div>
        </article>
      </div>
      <AnimatePresence>{open && <DetailModal key={open.id} item={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
