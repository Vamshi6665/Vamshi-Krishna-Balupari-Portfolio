// The drawing above About: a flight from Hyderabad, where I worked, to the Missouri campus where I studied.
import { Blob } from './Ink'

const c = (v, a) => `rgb(var(--${v})${a ? ` / ${a}` : ''})`
const LIT = '#FFE08A'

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

function Cloud({ x, y, s = 1, slow }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path className={slow ? 'cloud slow' : 'cloud'} fill="#fff" fillOpacity=".85" d="M0 0 H118 A20 20 0 0 0 112 -39 A33 33 0 0 0 52 -52 A27 27 0 0 0 12 -36 A19 19 0 0 0 0 0 Z" /></g>
}

function Flag({ x, children }) {
  return <g transform={`translate(${x} 150)`}><path d="M0 112 V-4" stroke={c('ink')} strokeWidth="4" strokeLinecap="round" /><circle cy="-6" r="4" fill={LIT} /><g className="flag" transform="translate(2 0)">{children}</g></g>
}

function Plane() {
  return (
    <g className="flight"><g transform="scale(1.15)">
      <path d="M-44 -4 L-60 -31 H-46 L-24 -6 Z" fill={c('orange')} />
      <path d="M-52 -3 C -44 -13, 20 -14, 38 -11 C 54 -8, 60 -1, 56 3 C 50 9, 20 11, -20 9 C -40 7, -54 3, -52 -3 Z" fill="#fff" stroke={c('indigo')} strokeWidth="2.5" />
      <path d="M-50 3 C -20 7, 30 7, 56 2 C 50 9, 20 11, -20 9 C -36 7, -46 6, -50 3 Z" fill={c('indigo')} />
      {[-26, -16, -6, 4, 14, 24].map((x) => <circle key={x} cx={x} cy="-4" r="2.5" fill={c('indigo')} />)}
      <path d="M38 -8 L48 -5 L40 -3 Z" fill={c('ink')} />
      <path d="M8 3 L-22 31 H-8 L26 4 Z" fill={c('orange')} /><path d="M-40 -1 L-56 8 H-46 L-28 0 Z" fill={c('orange')} />
    </g></g>
  )
}

