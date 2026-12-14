import { useState } from 'react';

function Flower({ x, y, color }) {
  return (
    <>
      <circle cx={x} cy={y} r="9" fill={color} stroke="#d96f00" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx={x} cy={y} r="4.5" fill="#ffc43d" />
    </>
  );
}

function Toran() {
  return (
    <span id="toran" aria-hidden="true">
      <svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMin slice">
        <path d="M0 8H400" stroke="#2e7d4f" strokeWidth="5" />
        {Array.from({ length: 11 }, (_, n) => {
          const x = n * 40;
          const len = n % 2 ? 3 : 5;
          return (
            <g key={n} className="strand" style={{ animationDelay: `-${n * 0.37}s` }}>
              {Array.from({ length: len }, (_, k) => (
                <Flower key={k} x={x} y={20 + k * 17} color={k % 2 ? '#ffb300' : '#f57c00'} />
              ))}
              <path d={`M${x} ${20 + len * 17 - 8}q-11 12 0 26q11-14 0-26z`} fill="#2e7d4f" />
            </g>
          );
        })}
        {Array.from({ length: 20 }, (_, i) => (
          <Flower key={i} x={10 + i * 20} y={10} color={i % 2 === 0 ? '#f57c00' : '#e8957c'} />
        ))}
      </svg>
    </span>
  );
}

export default function Gate({ onOpen, onOpened }) {
  const [stage, setStage] = useState('closed');
  if (stage === 'removed') return null;

  const open = () => {
    if (stage !== 'closed') return;
    setStage('open');
    onOpen();
    setTimeout(() => { setStage('gone'); onOpened(); }, 1700);
    setTimeout(() => setStage('removed'), 2700);
  };

  const cls = stage === 'closed' ? '' : stage === 'open' ? 'open' : 'open gone';

  return (
    <button id="gate" type="button" className={cls} onClick={open} aria-label="Tap to open the doors">
      <span id="glow" />
      <span className="door l"><span className="initial">A</span></span>
      <span className="door r"><span className="initial">A</span></span>
      <Toran />
      <span className="gate-top">ಶುಭ ವಿವಾಹ</span>
      <span className="tap">Tap to open the doors</span>
    </button>
  );
}
