// One screen that answers a recruiter's first questions: where, how long, what with, and is it real.
import CopyEmail from './CopyEmail'
import { ROLES } from '../data/experience'
import { PROOF, STACK_FIT } from '../data/summary'
import { PROFILE } from '../data/content'

export default function Summary() {
  const h = 'font-semibold text-[16px]'
  return (
    <section id="summary" aria-labelledby="summary-title" className="bg-haze py-14 md:py-16">
      <div className="max-w-page mx-auto px-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <h2 id="summary-title" className="font-disp text-[30px] md:text-[38px] tracking-[-0.02em]">The 30-second version</h2>
          <p className="flex flex-wrap gap-x-6">
            <CopyEmail className="textlink" />
            <a className="textlink" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="textlink" href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </p>
        </div>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-[1.15fr_1.1fr_1fr] gap-x-14 gap-y-10">
          <div>
            <h3 className={h}>Where I’ve worked</h3>
            <ul className="mt-3 border-b border-ink/20">
              {ROLES.map((r) => (
                <li key={r.org} className="border-t border-ink/20 py-3">
                  <p className="font-serif text-[21px] leading-tight">{r.role}</p>
                  <p className="mt-1 text-[15px]">{r.org}</p>
                  <p className="text-[14.5px] text-ink/75">{r.dates}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={h}>What I build with</h3>
            <dl className="mt-3 border-b border-ink/20">
              {STACK_FIT.map((g) => (
                <div key={g.name} className="border-t border-ink/20 py-3">
                  <dt className="text-[14.5px] text-ink/75">{g.name}</dt>
                  <dd className="mt-0.5 text-[16px] font-medium leading-snug">{g.items}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className={h}>Results</h3>
            <ul className="mt-3 border-b border-ink/20 md:max-lg:grid md:max-lg:grid-cols-3 md:max-lg:gap-8 md:max-lg:border-t">
              {PROOF.map((p) => (
                <li key={p.label} className="border-t border-ink/20 md:max-lg:border-t-0">
                  <a href={p.href} className="group grid grid-cols-[84px_1fr] md:max-lg:grid-cols-1 gap-3 items-center py-3">
                    <span className="font-disp text-[38px] leading-none tracking-[-0.03em] text-indigo">{p.value}</span>
                    <span className="text-[15px] leading-snug underline-offset-4 group-hover:underline">{p.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
