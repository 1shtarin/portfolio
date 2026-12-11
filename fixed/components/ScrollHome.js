'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { IntroReadyContext } from './HomeIntro';
import { sitePath } from '../lib/site-path';
import usePageScroll from './usePageScroll';

const sections = ['Portfolio', 'Projects', 'Experience', 'About'];

export default function ScrollHome({ children }) {
  const ready = useContext(IntroReadyContext);
  const rootRef = useRef(null);
  const artRef = useRef(null);
  const subjectRef = useRef(null);
  const dialogRef = useRef(null);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const hintRef = useRef(null);
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  usePageScroll(rootRef, ready);

  useEffect(() => {
    if (!ready) return;
    const root = rootRef.current;
    const art = artRef.current;
    const subject = subjectRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 900px) and (min-height: 650px)');
    const pages = [...root.querySelectorAll(':scope > section')];
    let frame = 0;
    let hoverTimer;
    let hovering = false;
    let dismissed = false;
    let pointer;
    let mask;
    let stops = [];
    let panX = 0, panY = 0, targetX = 0, targetY = 0;
    let previousScroll = window.scrollY;
    let velocity = 0;
    let lastFrame = 0;

    const cancelHover = () => {
      clearTimeout(hoverTimer);
      hovering = false;
      art.classList.remove('character-hovered');
      hintRef.current?.classList.remove('is-hovering');
    };
    const checkHover = () => {
      if (!pointer || !mask || dialogRef.current.open) { cancelHover(); return; }
      const target = document.elementFromPoint(pointer.x, pointer.y);
      const bounds = subject.getBoundingClientRect();
      const x = Math.floor((pointer.x - bounds.left) / bounds.width * mask.width);
      const y = Math.floor((pointer.y - bounds.top) / bounds.height * mask.height);
      const hit = !target?.closest('a, button, [data-character-cover], dialog, .scroll-nav') &&
        x >= 0 && y >= 0 && x < mask.width && y < mask.height && mask.data[(y * mask.width + x) * 4 + 3] > 32;
      if (!hit) { cancelHover(); dismissed = false; return; }
      if (hovering || dismissed) return;
      hovering = true;
      art.classList.add('character-hovered');
      hintRef.current?.classList.add('is-hovering');
      hoverTimer = setTimeout(() => {
        if (!hovering) return;
        dismissed = true;
        cancelHover();
        dialogRef.current.showModal();
      }, 1500);
    };
    const readMask = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 450;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.drawImage(subject, 0, 0, 800, 450);
      mask = context.getImageData(0, 0, 800, 450);
    };
    const measure = () => {
      stops = pages.map(page => page.offsetTop);
      schedule();
    };
    const update = now => {
      frame = 0;
      const elapsed = Math.min(32, now - lastFrame || 16.7);
      lastFrame = now;
      const ease = 1 - Math.exp(-elapsed / 110);
      panX += (targetX - panX) * ease;
      panY += (targetY - panY) * ease;
      const scroll = window.scrollY;
      velocity += ((scroll - previousScroll) - velocity) * .2;
      previousScroll = scroll;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const mobile = width < 761;
      const poses = mobile
        ? [[.5, .48, .8], [.05, .46, .85], [.9, 1.45, 1.8], [1.36, .8, .85], [.03, 1.5, 1.6]]
        : [[.5, .48, 1.15], [.08, .5, 1.15], [.9, 1.55, 2.8], [1.36, .8, .92], [.05, 1.43, 2.3]];
      let index = 0;
      while (index < stops.length - 1 && scroll >= stops[index + 1]) index++;
      const next = Math.min(index + 1, stops.length - 1);
      let progress = next === index ? 0 : Math.max(0, Math.min(1, (scroll - stops[index]) / (stops[next] - stops[index])));
      progress = motion.matches ? (progress > .5 ? 1 : 0) : progress * progress * (3 - 2 * progress);
      const pose = poses[index].map((value, axis) => value + (poses[next][axis] - value) * progress);
      const depthX = motion.matches ? 0 : panX;
      const depthY = motion.matches ? 0 : panY;
      art.style.transform = `translate3d(${pose[0] * width + depthX * 18}px, ${pose[1] * height + depthY * 14 - (motion.matches ? 0 : Math.max(-25, Math.min(25, velocity)))}px, 0) translate(-50%, -50%) scale(${pose[2]})`;
      root.style.setProperty('--content-x', `${depthX * 5}px`);
      root.style.setProperty('--content-y', `${depthY * 4}px`);
      pages.forEach((page, pageIndex) => {
        const distance = (scroll - stops[pageIndex]) / height;
        page.style.setProperty('--page-parallax', `${motion.matches ? 0 : Math.max(-50, Math.min(50, distance * 70))}px`);
        page.style.opacity = desktop.matches && !motion.matches ? Math.max(0, 1 - Math.abs(distance) * 1.65) : 1;
      });
      setCompact(scroll >= stops[1] - height * .2);
      const current = stops.findLastIndex(top => scroll + height * .35 >= top);
      setActive(current > 0 ? sections[current - 1].toLowerCase() : '');
      checkHover();
      if (Math.abs(targetX - panX) + Math.abs(targetY - panY) > .001 || Math.abs(velocity) > .1) schedule();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const move = event => {
      if (event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      targetX = -(event.clientX / window.innerWidth * 2 - 1);
      targetY = -(event.clientY / window.innerHeight * 2 - 1);
      hintRef.current.style.left = `${Math.min(pointer.x + 18, window.innerWidth - 150)}px`;
      hintRef.current.style.top = `${Math.min(pointer.y + 22, window.innerHeight - 50)}px`;
      checkHover();
      schedule();
    };
    const leave = () => { pointer = null; targetX = targetY = 0; cancelHover(); dismissed = false; schedule(); };
    const tap = event => {
      if (event.pointerType !== 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      checkHover();
      if (hovering) { cancelHover(); dismissed = true; dialogRef.current.showModal(); }
    };
    const resize = new ResizeObserver(measure);
    resize.observe(root);
    subject.addEventListener('load', readMask);
    if (subject.complete && subject.naturalWidth) readMask();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', tap);
    window.addEventListener('blur', leave);
    document.documentElement.addEventListener('pointerleave', leave);
    motion.addEventListener('change', schedule);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      cancelHover();
      resize.disconnect();
      subject.removeEventListener('load', readMask);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', tap);
      window.removeEventListener('blur', leave);
      document.documentElement.removeEventListener('pointerleave', leave);
      motion.removeEventListener('change', schedule);
    };
  }, [ready]);

  useEffect(() => {
    if (!compact) setMenuOpen(false);
  }, [compact]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = event => {
      if (event.type === 'keydown' && event.key === 'Escape') {
        setMenuOpen(false);
        menuRef.current.focus();
      } else if (event.type === 'pointerdown' && !navRef.current.contains(event.target)) setMenuOpen(false);
    };
    window.addEventListener('keydown', close);
    window.addEventListener('pointerdown', close);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('pointerdown', close);
    };
  }, [menuOpen]);

  const closeAbout = () => dialogRef.current.close();

  return (
    <main className="scroll-home" ref={rootRef}>
      <div className="scroll-art-viewport" aria-hidden="true">
        <div className="scroll-art" ref={artRef}>
          <img className="scroll-art-base" src={sitePath('/home-background.png')} alt="" fetchPriority="high" draggable={false} />
          <img className="scroll-art-subject" ref={subjectRef} src={sitePath('/home-subject.png')} alt="" draggable={false} />
          <img className="scroll-art-glitch" src={sitePath('/home-subject.png')} alt="" draggable={false} />
        </div>
      </div>
      <nav ref={navRef} className={`scroll-nav${compact ? ' is-compact' : ''}${menuOpen ? ' is-open' : ''}`} aria-label="Sections" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false); }}>
        <button ref={menuRef} className="scroll-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="section-links" tabIndex={compact ? 0 : -1} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
        <div id="section-links" className="scroll-nav-links" inert={compact && !menuOpen ? true : undefined}>
          {sections.map((name, index) => <a key={name} href={`#${name.toLowerCase()}`} aria-current={active === name.toLowerCase() ? 'location' : undefined} onClick={() => { setMenuOpen(false); if (compact) menuRef.current.focus(); }}><span>0{index + 1}</span>{name}</a>)}
        </div>
      </nav>
      <div className="scroll-overlays" aria-hidden="true">
        <div className="home-topline"><i /> HELLO WORLD ...</div>
        <div className="home-marquee"><div className="home-marquee__track">{[0, 1].map(copy => <span key={copy}>ILLUSTRATION + GRAPHIC DESIGN/BRANDING + UI/UX DESIGN + CODING +&nbsp;</span>)}</div></div>
      </div>
      <div className="page-jump-glitch" aria-hidden="true" />
      {children}
      <button className="sr-only character-keyboard" onClick={() => dialogRef.current.showModal()}>Open About popup</button>
      <div ref={hintRef} className="character-hint" aria-hidden="true">Meet Kaixin <span /></div>
      <dialog ref={dialogRef} className="about-window" aria-labelledby="about-window-title" onClick={event => { if (event.target === event.currentTarget) closeAbout(); }}>
        <div className="about-window-shell">
          <header className="about-window-titlebar"><span>✳ about_me.exe</span><button autoFocus onClick={closeAbout} aria-label="Close About me">×</button></header>
          <div className="about-window-body">
            <img src={sitePath('/IMG_1114.jpeg')} alt="Kaixin outdoors in autumn" width="2161" height="2679" loading="lazy" />
            <div><h2 id="about-window-title">I’m Kaixin <span>(˶&gt;⩊&lt;˶)</span></h2><p>I’m a student at the University of Toronto, pursuing my Bachelors of Art in Architectural Studies, with a minor in computer science. Click below for more!</p><a href="#about" onClick={closeAbout}>More about me ↗</a></div>
          </div>
        </div>
      </dialog>
    </main>
  );
}
