import { PHOTOS } from '../data.js';
import { EVENT_PHOTOS } from '../data.js';


export function Photo({ id, alt = '', shape = 'polaroid' }) {
  const p = PHOTOS[id];
  return (
    <div className="ph">
      <img src={p.src} alt={alt} style={{ objectPosition: p[shape] }} draggable="false" />
    </div>
  );
}

export function EVE_Photo({ id, alt = '', shape = 'polaroid' }) {
  const p = EVENT_PHOTOS[id];
  return (
    <div className="ph">
      <img src={p.src} alt={alt} style={{ objectPosition: p[shape] }} draggable="false" />
    </div>
  );
}

export function Heading({ kicker, title }) {
  return (
    <>
      <div className="kicker">{kicker}</div>
      <h2>{title}</h2>
      <div className="rule">❁</div>
    </>
  );
}
