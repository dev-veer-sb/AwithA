import { useEffect, useRef, useState } from 'react';
import { SONG_SOURCES } from './data.js';

export function useMusic() {
  const audio = useRef(null);
  const index = useRef(0);
  const wanted = useRef(false);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const a = audio.current;
    wanted.current = true;
    if (!a.getAttribute('src')) a.src = SONG_SOURCES[index.current];
    a.play()?.catch(() => {});
  };

  const toggle = () => {
    if (audio.current.paused) play();
    else { wanted.current = false; audio.current.pause(); }
  };

  const onError = () => {
    if (index.current >= SONG_SOURCES.length - 1) return;
    index.current += 1;
    audio.current.src = SONG_SOURCES[index.current];
    if (wanted.current) play();
  };

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) audio.current.pause();
      else if (wanted.current) play();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const audioProps = {
    ref: audio, loop: true, preload: 'none', onError,
    onPlaying: () => setPlaying(true), onPause: () => setPlaying(false),
  };

  return { audioProps, playing, play, toggle };
}
