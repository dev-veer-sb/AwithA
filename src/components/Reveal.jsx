import { createContext, useContext, useEffect, useRef, useState } from 'react';

export const ReadyContext = createContext(false); // true once the invitation has opened

export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ready = useContext(ReadyContext);
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ready) return undefined;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ready]);

  return (
    <Tag ref={ref} className={`${className} fade${shown ? ' in' : ''}`} {...rest}>{children}</Tag>
  );
}
