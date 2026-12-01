'use client';

import { useLayoutEffect, useRef } from 'react';

// A grid of cleared character cells forms the circular opening.
export default function AsciiReveal({ onComplete }) {
  const canvasRef = useRef(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete(true);
      return;
    }

    let frame;
    let width;
    let height;
    const cellWidth = 10;
    const cellHeight = 14;
    const band = 36;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.font = '12px monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
    };
    resize();
    window.addEventListener('resize', resize);
    const start = performance.now();

    const draw = now => {
      const progress = Math.min((now - start) / 1000, 1);
      const eased = progress * progress * (3 - 2 * progress);
      const cx = width / 2;
      const cy = height / 2;
      const radius = eased * (Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + band * 2);
      context.fillStyle = '#fff';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#000';

      for (let y = 0; y < height; y += cellHeight) {
        for (let x = 0; x < width; x += cellWidth) {
          const distance = Math.hypot(x + cellWidth / 2 - cx, y + cellHeight / 2 - cy);
          if (distance < radius - band) {
            context.clearRect(x, y, cellWidth, cellHeight);
          } else if (distance < radius) {
            const characters = '#*+:.';
            const index = Math.min(4, Math.floor((distance - radius + band) / band * 5));
            context.fillText(characters[index], x + cellWidth / 2, y + cellHeight / 2);
          }
        }
      }

      if (progress < 1) frame = requestAnimationFrame(draw);
      else onComplete(true);
    };
    draw(start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [onComplete]);

  return <canvas ref={canvasRef} className="home-intro__reveal" aria-hidden="true" />;
}
