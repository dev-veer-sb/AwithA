import { useEffect, useState } from 'react';
import { LaceFlap, Twine } from './Lace.jsx';
import Butterflies from './Butterflies.jsx';

// closed -> thread unties -> lace opens both sides -> butterflies burst out ->
// the page appears while they are still flying -> done
const NEXT = {
  untie: ['unfold', 1000],
  unfold: ['flutter', 2800],
  flutter: ['fly', 1300],
  fly: ['done', 3600],
};

export default function Opening({ onTap, onDone }) {
  const [stage, setStage] = useState('closed');

  useEffect(() => {
    if (stage === 'fly') onDone(); // page is usable while butterflies finish
    const step = NEXT[stage];
    if (!step) return undefined;
    const id = setTimeout(() => setStage(step[0]), step[1]);
    return () => clearTimeout(id);
  }, [stage]);

  if (stage === 'done') return null;

  const open = () => {
    if (stage !== 'closed') return;
    setStage('untie');
    onTap(); // music must start from the tap itself
  };

  return (
    <button type="button" className={`opening ${stage}`} onClick={open} aria-label="Tap to open the invitation">
      <span className="backdrop">
        <span className="invitation">
          <span className="kraft">
            <span className="small">Together with<br />their families</span>
            <span className="names">Amrut<em>&amp;</em>Anusha</span>
            <span className="small request">invite you to<br />celebrate their<br />wedding</span>
            <span className="small">Monday<br />28 December 2026<br />9:00 AM</span>
            <span className="small">SBS Garden, Gadag</span>
            <span className="follow">Reception to follow</span>
          </span>
          <span className="flap left"><LaceFlap side="left" /></span>
          <span className="flap right"><LaceFlap side="right" /></span>
          <Twine />
        </span>
        <span className="tap">Tap to untie the thread</span>
      </span>
      {(stage === 'flutter' || stage === 'fly') && <Butterflies />}
    </button>
  );
}
