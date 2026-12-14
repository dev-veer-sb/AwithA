import { useMemo } from 'react';

const COLORS = [
  ['#fdfbf6', '#d9bd98'], ['#e8a87c', '#9c4f36'], ['#f2cf7a', '#a9791a'],
  ['#c29c75', '#6b4226'], ['#f3c6bd', '#a8655a'],
];
const COUNT = 26;

const rand = (min, max) => min + Math.random() * (max - min);

// a new random route for every butterfly, every visit
function makeFlight(i) {
  const points = [
    [rand(35, 65), rand(35, 60)],   // start: out of the card
    [rand(0, 92), rand(5, 90)],
    [rand(0, 92), rand(0, 85)],
    [rand(-10, 100), rand(-5, 80)],
    [rand(-20, 110), -20],          // leave over the top
  ];
  const style = {
    '--size': `${rand(30, 66)}px`,
    '--time': `${rand(3.3, 4.3)}s`,
    '--delay': `${rand(0, 0.5)}s`,
    '--flap': `${rand(0.16, 0.3)}s`,
  };
  points.forEach(([x, y], n) => {
    style[`--x${n}`] = `${x}vw`;
    style[`--y${n}`] = `${y}vh`;
    const [nx, ny] = points[n + 1] || [x, y - 10];
    // turn the head towards the next point, without somersaulting
    const angle = (Math.atan2(nx - x, y - ny) * 180) / Math.PI;
    style[`--r${n}`] = `${Math.max(-70, Math.min(70, angle))}deg`;
  });
  return { id: i, style, colors: COLORS[i % COLORS.length] };
}

function Wing({ fill, edge }) {
  return (
    <>
      <path d="M30 26C22 6 4 0 2 10C0 22 12 32 30 30Z" fill={fill} stroke={edge} strokeWidth="1.6" />
      <path d="M30 30C14 30 6 40 10 48C15 57 28 46 30 34Z" fill={fill} stroke={edge} strokeWidth="1.6" />
      <circle cx="11" cy="13" r="3" fill={edge} />
      <circle cx="17" cy="44" r="2.4" fill={edge} />
    </>
  );
}

export default function Butterflies() {
  const flights = useMemo(() => Array.from({ length: COUNT }, (_, i) => makeFlight(i)), []);

  return (
    <span className="butterflies" aria-hidden="true">
      {flights.map(({ id, style, colors: [fill, edge] }) => (
        <span className="butterfly" key={id} style={style}>
          <svg viewBox="0 0 60 56">
            <g className="wing"><Wing fill={fill} edge={edge} /></g>
            <g transform="translate(60 0) scale(-1 1)"><g className="wing"><Wing fill={fill} edge={edge} /></g></g>
            <path d="M30 20V44M30 21Q26 12 22 10M30 21Q34 12 38 10" stroke="#3f2616" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </svg>
        </span>
      ))}
    </span>
  );
}
