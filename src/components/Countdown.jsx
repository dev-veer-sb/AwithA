import Reveal from './Reveal.jsx';
import { useEffect, useState } from 'react';
import { MUHURTHAM } from '../data.js';
import { Heading } from './Common.jsx';

const secondsLeft = () => Math.max(0, Math.floor((MUHURTHAM - Date.now()) / 1000));
const TITLE = 'Amrut weds Anusha';
const PLACE = 'SBS Garden, Mundargi Road, Gadag';
const INFO = 'Muhurtham 9:00 AM. Ceremony and reception 12:00 PM.';
const GCAL = 'https://calendar.google.com/calendar/render?action=TEMPLATE&dates=20261228T033000Z/20261228T093000Z'
  + `&text=${encodeURIComponent(TITLE)}&location=${encodeURIComponent(PLACE)}&details=${encodeURIComponent(INFO)}`;

const ICS = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Amrut Anusha//Wedding//EN', 'BEGIN:VEVENT',
  'UID:amrut-anusha-20261228@wedding', 'DTSTAMP:20261214T000000Z', 'DTSTART:20261228T033000Z', 'DTEND:20261228T093000Z',
  `SUMMARY:${TITLE}`, `LOCATION:${PLACE.replace(/,/g, '\\,')}`, `DESCRIPTION:${INFO}`,
  'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding tomorrow', 'END:VALARM',
  'END:VEVENT', 'END:VCALENDAR',
].join('\r\n');
const ICS_URL = `data:text/calendar;charset=utf-8,${encodeURIComponent(ICS)}`;

function Digit({ value }) {
  return (
    <span className="col" style={{ transform: `translateY(${-36 * value}px)` }}>
      {Array.from({ length: 10 }, (_, n) => <i key={n}>{n}</i>)}
    </span>
  );
}

export default function Countdown() {
  const [t, setT] = useState(secondsLeft);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setT(secondsLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    ['Days', t / 86400], ['Hours', (t / 3600) % 24], ['Minutes', (t / 60) % 60], ['Seconds', t % 60],
  ];

  return (
    <section>
      <Reveal>
        <Heading kicker="Counting down to" title={t ? 'The Muhurtham' : 'The Muhurtham is here!'} />
      </Reveal>
      <Reveal className="count" role="timer">
        {units.map(([label, v]) => {
          const s = String(Math.floor(v)).padStart(2, '0');
          return (
            <div className="unit" key={label}>
              <div className="digits" aria-label={s}>
                {[...s].map((d, i) => <Digit key={i} value={Number(d)} />)}
              </div>
              <small>{label}</small>
            </div>
          );
        })}
      </Reveal>
      <Reveal>
        <button className="btn gold" type="button" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          📅 Add to calendar
        </button>
        <div id="calMenu" className={menu ? 'show' : ''}>
          <a className="btn alt" href={GCAL} target="_blank" rel="noopener">Google Calendar</a>
          <a className="btn alt" href={ICS_URL} download="Amrut-weds-Anusha.ics">Apple / Outlook</a>
        </div>
      </Reveal>
    </section>
  );
}
