'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import PixelCursorTrail from './PixelCursorTrail';

export default function CursorLens() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let tx = 0, ty = 0, x = 0, y = 0, raf = null, last = 0, visible = false;
    const tick = now => {
      const dt = Math.min(now - last, 50);
      last = now;
      const k = reducedMotion.matches ? 1 : 1 - Math.pow(0.88, dt / (1000 / 60));
      x += (tx - x) * k;
      y += (ty - y) * k;
      root.style.setProperty('--lx', `${x}px`);
      root.style.setProperty('--ly', `${y}px`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : null;
    };
    const hide = () => {
      visible = false;
      root.style.setProperty('--cursor-visible', '0');
      cancelAnimationFrame(raf);
      raf = null;
    };
    const move = event => {
      if (event.pointerType === 'touch') { hide(); return; }
      tx = event.clientX; ty = event.clientY;
      if (!visible) {
        x = tx; y = ty; visible = true;
        root.style.setProperty('--lx', `${x}px`);
        root.style.setProperty('--ly', `${y}px`);
        root.style.setProperty('--cursor-visible', '1');
      }
      if (raf === null) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', hide);
    addEventListener('blur', hide);
    return () => {
      hide();
      removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      removeEventListener('blur', hide);
    };
  }, []);

  return path === '/' ? <PixelCursorTrail /> : <div className="lens" aria-hidden="true" />;
}
