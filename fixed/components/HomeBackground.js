'use client';

import { useEffect, useRef, useState } from 'react';
import { sitePath } from '../lib/site-path';

export default function HomeBackground() {
  const heroRef = useRef(null);
  const subjectRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled(Array.from(heroRef.current.querySelectorAll('img')).map(image => image.decode()))
      .then(() => { if (!cancelled) setLoaded(true); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)');
    let frame = null;
    let last = 0;
    let x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0;
    let pointer = null;
    let pixels = null;
    const subject = subjectRef.current;
    const readMask = () => {
      const canvas = document.createElement('canvas');
      canvas.width = subject.naturalWidth;
      canvas.height = subject.naturalHeight;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.drawImage(subject, 0, 0);
      pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      checkHover();
    };
    const checkHover = () => {
      let hit = false;
      if (pointer && pixels && !motion.matches) {
        const bounds = subject.getBoundingClientRect();
        const scale = Math.max(bounds.width / pixels.width, bounds.height / pixels.height);
        const px = Math.floor((pointer.x - bounds.left + (pixels.width * scale - bounds.width) / 2) / scale);
        const py = Math.floor((pointer.y - bounds.top + (pixels.height * scale - bounds.height) / 2) / scale);
        hit = px >= 0 && py >= 0 && px < pixels.width && py < pixels.height &&
          pixels.data[(py * pixels.width + px) * 4 + 3] > 32;
      }
      hero.classList.toggle('hero--subject-hovered', hit);
    };
    subject.addEventListener('load', readMask);
    if (subject.complete && subject.naturalWidth) readMask();

    const tick = now => {
      const dt = Math.min((now - last) / 1000 || 1 / 60, 1 / 30);
      last = now;
      // An underdamped spring gives the edges a small, soft rebound.
      vx += ((tx - x) * 120 - vx * 14) * dt;
      vy += ((ty - y) * 120 - vy * 14) * dt;
      x += vx * dt;
      y += vy * dt;
      // Keep the image close to center, including during spring overshoot.
      if (Math.abs(x) > 12) { x = Math.sign(x) * 12; vx *= -0.35; }
      if (Math.abs(y) > 12) { y = Math.sign(y) * 12; vy *= -0.35; }
      const settled = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) < 0.05;
      if (settled) { x = tx; y = ty; vx = 0; vy = 0; }
      hero.style.setProperty('--pan-x', `${x}px`);
      hero.style.setProperty('--pan-y', `${y}px`);
      checkHover();
      frame = settled ? null : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame === null) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };
    const reset = () => { pointer = null; checkHover(); tx = 0; ty = 0; wake(); };
    const move = event => {
      if (motion.matches || event.pointerType === 'touch' || !event.target.closest?.('.stage')) {
        pointer = null;
        checkHover();
        return;
      }
      pointer = { x: event.clientX, y: event.clientY };
      checkHover();
      const bounds = hero.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      const ny = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
      // Ease into the limit instead of abruptly stopping at the boundary.
      tx = -8 * Math.sin(nx * Math.PI / 2);
      ty = -8 * Math.sin(ny * Math.PI / 2);
      wake();
    };
    const preferenceChanged = () => {
      if (motion.matches) {
        cancelAnimationFrame(frame);
        frame = null;
        x = y = vx = vy = tx = ty = 0;
        hero.style.setProperty('--pan-x', '0px');
        hero.style.setProperty('--pan-y', '0px');
        pointer = null;
        checkHover();
      }
    };
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    window.addEventListener('resize', reset);
    motion.addEventListener('change', preferenceChanged);
    return () => {
      cancelAnimationFrame(frame);
      subject.removeEventListener('load', readMask);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      window.removeEventListener('resize', reset);
      motion.removeEventListener('change', preferenceChanged);
    };
  }, []);

  return (
    <div
      className={`hero${loaded ? ' hero--loaded' : ''}`}
      ref={heroRef}
      aria-hidden="true"
      style={{
        '--home-subject-image': `url("${sitePath('/home-subject.png')}")`,
        '--home-background-image': `url("${sitePath('/home-background.png')}")`,
      }}
    >
      <img src={sitePath('/home-background.png')} alt="" className="hero-base" fetchPriority="high" draggable={false} />
      <div className="hero-subject">
        <img ref={subjectRef} src={sitePath('/home-subject.png')} alt="" draggable={false} />
        <img src={sitePath('/home-subject.png')} alt="" className="hero-subject__slice hero-subject__slice--top" draggable={false} />
        <img src={sitePath('/home-subject.png')} alt="" className="hero-subject__slice hero-subject__slice--bottom" draggable={false} />
      </div>
    </div>
  );
}
