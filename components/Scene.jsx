// The drawing above About: a robot bowls, Vamshi hits it for six, the stand behind is a runs-per-over chart,
// a loaded bike rides through, and there is chai. One 3.6s loop drives bowler, ball, bat, and scoreboard (see globals.css).
import { Blob } from './Ink'

const RUNS = [6, 9, 4, 11, 8, 14, 7, 5, 10, 13, 6, 8, 12, 9, 15, 7, 11, 5, 9, 13, 16, 10, 7, 12, 14, 8, 11, 17, 12, 15, 9, 13, 18, 14, 11, 16]
const WICKETS = [3, 9, 12, 24, 31]
const c = (v, a) => `rgb(var(--${v})${a ? ` / ${a}` : ''})`

function Floodlight({ x }) {
  return (
    <g>
      <path d={`M${x} 330 V92`} stroke={c('indigo')} strokeWidth="7" />
      <rect x={x - 40} y="50" width="80" height="46" rx="6" fill={c('indigo')} />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} className="lamp" style={{ animationDelay: `${i * 0.23}s` }} cx={x - 25 + (i % 3) * 25} cy={63 + Math.floor(i / 3) * 21} r="7.5" fill="#FFE08A" />)}
    </g>
  )
}

function Bike() {
  const wheel = (x) => (
    <g transform={`translate(${x} 0)`}><g className="spin"><circle r="18" fill="none" stroke={c('ink')} strokeWidth="6" /><path d="M-15 0H15M0 -15V15M-10 -10L10 10M-10 10L10 -10" stroke={c('bg')} strokeWidth="1.6" /></g><circle r="4" fill={c('orange')} /></g>
  )
  return (
    <g className="ride"><g transform="translate(0 388)"><g className="bump">
      <g fill={c('bg', '.55')}><circle className="puff" cx="-34" cy="8" r="6" /><circle className="puff p2" cx="-52" cy="4" r="8" /></g>
      {wheel(0)}{wheel(84)}
      <path d="M0 0 L26 -24 H56 L84 0 M56 -24 L70 -46" fill="none" stroke={c('bg')} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 -30 C 34 -44, 58 -44, 64 -30 L 56 -20 H 30 Z" fill={c('orange')} /><rect x="30" y="-20" width="26" height="15" rx="4" fill={c('ink')} />
      <path d="M-6 -32 H30" stroke={c('ink')} strokeWidth="8" strokeLinecap="round" />
      <path d="M62 -52 L78 -48" stroke={c('ink')} strokeWidth="5" strokeLinecap="round" /><circle cx="80" cy="-38" r="6" fill="#FFE08A" />
      {/* rider and the travel bag */}
      <rect x="-14" y="-72" width="22" height="36" rx="7" fill="#FFE08A" /><path d="M-14 -58 H8" stroke={c('ink')} strokeWidth="2.5" />
      <path d="M14 -36 L22 -68" stroke={c('bg')} strokeWidth="18" strokeLinecap="round" />
      <path d="M22 -66 L42 -54 L66 -52" fill="none" stroke={c('bg')} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 -34 L42 -26 L36 -4" fill="none" stroke={c('ink')} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="28" cy="-90" r="14" fill={c('orange')} /><path d="M32 -96 H43 V-86 H32 Z" fill={c('ink')} />
    </g></g></g>
  )
}

function Batter() {
  const skin = '#9C6238'
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M582 286 L566 309 L560 334 M588 286 L608 307 L612 334" stroke={c('bg')} strokeWidth="13" />
      <path d="M565 313 L561 332 M608 311 L611 332" stroke={c('orange')} strokeWidth="13" />
      <path d="M560 337 H570 M612 337 H623" stroke={c('ink')} strokeWidth="8" />
      <path d="M585 281 L590 247" stroke={c('indigo')} strokeWidth="25" />
      <path d="M592 246 L607 264 L619 262" stroke={skin} strokeWidth="8" />
      <g className="bat"><path d="M619 262 V280" stroke={c('ink')} strokeWidth="6" /><path d="M619 286 V328" stroke="#E8B468" strokeWidth="13" /></g>
      <path d="M592 246 L605 261" stroke={c('indigo')} strokeWidth="11" /><circle cx="619" cy="262" r="6.5" fill={c('bg')} />
      <circle cx="598" cy="218" r="13" fill={skin} />
      <path d="M583 219 A 15.5 15.5 0 0 1 613 213 L621 215 L613 219 Z" fill={c('indigo')} /><path d="M612 221 H604 M612 227 H603" stroke={c('indigo')} strokeWidth="2.4" />
    </g>
  )
}

