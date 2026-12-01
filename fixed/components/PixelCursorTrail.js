'use client';

import { useEffect, useRef } from 'react';

export default function PixelCursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const disabled = matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)');
    const lifetime = 650;
    const spacing = 16;
    let points = [];
    let previous = null;
    let remainder = 0;
    let frame = null;
    let width = 0, height = 0;

    const clear = () => {
      cancelAnimationFrame(frame);
      frame = null;
      points = [];
      previous = null;
      remainder = 0;
      context.clearRect(0, 0, width, height);
    };
    const resize = () => {
      clear();
      width = innerWidth;
      height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = now => {
      context.clearRect(0, 0, width, height);
      points = points.filter(point => now - point.born < lifetime);
      context.fillStyle = '#fff';
      for (const point of points) {
        const life = Math.max(0, 1 - (now - point.born) / lifetime);
        const size = Math.round(10 + life * 3);
        context.globalAlpha = life * 0.8;
        context.fillRect(Math.round(point.x - size / 2), Math.round(point.y - size / 2), size, size);
      }
      context.globalAlpha = 1;
      frame = points.length ? requestAnimationFrame(draw) : null;
    };
    const move = event => {
      if (disabled.matches || event.pointerType === 'touch') return;
      if (!(event.target instanceof Element) || !event.target.closest('.stage')) {
        previous = null;
        remainder = 0;
        return;
      }
      const next = { x: event.clientX, y: event.clientY };
      const born = performance.now();
      if (previous) {
        const dx = next.x - previous.x;
        const dy = next.y - previous.y;
        const distance = Math.hypot(dx, dy);
        
        for (let travelled = spacing - remainder; travelled <= distance; travelled += spacing) {
          const fraction = travelled / distance;
          points.push({ x: previous.x + dx * fraction, y: previous.y + dy * fraction, born });
        }
        remainder = (remainder + distance) % spacing;
      } else {
        points.push({ ...next, born });
      }
      previous = next;
      points = points.slice(-100);
      if (frame === null) frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('blur', clear);
    document.documentElement.addEventListener('pointerleave', clear);
    document.addEventListener('visibilitychange', clear);
    disabled.addEventListener('change', clear);
    return () => {
      clear();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', resize);
      window.removeEventListener('blur', clear);
      document.documentElement.removeEventListener('pointerleave', clear);
      document.removeEventListener('visibilitychange', clear);
      disabled.removeEventListener('change', clear);
    };
  }, []);

  return <canvas ref={canvasRef} className="pixel-cursor-trail" aria-hidden="true" />;
}
