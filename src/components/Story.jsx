import Reveal from './Reveal.jsx';
import { useEffect, useRef, useState } from 'react';
import { STORY } from '../data.js';
import { Heading, Photo } from './Common.jsx';

const TILT = [0, 4, -5, 3, -3, 2, -4];

export default function Story() {
  const [order, setOrder] = useState(() => STORY.map((_, i) => i));
  const [fly, setFly] = useState(0); // -1 left, 1 right, 0 resting
  const [visible, setVisible] = useState(false);
  const stack = useRef(null);
  const startX = useRef(null);
  const swiped = useRef(false);

  const next = (dir = 1) => setFly((f) => f || dir);

  useEffect(() => {
    if (!fly) return undefined;
    const id = setTimeout(() => {
      setOrder(([top, ...rest]) => [...rest, top]);
      setFly(0);
    }, 550);
    return () => clearTimeout(id);
  }, [fly]);

  useEffect(() => {
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0.5 });
    io.observe(stack.current);
    return () => io.disconnect();
  }, []);

  // auto-advance; the timer restarts after every change
  useEffect(() => {
    if (!visible) return undefined;
    const id = setTimeout(() => next(), 3800);
    return () => clearTimeout(id);
  }, [visible, order]);

  const onPointerUp = (ev) => {
    if (startX.current !== null && Math.abs(ev.clientX - startX.current) > 35) {
      swiped.current = true;
      next(ev.clientX > startX.current ? 1 : -1);
    }
    startX.current = null;
  };

  return (
    <section>
      <Reveal><Heading kicker="Moments" title="Our Story" /></Reveal>
      <Reveal>
      <div className="stack" ref={stack} role="button" tabIndex={0} aria-label="Show next photo"
        onPointerDown={(ev) => { startX.current = ev.clientX; swiped.current = false; }}
        onPointerUp={onPointerUp}
        onClick={() => { if (!swiped.current) next(); }}
        onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); next(); } }}>
        {STORY.map(([id, caption], i) => {
          const pos = order.indexOf(i);
          const leaving = pos === 0 && fly !== 0;
          return (
            <figure className="pola" key={id} style={{
              zIndex: STORY.length - pos,
              opacity: leaving || pos > 3 ? 0 : 1,
              transform: leaving
                ? `translateX(${fly * 130}%) rotate(${fly * 24}deg)`
                : `rotate(${TILT[pos]}deg) translateY(${Math.min(pos, 3) * 4}px)`,
            }}>
              <Photo id={id} alt={caption} />
              <p>{caption}</p>
            </figure>
          );
        })}
      </div>
      </Reveal>
      <p className="hint">Tap or swipe the photo</p>
    </section>
  );
}
