'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollParallax() {
  const pathname = usePathname();

  useEffect(() => {
    const page = document.querySelector('main.page');
    if (!page) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const layers = Array.from(page.querySelectorAll('[data-parallax]'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const scroll = Math.max(0, window.scrollY);
      layers.forEach(layer => {
        const offset = motion.matches ? 0 : Math.max(-40, Math.min(40, scroll * Number(layer.dataset.parallax)));
        layer.style.setProperty('--parallax-y', `${offset}px`);
      });
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    motion.addEventListener('change', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      motion.removeEventListener('change', schedule);
      window.cancelAnimationFrame(frame);
      layers.forEach(layer => layer.style.removeProperty('--parallax-y'));
    };
  }, [pathname]);

  return null;
}
