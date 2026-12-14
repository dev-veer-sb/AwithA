// Original laser-cut lace flap and jute twine, drawn in SVG.
const EDGE = 'M0 0H74C62 72 92 150 148 210C92 270 62 348 74 420H0Z';
const CURVES = [
  [[74, 0], [62, 72], [92, 150], [148, 210]],
  [[148, 210], [92, 270], [62, 348], [74, 420]],
];

const bezier = (p, t) => [0, 1].map((i) =>
  (1 - t) ** 3 * p[0][i] + 3 * (1 - t) ** 2 * t * p[1][i] + 3 * (1 - t) * t ** 2 * p[2][i] + t ** 3 * p[3][i]);

const SCALLOPS = CURVES.flatMap((c) => Array.from({ length: 24 }, (_, i) => bezier(c, (i + 0.5) / 24)));

const ring = (n) => Array.from({ length: n }, (_, i) => (360 / n) * i);

function Rosette({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 30})`}>
      <circle r="33" fill="#fff" />
      {ring(20).map((a) => <circle key={a} cy="-28" r="2.6" fill="#000" transform={`rotate(${a})`} />)}
      {ring(10).map((a) => <ellipse key={a} cy="-16" rx="4.2" ry="8" fill="#000" transform={`rotate(${a})`} />)}
      {ring(10).map((a) => <circle key={a} cy="-21" r="1.4" fill="#000" transform={`rotate(${a + 18})`} />)}
      {ring(6).map((a) => <circle key={a} cy="-5" r="2.2" fill="#000" transform={`rotate(${a})`} />)}
    </g>
  );
}

export function LaceFlap({ side }) {
  return (
    <svg viewBox="0 0 150 420" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id={`net-${side}`} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#fff" />
          <path d="M6 1.2L10.8 6L6 10.8L1.2 6Z" fill="#000" />
          <circle r="1.7" fill="#000" /><circle cx="12" r="1.7" fill="#000" />
          <circle cy="12" r="1.7" fill="#000" /><circle cx="12" cy="12" r="1.7" fill="#000" />
        </pattern>
        <mask id={`cut-${side}`} maskUnits="userSpaceOnUse" x="-10" y="-10" width="180" height="440">
          <path d={EDGE} fill={`url(#net-${side})`} />
          <path d={EDGE} fill="none" stroke="#fff" strokeWidth="9" />
          <path d={EDGE} fill="none" stroke="#000" strokeWidth="2.4" strokeDasharray="1 6" strokeLinecap="round" />
          <Rosette x={28} y={52} r={32} />
          <Rosette x={52} y={140} r={24} />
          <Rosette x={40} y={210} r={38} />
          <Rosette x={52} y={280} r={24} />
          <Rosette x={28} y={368} r={32} />
          <Rosette x={106} y={210} r={20} />
          {SCALLOPS.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="6.2" fill="#fff" />
              <circle cx={x} cy={y} r="2.3" fill="#000" />
            </g>
          ))}
          <rect x="0" y="0" width="5" height="420" fill="#fff" />
        </mask>
      </defs>
      <rect x="-10" y="-10" width="180" height="440" fill="#fdfbf6" mask={`url(#cut-${side})`} />
    </svg>
  );
}

function Rope({ d, className }) {
  return (
    <g className={className}>
      <path d={d} stroke="#8d6b42" strokeWidth="4.6" />
      <path d={d} stroke="#c9a976" strokeWidth="3.2" />
      <path d={d} stroke="#8d6b42" strokeWidth="3.2" strokeDasharray="1.2 3.4" strokeLinecap="butt" />
    </g>
  );
}

export function Twine() {
  return (
    <svg className="twine" viewBox="0 0 300 160" fill="none" strokeLinecap="round" aria-hidden="true">
      <Rope className="band-l" d="M-4 74C50 80 100 72 150 80" />
      <Rope className="band-l" d="M-4 86C55 90 105 82 150 80" />
      <Rope className="band-r" d="M150 80C200 72 250 84 304 76" />
      <Rope className="band-r" d="M150 80C195 86 250 92 304 88" />
      <Rope className="loop-l" d="M150 80C120 45 80 40 82 62C84 86 125 88 150 80" />
      <Rope className="loop-r" d="M150 80C178 48 222 38 220 62C218 86 178 90 150 80" />
      <Rope className="tail-l" d="M150 80C140 105 112 112 102 148" />
      <Rope className="tail-r" d="M150 80C165 108 188 112 194 152" />
      <g className="knot"><ellipse cx="150" cy="80" rx="9" ry="7" fill="#b8955f" stroke="#8d6b42" strokeWidth="2" /></g>
    </svg>
  );
}
