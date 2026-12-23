// Roles down the page, each with its projects folded inside. Plain <details>, so it works without JavaScript.
import { ROLES, ROLE_PROJECTS } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="pt-4 pb-20 md:pb-24">
      <div className="max-w-page mx-auto px-5 md:px-8">
        <h2 id="exp-title" className="font-disp text-[32px] md:text-[40px] tracking-[-0.02em]">Experience</h2>
        <div className="mt-10">
          {ROLES.map((r, k) => (
            <article key={r.org} className="border-t border-ink/15 py-10 grid lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-6 lg:gap-16">
              <div>
                <h3 className="font-disp text-[28px] leading-[1.12] tracking-[-0.018em]">{r.org}</h3>
                <p className="mt-2 font-semibold text-[16px]">{r.role}</p>
                <p className="mt-1 text-[15px] text-muted">{r.dates}</p>
                {r.place && <p className="text-[15px] text-muted">{r.place}</p>}
                <p className="mt-4 font-serif text-[18.5px] leading-[1.5] text-ink/85">{r.front}</p>
              </div>
              <div>
                {r.results && (
                  <dl className="mb-6 grid sm:grid-cols-3 gap-x-8 gap-y-4">
                    {r.results.map((m) => <div key={m.label} className="flex flex-col-reverse justify-end"><dt className="mt-1.5 text-[14.5px] leading-snug text-muted">{m.label}</dt><dd className="font-disp text-[38px] leading-none tracking-[-0.03em] text-indigo">{m.value}</dd></div>)}
                  </dl>
                )}
                {ROLE_PROJECTS.filter((p) => p.via === r.org).map((p, i) => (
                  <details key={p.title} open={i === 0 && ROLE_PROJECTS.filter((x) => x.via === r.org).length > 1} className="border-b border-ink/15 first:border-t lg:first:border-t-0">
                    <summary className="flex items-start justify-between gap-5 py-5 hover:text-indigo">
                      <span>
                        <span className="block text-[15px] text-muted">{p.client}</span>
                        <span className="block mt-0.5 font-semibold text-[18px] leading-snug">{p.title}</span>
                      </span>
                      <svg className="plus w-5 h-5 mt-3 shrink-0" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 3v14M3 10h14" /></svg>
                    </summary>
                    <div className="pb-7">
                      <p className="font-serif text-[19px] leading-[1.5]">{p.line}</p>
                      <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-orange text-[16px] leading-relaxed text-ink/85 max-w-[62ch]">
                        {p.points.map((t) => <li key={t}>{t}</li>)}
                      </ul>
                      <p className="mt-4 text-[14.5px] text-muted">{p.stack.join(', ')}</p>
                    </div>
                  </details>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