export default function FlightScene() {
  return (
    <div className="scene relative h-[300px] md:h-[420px] overflow-hidden" role="img" aria-label="Drawing: a plane flies from the Charminar in Hyderabad, India to a campus bell tower in Missouri, USA">
      <Blob ink="orange" seed={5} calm={0.22} className="left-1/2 -translate-x-1/2 top-[34%] w-[150px] h-[150px] md:w-[230px] md:h-[230px]" />
      <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <Cloud x={90} y={120} s={1.05} /><Cloud x={520} y={150} s={0.7} slow /><Cloud x={820} y={210} s={0.85} /><Cloud x={1250} y={130} s={1.1} slow />
        <path fill="#A8D0BC" d="M0 322 C 90 292, 150 314, 230 298 C 330 278, 400 312, 520 306 C 660 300, 740 268, 880 288 C 1010 306, 1110 264, 1240 282 C 1320 292, 1390 276, 1440 286 V420 H0 Z" />
        {['wide', 'narrow'].map((k) => {
          const d = k === 'wide' ? 'M372 186 C 540 30, 880 24, 1066 128' : 'M585 186 C 650 80, 800 76, 868 132'
          return (
            <g key={k} className={`route-${k}`} fill="none" strokeLinecap="round">
              <path d={d} stroke={c('ink', '.32')} strokeWidth="3" strokeDasharray="2 11" />
              <path className="trail" d={d} pathLength="1" stroke="#fff" strokeWidth="6" />
            </g>
          )
        })}
        <g transform="translate(0 90)">
          <g className="hyd">
            <g fill={c('indigo')}>
              <Minaret x={262} /><Minaret x={372} />
              <path fillRule="evenodd" d="M268 176 H366 V262 H268 Z M292 262 V222 C 292 200, 317 192, 317 186 C 317 192, 342 200, 342 222 V262 Z" />
              <rect x="262" y="170" width="110" height="7" />
              {[280, 296, 312, 328, 344].map((x) => <path key={x} d={`M${x} 170 v-9 q5 -7 10 0 v9 Z`} />)}
              <path d="M298 158 C 294 142, 314 140, 317 128 C 320 140, 340 142, 336 158 Z" />
              <path d="M120 262 V226 H136 C 134 206, 152 206, 155 196 C 158 206, 176 206, 174 226 H190 V262 Z" /><rect x="204" y="232" width="34" height="30" />
            </g>
            <path d="M292 262 V222 C 292 200, 317 192, 317 186 C 317 192, 342 200, 342 222 V262 Z" fill={c('orange')} />
            {[262, 372].map((x) => <rect key={x} className="lamp" x={x - 3} y="180" width="6" height="11" rx="3" fill={LIT} />)}
            {[142, 163, 212, 224].map((x, i) => <rect key={x} className="lamp" style={{ animationDelay: `${i * 0.3}s` }} x={x} y="240" width="7" height="10" fill={LIT} />)}
            <rect x="394" y="228" width="50" height="34" fill={c('teal')} /><path d="M388 228 H450 L440 212 H398 Z" fill={c('orange')} />
            <Flag x={418 - 190 + 10}><path d="M0 0 q12 -5 24 0 t24 0 v10 q-12 5 -24 0 t-24 0 Z" fill="#FF9933" /><path d="M0 10 q12 -5 24 0 t24 0 v10 q-12 5 -24 0 t-24 0 Z" fill="#fff" /><path d="M0 20 q12 -5 24 0 t24 0 v10 q-12 5 -24 0 t-24 0 Z" fill="#138808" /><circle cx="24" cy="15" r="3.6" fill="none" stroke="#000080" strokeWidth="1.6" /></Flag>
          </g>
          <g className="mo">
            <g fill={c('indigo')}>
              <path d="M1106 262 V134 H1142 V262 Z" /><path d="M1100 134 L1124 108 L1148 134 Z" />
              <path d="M1306 262 V214 q12 -14 24 0 V262 Z" />
            </g>
            <path d="M1114 142 H1134 V166 H1114 Z" fill={LIT} /><path className="bell" d="M1117 161 q7 -20 14 0 Z" fill={c('ink')} /><path d="M1114 178 H1134 V262 H1114 Z" fill={c('haze', '.35')} />
            <path d="M1160 262 V226 L1176 214 L1192 226 L1208 214 L1224 226 L1240 214 L1256 226 V262 Z" fill={c('orange')} />
            {[1170, 1190, 1210, 1230].map((x, i) => <rect key={x} className="lamp" style={{ animationDelay: `${i * 0.25}s` }} x={x} y="236" width="9" height="12" fill={LIT} />)}
            <path d="M1334 262 V234 L1356 216 L1378 234 V262 Z" fill="#B93A1E" /><rect x="1348" y="242" width="16" height="20" fill="#fff" />
            <circle cx="1052" cy="238" r="18" fill={c('teal')} /><rect x="1049" y="246" width="6" height="18" fill={c('ink')} /><circle cx="1286" cy="244" r="13" fill={c('teal')} /><rect x="1284" y="250" width="4" height="14" fill={c('ink')} />
            <Flag x={1076}><g transform="translate(-54 0)"><path d="M6 0 q12 -5 24 0 t24 0 v30 q-12 5 -24 0 t-24 0 Z" fill="#fff" />{[0, 8.6, 17.2, 25.8].map((y) => <path key={y} d={`M6 ${y} q12 -5 24 0 t24 0 v4.3 q-12 5 -24 0 t-24 0 Z`} fill="#B22234" />)}<path d="M54 0 q-10 5 -22 1 v16 q12 4 22 0 Z" fill="#3C3B6E" /></g></Flag>
          </g>
        </g>
        <path fill={c('teal')} d="M0 350 C 160 342, 330 356, 520 348 C 720 338, 880 356, 1060 348 C 1210 342, 1330 354, 1440 346 V420 H0 Z" />
        <path fill={c('indigo')} d="M0 392 C 260 376, 520 402, 780 388 C 1010 376, 1240 400, 1440 386 V420 H0 Z" />
        <Plane />
      </svg>
    </div>
  )
}
