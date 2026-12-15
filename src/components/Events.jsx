import Reveal from './Reveal.jsx';
import { useRef, useState } from 'react';
import { EVENTS } from '../data.js';
import { Heading, EVE_Photo, Photo } from './Common.jsx';

export default function Events() {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = track.current;
    const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
    const gaps = [...el.children].map((c) => {
      const r = c.getBoundingClientRect();
      return Math.abs(r.left + r.width / 2 - mid);
    });
    setActive(gaps.indexOf(Math.min(...gaps)));
  };

  const goTo = (i) => {
    const el = track.current;
    const c = el.children[i];
    el.scrollTo({ left: c.offsetLeft - el.offsetLeft - (el.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' });
  };

  return (
    <section className="events">
      <Reveal><Heading kicker="Join the celebrations" title="Wedding Events" /></Reveal>
      <Reveal>
      <div className="track" ref={track} onScroll={onScroll}>
        {EVENTS.map((ev) => (
          <article className="card" key={ev.name} style={{ '--c': ev.color, flexBasis: '82%' }}>
            <EVE_Photo id={ev.photo} shape="card" />
            <div className="strip" />
            <div className="body">
              <h3>{ev.name}</h3>
              <div className="when">{ev.date}<br />{ev.time}</div>
              <div className="where">📍 {ev.venue}</div>
              {/* <div className="chip">
                <b>Dress code</b>
                {ev.dress.map((line) => <div key={line}>{line}</div>)}
              </div> */}
            </div>
          </article>
        ))}
      </div>
      </Reveal>
      <div className="dots">
        {EVENTS.map((ev, i) => (
          <button key={ev.name} type="button" aria-label={`Event ${i + 1}`}
            className={i === active ? 'on' : ''} onClick={() => goTo(i)} />
        ))}
      </div>
      <p className="hint">Swipe to see all events</p>
    </section>
  );
}
