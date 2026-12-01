'use client';

import { useContext, useEffect, useState } from 'react';
import { IntroReadyContext } from './HomeIntro';

const SYMBOLS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!<>[]{}#%&*+=?';

export default function ScrambleText({ as: Tag = 'h1', children, ...props }) {
  const text = String(children);
  const [display, setDisplay] = useState(text);
  const ready = useContext(IntroReadyContext);

  useEffect(() => {
    if (!ready) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const finish = () => { clearInterval(timer); setDisplay(text); };
    if (motion.matches) { finish(); return; }
    const characters = Array.from(text);
    const start = performance.now();
    const tick = () => {
      const progress = Math.max(0, (performance.now() - start - 150) / 1100);
      if (progress >= 1) { finish(); return; }
      const resolved = Math.floor(progress * characters.length);
      setDisplay(characters.map((character, index) =>
        index < resolved || /\s/.test(character)
          ? character : SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
      ).join(''));
    };
    tick();
    timer = setInterval(tick, 45);
    motion.addEventListener('change', finish);
    return () => { clearInterval(timer); motion.removeEventListener('change', finish); };
  }, [text, ready]);

  return (
    <Tag {...props}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}
