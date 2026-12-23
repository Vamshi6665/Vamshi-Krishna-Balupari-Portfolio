// About, opened by a drawing of what I enjoy: cricket, data, robots, bikes, travel, and chai.
import { Rich } from './ui'
import Scene from './Scene'
import { ABOUT, SKILL_GROUPS } from '../data/projects'
import { CREDENTIALS } from '../data/content'

export default function About() {
  const d = CREDENTIALS.degree
  return (
    <section id="about" aria-labelledby="about-title">
      <Scene />
      <div className="bg-haze pt-10 pb-20 md:pb-28">
        <div className="max-w-page mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-14 lg:gap-20">
            <div>
              <h2 id="about-title" className="font-disp text-[32px] md:text-[40px] tracking-[-0.02em]">About</h2>
              <div className="mt-6 space-y-5 font-serif text-[20px] md:text-[21.5px] leading-[1.55] max-w-[36em]">
                {ABOUT.bio.map((p) => <p key={p}><Rich text={p} /></p>)}
                <p>Away from work, I follow cricket and dig through IPL data for fun. I also love bikes, travel, and good food.</p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-[17px]">Education</h3>
              <p className="mt-3 font-serif text-[20px] leading-snug">{d.name}</p>
              <p className="mt-1 text-[15px] text-ink/75">{d.school}</p>
              <p className="text-[15px] text-ink/75">{d.dates}, {d.detail}</p>
              <h3 className="mt-9 font-semibold text-[17px]">Certifications</h3>
              <ul className="mt-3">
                {CREDENTIALS.certs.map((c) => <li key={c.code} className="border-t border-ink/15 py-2.5 flex justify-between gap-4 text-[15px]"><span className="font-medium">{c.name}</span><span className="text-ink/75 shrink-0">{c.org} {c.code}</span></li>)}
              </ul>
            </div>
          </div>
          <h3 className="mt-16 font-disp text-[26px] tracking-[-0.015em]">What I work with</h3>
          <dl className="mt-5 grid md:grid-cols-2 gap-x-16">
            {SKILL_GROUPS.map((g) => (
              <div key={g.name} className="border-t border-ink/15 py-4 grid grid-cols-[130px_1fr] gap-4 text-[15px] leading-relaxed">
                <dt className="font-semibold">{g.name}</dt><dd className="text-ink/80">{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
