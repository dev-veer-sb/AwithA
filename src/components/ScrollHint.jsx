import { useEffect, useState } from 'react';

// Floating "scroll down" hand. Tap it to scroll the page down by most of a screen.
// It hides itself near the bottom of the page.
export default function ScrollHint({ visible }) {
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const check = () => {
      const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setAtEnd(left < 120);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  const scrollDown = () => window.scrollBy({ top: Math.round(window.innerHeight * 0.8), behavior: 'smooth' });

  return (
    <button type="button" className={`scroll-hint${visible && !atEnd ? ' show' : ''}`}
      onClick={scrollDown} aria-label="Scroll down">
      <svg viewBox="0 0 48 64" aria-hidden="true">
        <path className="trail" d="M24 2V14M24 8L19 13M24 8L29 13" />
        <g className="hand">
          <path d="M18 30V16.5a3.2 3.2 0 0 1 6.4 0V28l.6-.2V24a3.2 3.2 0 0 1 6.4 0v4l.4-.1a3.2 3.2 0 0 1 6.2 1.2V36c0 8-4 14-11 14h-1c-5 0-8-2.8-10.500-7.500L10 35.500a3 3 0 0 1 5-3.200Z" />
        </g>
      </svg>
      <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7l7 7 7-7M5 13l7 7 7-7" /></svg>
      <span>Scroll</span>
    </button>
  );
}
