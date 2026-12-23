'use client'
import { Button, Icon } from './ui'
import { Stroke, replayInk } from './Ink'
import { PROFILE } from '../data/content'
import { PROJECTS } from '../data/projects'

export default function Hero() {
  const live = PROJECTS.filter((p) => p.live)
  return (
    <section id="home" aria-labelledby="hero-title" className="pt-[190px] md:pt-[236px] pb-16 md:pb-24">
      <div className="max-w-page mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-16 lg:gap-14 items-center">
          <div>
            <p className="text-[16px] text-muted">AI Engineer</p>
            <h1 id="hero-title" className="mt-3 font-disp font-normal text-[clamp(42px,6.3vw,84px)] leading-[1.02] tracking-[-0.032em]">
              <span className="relative inline-block">
                I build AI that reads
                <Stroke ink="teal" viewBox="0 0 40 40" start={[0.1, 0.9]} className="hidden sm:block w-[.5em] h-[.5em] -right-[.56em] -top-[.1em]">
                  <path pathLength="1" strokeWidth="4.5" d="M3 26 L 7 6" style={{ '--t': '.2s' }} />
                  <path pathLength="1" strokeWidth="4.5" d="M14 30 L 28 10" style={{ '--t': '.2s', '--w': '.14s' }} />
                  <path pathLength="1" strokeWidth="4.5" d="M19 38 L 38 31" style={{ '--t': '.2s', '--w': '.28s' }} />
                </Stroke>
              </span>
              <br />
              <span className="relative inline-block">
                before it answers.
                <Stroke ink="indigo" viewBox="0 0 400 24" start={[0, 0.5]} className="left-0 w-full h-[.24em] -bottom-[.13em]">
                  <path pathLength="1" strokeWidth="7" d="M4 14 C 90 4, 260 3, 395 9" style={{ '--t': '.5s' }} />
                  <path pathLength="1" strokeWidth="5" d="M395 9 C 320 12, 260 15, 210 21" style={{ '--t': '.3s', '--w': '.46s' }} />
                </Stroke>
              </span>
            </h1>
            <p className="mt-9 font-serif text-[21px] md:text-[23px] leading-[1.5] text-ink/85 max-w-[36em]">
              Code, contracts, policies, a day’s plans. I’m Vamshi, and for 5+ years I’ve built AI agents, full-stack apps, and the data pipelines underneath them.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#work" variant="grad">See my work</Button>
              <Button href="#research">Read my paper</Button>
              <Button href={`mailto:${PROFILE.email}`}>Email me</Button>
            </div>
          </div>
          <div className="relative w-[250px] md:w-[310px] mx-auto">
            <img src="/images/profile.webp" width="480" height="480" alt="Vamshi Krishna Balupari" className="w-full aspect-square rounded-full object-cover" />
            <Stroke ink="orange" viewBox="0 0 200 200" start={[0.86, 0.1]} className="-inset-[8%] w-[116%] h-[116%]">
              <path pathLength="1" strokeWidth="5.5" d="M172 34 C 140 2, 72 -2, 34 38 C -4 78, 2 150, 54 182 C 106 212, 184 182, 194 116 C 200 70, 170 26, 118 12" style={{ '--t': '.95s' }} />
              <path pathLength="1" strokeWidth="3" d="M118 12 C 84 4, 46 14, 22 48" style={{ '--t': '.35s', '--w': '.86s' }} />
            </Stroke>
            <button type="button" onClick={replayInk} aria-label="Replay the ink animation" title="Replay the ink" className="motion-reduce:hidden absolute -right-3 bottom-0 grid place-items-center w-11 h-11 rounded-full text-muted hover:text-ink hover:-rotate-45 transition">
              <Icon name="flip" className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mt-20 md:mt-28 border-t border-ink/15 pt-6 md:flex gap-10">
          <h2 className="text-[16px] font-semibold shrink-0 md:w-[190px] md:pt-2">Running right now</h2>
          <ul className="mt-3 md:mt-0 flex flex-wrap gap-x-8 gap-y-1">
            {live.map((p) => (
              <li key={p.id}><a href={p.live.href} target="_blank" rel="noopener noreferrer" className="textlink !font-serif !font-normal !text-[21px]">{p.title}<span className="sr-only"> (opens the live app in a new tab)</span></a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
