import { useEffect, useState } from 'react';
import Opening from './components/Opening.jsx';
import Countdown from './components/Countdown.jsx';
import Events from './components/Events.jsx';
import Story from './components/Story.jsx';
import ScrollHint from './components/ScrollHint.jsx';
import { Hero, Invite, Venue, Rsvp, Footer } from './components/Sections.jsx';
import { ReadyContext } from './components/Reveal.jsx';
import { useMusic } from './useMusic.js';

export default function App() {
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const { audioProps, playing, play, toggle } = useMusic();

  // no scrolling until the invitation has opened
  useEffect(() => {
    document.body.classList.toggle('locked', !ready);
  }, [ready]);

  return (
    <ReadyContext.Provider value={ready}>
      <Opening onTap={() => { setStarted(true); play(); }} onDone={() => setReady(true)} />
      <main>
        <Hero />
        <Invite />
        <Countdown />
        <Events />
        <Story />
        <Venue />
        <Rsvp />
        <Footer />
      </main>
      <button id="music" type="button" onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}
        className={[started && 'show', playing && 'playing'].filter(Boolean).join(' ')}>
        {playing ? '❚❚' : '▶'}
      </button>
      <ScrollHint visible={ready} />
      <audio {...audioProps} />
    </ReadyContext.Provider>
  );
}