function Robot() {
  return (
    <g>
      <g className="bowl"><path d="M860 274 V230" stroke={c('indigo')} strokeWidth="11" strokeLinecap="round" /><circle cx="860" cy="228" r="8" fill={c('orange')} /></g>
      <path d="M914 276 L932 296 L924 312" fill="none" stroke={c('indigo')} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="858" y="258" width="58" height="58" rx="13" fill={c('bg')} stroke={c('indigo')} strokeWidth="5" />
      <path d="M872 296 L881 284 L890 291 L902 273" fill="none" stroke={c('teal')} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M887 205 V190" stroke={c('indigo')} strokeWidth="4" /><circle className="lamp" cx="887" cy="187" r="6" fill={c('orange')} />
      <rect x="855" y="204" width="64" height="48" rx="15" fill={c('indigo')} /><rect x="862" y="212" width="46" height="30" rx="10" fill={c('ink')} />
      <g className="blink"><circle cx="875" cy="226" r="5" fill="#7DF0D8" /><circle cx="894" cy="226" r="5" fill="#7DF0D8" /></g>
      <circle cx="870" cy="327" r="12" fill={c('ink')} /><circle cx="904" cy="327" r="12" fill={c('ink')} /><circle cx="870" cy="327" r="4" fill={c('orange')} /><circle cx="904" cy="327" r="4" fill={c('orange')} />
    </g>
  )
}

export default function Scene() {
  return (
    <div className="scene relative h-[300px] md:h-[420px] overflow-hidden" role="img" aria-label="Drawing: a robot bowls a cricket ball to a batter who hits it for six, in front of a stand shaped like a runs-per-over chart, while a biker with a travel bag rides past">
      <Blob ink="orange" seed={5} calm={0.22} className="left-1/2 -translate-x-1/2 top-[13%] w-[150px] h-[150px] md:w-[230px] md:h-[230px]" />
      <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* the stand: runs per over, with a dot for each wicket */}
        <g>
          {RUNS.map((r, i) => <rect key={i} className="run" style={{ animationDelay: `${-i * 0.37}s` }} x={i * 40 + 5} y={312 - r * 8.2} width="30" height={r * 8.2 + 30} rx="4" fill={c('indigo', i % 2 ? '.42' : '.3')} />)}
          {WICKETS.map((i) => <circle key={i} cx={i * 40 + 20} cy={312 - RUNS[i] * 8.2 - 16} r="6" fill={c('indigo')} />)}
        </g>
        <Floodlight x={330} /><Floodlight x={1110} />
        <path d="M0 318 C 260 296, 560 306, 740 304 C 960 302, 1220 298, 1440 316 V420 H0 Z" fill={c('teal')} />
        <path d="M500 330 H940 L972 348 H468 Z" fill="#F2D9A6" />
        {/* chai stall */}
        <g><rect x="1206" y="266" width="112" height="56" fill={c('bg')} /><path d="M1200 266 L1212 236 H1312 L1324 266 Z" fill={c('orange')} /><path d="M1231 236 L1225 266 H1250 L1252 236 Z M1272 236 L1274 266 H1299 L1293 236 Z" fill={c('bg')} />
          <text x="1262" y="303" textAnchor="middle" fontSize="27" fontWeight="600" fill={c('indigo')} style={{ fontFamily: "'Newsreader Variable', serif" }}>chai</text>
          <path className="steam" d="M1330 290 q-6 -9 0 -18 q6 -9 0 -18" fill="none" stroke={c('bg')} strokeWidth="4" strokeLinecap="round" /><path d="M1321 296 H1341 L1338 318 H1324 Z" fill={c('ink')} /></g>
        {/* scoreboard */}
        <g><path d="M742 214 V306" stroke={c('indigo')} strokeWidth="6" /><rect x="684" y="142" width="116" height="74" rx="8" fill={c('ink')} stroke={c('indigo')} strokeWidth="5" />
          <text className="six" x="742" y="198" textAnchor="middle" fontSize="50" fontWeight="600" fill="#FFE08A" style={{ fontFamily: "'Newsreader Variable', serif" }}>SIX</text></g>
        <g stroke={c('bg')} strokeWidth="4.5" strokeLinecap="round"><path d="M520 336 V288 M530 336 V288 M540 336 V288" /></g><path d="M518 286 H542" stroke={c('orange')} strokeWidth="4" strokeLinecap="round" />
        <Robot /><Batter />
        <circle className="ball" r="8" fill="#D92D20" stroke={c('bg')} strokeWidth="2" />
        <path d="M0 362 H1440 V420 H0 Z" fill={c('indigo')} /><path d="M0 408 H1440" stroke={c('bg', '.6')} strokeWidth="4" strokeDasharray="34 26" className="road" />
        <Bike />
      </svg>
    </div>
  )
}
