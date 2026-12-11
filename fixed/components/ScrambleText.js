'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { IntroReadyContext } from './HomeIntro';

const SYMBOLS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!<>[]{}#%&*+=?';

export default function ScrambleText({ as: Tag = 'h1', children, ...props }) {
  const text = String(children);
  const [display, setDisplay] = useState(text);
  const ready = useContext(IntroReadyContext);
  const elementRef = useRef(null);

  useEffect(() => {
    if (!ready) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const finish = () => { clearInterval(timer); setDisplay(text); };
    if (motion.matches) { finish(); return; }
    const characters = Array.from(text);
    let start = 0;
    const tick = () => {
      const progress = Math.max(0, (performance.now() - start) / 850);
      if (progress >= 1) { finish(); return; }
      const resolved = Math.floor(progress * characters.length);
      setDisplay(characters.map((character, index) =>
        index < resolved || /\s/.test(character)
          ? character : SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
      ).join(''));
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        finish();
        if (!entry.isIntersecting || motion.matches) return;
        start = performance.now();
        tick();
        timer = setInterval(tick, 45);
      });
    }, { threshold: .65 });
    observer.observe(elementRef.current);
    motion.addEventListener('change', finish);
    return () => { clearInterval(timer); observer.disconnect(); motion.removeEventListener('change', finish); };
  }, [text, ready]);

  return (
    <Tag ref={elementRef} {...props}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}
