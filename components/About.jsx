// About and contact, opened by a drawn landscape: Hyderabad, where I worked, across to the Missouri campus where I studied.
import { Rich } from './ui'
import { Blob } from './Ink'
import { ABOUT, SKILL_GROUPS } from '../data/projects'
import { CREDENTIALS } from '../data/content'

function Minaret({ x, h = 118, w = 13 }) {
  const top = 262 - h
  return (
    <g>
      <rect x={x - w / 2} y={top} width={w} height={h} />
      <rect x={x - w / 2 - 3.5} y={top + 22} width={w + 7} height="5" />
      <rect x={x - w / 2 - 3.5} y={top + 52} width={w + 7} height="5" />
      <path d={`M${x - w / 2 - 1} ${top} C ${x - w / 2 - 3} ${top - 13}, ${x - 1.5} ${top - 13}, ${x} ${top - 25} C ${x + 1.5} ${top - 13}, ${x + w / 2 + 3} ${top - 13}, ${x + w / 2 + 1} ${top} Z`} />
    </g>
  )
}

function Landscape() {
  return (
    <div className="relative h-[230px] md:h-[330px] overflow-hidden bg-paper" role="img" aria-label="Drawing: a plane flying from the Charminar in Hyderabad to a campus bell tower on the Missouri plains">
      <Blob ink="orange" seed={5} calm={0.22} className="left-1/2 -translate-x-1/2 bottom-[22%] w-[130px] h-[130px] md:w-[190px] md:h-[190px]" />
      <svg viewBox="0 0 1440 330" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path fill="rgb(var(--haze))" d="M0 232 C 90 206, 150 226, 230 212 C 330 194, 400 226, 520 222 C 660 216, 740 188, 880 206 C 1010 222, 1110 184, 1240 200 C 1320 210, 1390 196, 1440 204 V330 H0 Z" />
        <path d="M330 150 C 520 20, 860 10, 1090 120" fill="none" stroke="rgb(var(--ink) / .35)" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
        <g className="plane"><path fill="rgb(var(--ink))" d="M15 0 L-11 -9 L-6 0 L-11 9 Z" /></g>
        <g className="birds" fill="none" stroke="rgb(var(--indigo))" strokeWidth="2.6" strokeLinecap="round">
          <path d="M560 96 q8 -8 14 0 q7 -8 15 0" /><path d="M604 116 q6 -6 11 0 q5 -6 11 0" /><path d="M886 90 q7 -7 12 0 q6 -7 13 0" />
        </g>
        <g fill="rgb(var(--indigo))">
          <g className="hyd">
          {/* Charminar */}
          <Minaret x={262} /><Minaret x={372} />
          <path fillRule="evenodd" d="M268 176 H366 V262 H268 Z M292 262 V222 C 292 200, 317 192, 317 186 C 317 192, 342 200, 342 222 V262 Z" />
          <rect x="262" y="170" width="110" height="7" />
          {[280, 296, 312, 328, 344].map((x) => <path key={x} d={`M${x} 170 v-9 q5 -7 10 0 v9 Z`} />)}
          <path d="M298 158 C 294 142, 314 140, 317 128 C 320 140, 340 142, 336 158 Z" />
          {/* old city */}
          <path d="M120 262 V226 H136 C 134 206, 152 206, 155 196 C 158 206, 176 206, 174 226 H190 V262 Z" /><rect x="204" y="232" width="34" height="30" /><rect x="400" y="236" width="44" height="26" />
          </g>
          <g className="mo">
          {/* bell tower */}
          <path fillRule="evenodd" d="M1106 262 V134 H1142 V262 H1134 V178 H1114 V262 Z M1114 142 V166 H1134 V142 Z" /><path d="M1102 134 L1124 112 L1146 134 Z" /><path d="M1118 162 q6 -14 12 0 Z" />
          {/* hall, silo, barn */}
          <path d="M1160 262 V226 L1176 214 L1192 226 L1208 214 L1224 226 L1240 214 L1256 226 V262 Z" />
          <path d="M1306 262 V214 q12 -14 24 0 V262 Z" /><path d="M1334 262 V234 L1356 216 L1378 234 V262 Z" />
          <circle cx="1060" cy="238" r="17" /><rect x="1057" y="246" width="6" height="18" /><circle cx="1286" cy="244" r="12" /><rect x="1284" y="250" width="4" height="14" />
          </g>
          <path d="M0 258 C 160 250, 330 264, 520 256 C 720 246, 880 264, 1060 256 C 1210 250, 1330 262, 1440 254 V286 C 1240 300, 1010 276, 780 288 C 520 302, 260 276, 0 292 Z" />
        </g>
        <path fill="rgb(var(--haze))" d="M0 292 C 260 276, 520 302, 780 288 C 1010 276, 1240 300, 1440 286 V330 H0 Z" />
      </svg>
    </div>
  )
}

export default function About() {
  const d = CREDENTIALS.degree
  return (
    <section id="about" aria-labelledby="about-title">
      <Landscape />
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
