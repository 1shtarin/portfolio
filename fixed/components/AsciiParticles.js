'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const INTERACTIVE = 'a, button, input, textarea, select, label, summary, audio, video, iframe, object, [role="button"], [role="link"], [role="slider"], [role="tab"], [contenteditable]:not([contenteditable="false"]), [tabindex], [data-no-particles], .slide, .home-intro';
const GLYPHS = ['+', '*', '.', ':', '/', '#', '0', '1'];

export default function AsciiParticles() {
  const canvasRef = useRef(null);
  const path = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let particles = [];
    let frame = null;
    let width = 0, height = 0;
    const resize = () => {
      width = innerWidth; height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = null;
      particles = [];
      context.clearRect(0, 0, width, height);
    };
    const draw = now => {
      context.clearRect(0, 0, width, height);
      particles = particles.filter(particle => now - particle.born < particle.life);
      context.fillStyle = '#fff';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      for (const particle of particles) {
        const age = (now - particle.born) / particle.life;
        const distance = (1 - Math.pow(1 - age, 3)) * particle.distance;
        context.globalAlpha = Math.pow(1 - age, 1.5);
        context.font = `${particle.size}px monospace`;
        context.fillText(particle.glyph, particle.x + Math.cos(particle.angle) * distance,
          particle.y + Math.sin(particle.angle) * distance + age * age * 18);
      }
      context.globalAlpha = 1;
      frame = particles.length ? requestAnimationFrame(draw) : null;
    };
    const click = event => {
      if (event.button !== 0 || event.detail === 0 || event.defaultPrevented || reducedMotion.matches) return;
      if (!(event.target instanceof Element) || event.target.closest(INTERACTIVE)) return;
      if (getComputedStyle(event.target).cursor === 'pointer' || window.getSelection()?.toString()) return;
      const born = performance.now();
      for (let i = 0; i < 18; i++) {
        particles.push({ x: event.clientX, y: event.clientY, born,
          angle: i / 18 * Math.PI * 2 + Math.random() * 0.25,
          distance: 25 + Math.random() * 65, life: 450 + Math.random() * 400,
          size: 10 + Math.random() * 6, glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)] });
      }
      particles = particles.slice(-180);
      if (frame === null) frame = requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener('click', click);
    window.addEventListener('resize', resize);
    reducedMotion.addEventListener('change', clear);
    return () => {
      clear();
      window.removeEventListener('click', click);
      window.removeEventListener('resize', resize);
      reducedMotion.removeEventListener('change', clear);
    };
  }, [path]);

  return <canvas ref={canvasRef} className="ascii-particles" aria-hidden="true" />;
}
