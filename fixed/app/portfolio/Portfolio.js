'use client';

import { useEffect, useRef, useState } from 'react';
import { projects } from './projects';
import HomeboundShowcase, { HomeboundCover } from './HomeboundShowcase';
import styles from './portfolio.module.css';
import { createPortfolioScroll } from './portfolio-scroll';

const pad = value => String(value).padStart(2, '0');
const clamp = value => Math.max(0, Math.min(1, value));
const ease = value => value * value * (3 - 2 * value);

function Piece({ piece }) {
  return <figure className={styles.piece}>
    <a data-reveal className={styles.imageLink} href={piece.src} target="_blank" rel="noreferrer"
      aria-label={`View ${piece.alt} at full size (opens in a new tab)`}>
      <img className={styles.artwork} src={piece.src} alt={piece.alt} width={piece.width} height={piece.height} loading="lazy" />
      <span className={styles.enlarge} aria-hidden="true">Full size ↗</span>
    </a>
    {piece.description && <figcaption data-reveal className={styles.caption}>{piece.description}</figcaption>}
  </figure>;
}

function Cover({ project }) {
  if (project.id === 'homebound') return <HomeboundCover />;
  return <div className={styles.coverArtwork}>
    <img src={project.pieces[0].src} width={project.pieces[0].width} height={project.pieces[0].height}
      alt="" loading="lazy" />
    <span>{project.shortTitle}</span>
  </div>;
}

export default function Portfolio() {
  const rootRef = useRef(null);
  const screenRef = useRef(null);
  const navigationRef = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const screen = screenRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const chapters = Array.from(root.querySelectorAll('[data-project]')).map(section => ({
      section,
      stage: section.querySelector('[data-stage]'),
      display: section.querySelector('[data-display]'),
      body: section.querySelector('[data-body]'),
      cover: section.querySelector('[data-cover]'),
      preview: section.querySelector('[data-preview]'),
      assets: Array.from(section.querySelectorAll('[data-reveal]')),
    }));
    let frame = 0, measureFrame = 0, active = -1, bounds, scrollController;
    let videoVisible = false;
    const video = root.querySelector('[data-demo]');

    const update = () => {
      frame = 0;
      if (!bounds) return;
      const reduced = motion.matches;
      let selected = 0;
      chapters.forEach((chapter, index) => {
        const { section, stage, display, body, cover, preview, assets } = chapter;
        const top = section.getBoundingClientRect().top;
        if (top <= bounds.top + bounds.height * .5) selected = index;
        if (reduced) return;
        // Native document scrolling drives opening, reading, and closing in order.
        const distance = Math.max(0, bounds.top - top);
        const opening = ease(clamp(distance / chapter.open));
        const closing = ease(clamp((distance - chapter.open - chapter.read) / chapter.close));
        const expansion = opening * (1 - closing);
        const travel = Math.min(chapter.travel, Math.max(0, distance - chapter.open));
        const mobile = bounds.width < 600;
        const compactWidth = bounds.width * (mobile ? .78 : .45);
        const compactHeight = Math.min(bounds.height * (mobile ? .4 : .56), compactWidth * .82);
        const x = mobile ? bounds.width * .11 : bounds.width * .51;
        const y = mobile ? bounds.height * .46 : (bounds.height - compactHeight) / 2;
        const inset = 1 - expansion;
        display.style.clipPath = `inset(${y * inset}px ${(bounds.width - x - compactWidth) * inset}px ${(bounds.height - y - compactHeight) * inset}px ${x * inset}px round ${24 * inset}px)`;
        cover.style.left = `${(x + compactWidth / 2) * inset + bounds.width / 2 * expansion}px`;
        cover.style.top = `${(y + compactHeight / 2) * inset + bounds.height / 2 * expansion}px`;
        cover.style.width = `${compactWidth + (bounds.width * .6 - compactWidth) * expansion}px`;
        cover.style.height = `${compactHeight + (bounds.height * .6 - compactHeight) * expansion}px`;
        const contentOpacity = clamp((expansion - .55) / .45);
        cover.style.opacity = String(1 - contentOpacity);
        body.style.opacity = String(contentOpacity);
        body.style.transform = `translate3d(0, ${-travel}px, 0)`;
        // Artwork travels at full speed; the scenic layer follows more slowly.
        body.style.setProperty('--depth-y', `${travel * .22}px`);
        body.style.setProperty('--foreground-y', `${-Math.min(22, travel * .04)}px`);
        stage.style.setProperty('--background-y', `${-Math.min(28, distance * .035)}px`);
        stage.style.setProperty('--ornament-opacity', String(1 - expansion));
        stage.style.setProperty('--reading-progress', String(chapter.travel ? travel / chapter.travel : expansion));
        body.inert = expansion < .98;
        preview.style.opacity = String(1 - clamp(expansion * 2));
        preview.inert = expansion > .05;
        stage.dataset.phase = distance < chapter.open ? 'opening' : distance < chapter.open + chapter.read ? 'reading' : 'closing';
        // Only reveal assets once they are exposed inside the TV window.
        if (expansion > .92 && top < bounds.bottom && top + section.offsetHeight > bounds.top) {
          assets.forEach(asset => {
            if (asset.dataset.visible) return;
            const image = asset.tagName === 'IMG' ? asset : asset.querySelector('img');
            if (image && !image.complete) return;
            const rect = asset.getBoundingClientRect();
            if (rect.top < bounds.bottom - 12 && rect.bottom > bounds.top + 12) asset.dataset.visible = 'true';
          });
        }
      });
      if (selected !== active) { active = selected; setCurrent(selected); }
      if (video) {
        const rect = video.getBoundingClientRect();
        const visible = !reduced && active === 0 && chapters[0].stage.dataset.phase === 'reading' &&
          rect.top < bounds.bottom - 60 && rect.bottom > bounds.top + 60;
        if (visible !== videoVisible) {
          videoVisible = visible;
          if (visible) video.play().catch(() => {});
          else video.pause();
        }
      }
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    const measure = () => {
      measureFrame = 0;
      scrollController?.cancel();
      bounds = screen.getBoundingClientRect();
      root.style.setProperty('--screen-left', `${bounds.left}px`);
      root.style.setProperty('--screen-top', `${bounds.top}px`);
      root.style.setProperty('--screen-width', `${bounds.width}px`);
      root.style.setProperty('--screen-height', `${bounds.height}px`);
      root.dataset.motion = motion.matches ? 'off' : 'on';
      chapters.forEach(chapter => {
        chapter.open = bounds.height * .6;
        chapter.close = bounds.height * .4;
        chapter.travel = Math.max(0, chapter.body.scrollHeight - bounds.height);
        chapter.read = chapter.travel + bounds.height * .08;
        chapter.section.style.height = motion.matches ? '' : `${bounds.height + chapter.open + chapter.read + chapter.close}px`;
        if (motion.matches) {
          chapter.display.style.clipPath = '';
          chapter.body.style.transform = '';
          chapter.body.style.opacity = '';
          chapter.body.style.removeProperty('--depth-y');
          chapter.body.style.removeProperty('--foreground-y');
          chapter.body.inert = false;
          chapter.preview.inert = false;
          chapter.preview.style.opacity = '';
        }
      });
      update();
    };
    const requestMeasure = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure); };
    const resize = new ResizeObserver(requestMeasure);
    resize.observe(screen);
    chapters.forEach(chapter => resize.observe(chapter.body));
    window.addEventListener('scroll', requestUpdate, { passive: true });
    root.addEventListener('load', requestUpdate, true);
    window.addEventListener('resize', requestMeasure);
    motion.addEventListener('change', requestMeasure);
    measure();
    scrollController = createPortfolioScroll({ root, chapters, getBounds: () => bounds, motion });
    navigationRef.current = (index, expanded) => scrollController.goTo(index, expanded);
    const target = chapters.find(chapter => `#${chapter.section.id}` === location.hash);
    if (target) target.section.scrollIntoView({ behavior: 'instant' });
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
      resize.disconnect();
      window.removeEventListener('scroll', requestUpdate);
      root.removeEventListener('load', requestUpdate, true);
      window.removeEventListener('resize', requestMeasure);
      motion.removeEventListener('change', requestMeasure);
      video?.pause();
      scrollController.destroy();
      navigationRef.current = null;
    };
  }, []);

  const nextProject = () => {
    navigationRef.current?.((current + 1) % projects.length);
  };

  const selectProject = (event, index) => {
    if (!navigationRef.current || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(history.state, '', `#${projects[index].id}`);
    navigationRef.current(index);
  };

  return <main ref={rootRef} className={styles.portfolioPage} id="portfolio-top" data-own-entrances>
    <div className={styles.television}>
      <div className={styles.screenBezel}><div ref={screenRef} className={styles.screenWindow} /></div>
      <aside data-scroll-native className={styles.tuner} aria-label="Portfolio project navigation">
        <span className={styles.channelReadout} aria-hidden="true">{pad(current + 1)}</span>
        <button className={styles.dial} onClick={nextProject} aria-label="Scroll to next project"
          style={{ '--dial-turn': `${current * 40 - 35}deg` }}><span /></button>
        <nav className={styles.presets} aria-label="Jump to project">
          {projects.map((project, index) => <a key={project.id} href={`#${project.id}`} onClick={event => selectProject(event, index)}
            aria-current={current === index ? 'location' : undefined}>
            <span>{pad(index + 1)}</span><span>{project.shortTitle}</span>
          </a>)}
        </nav>
        <div className={styles.speaker} aria-hidden="true" />
      </aside>
    </div>
    <div className={styles.chapters}>
      {projects.map((project, index) => <section key={project.id} id={project.id} data-project={index}
        className={styles.chapter} aria-labelledby={`${project.id}-title`}>
        <div data-stage className={styles.stage}>
          <div className={styles.ornaments} aria-hidden="true">
            <div className={styles.orbit} /><div className={`${styles.orbit} ${styles.orbitInner}`} />
            <span className={styles.cross}>+</span><span className={styles.crossSecond}>+</span>
            <span className={styles.status}><i /> SELECTED WORK / {pad(index + 1)}—{pad(projects.length)}</span>
            <div className={styles.marquee}><div>{[0, 1].map(copy => <span key={copy}>ILLUSTRATION + BRANDING + UI/UX + 3D + CODING +&nbsp;</span>)}</div></div>
          </div>
          <div data-preview className={styles.preview}>
            {index === 0 ? <>
              <h1>Portfolio<span>.</span></h1>
              <p>Interface design, branding, illustration &amp; 3D.</p>
            </> : <span className={styles.projectNumber}>SELECTED WORK / {pad(index + 1)}</span>}
            <h2 id={`${project.id}-title`}>{project.title}</h2>
            {project.category && <p className={styles.category}>{project.category}</p>}
            <button className={styles.scrollCue} onClick={() => navigationRef.current?.(index, true)}>Scroll to explore <span>↓</span></button>
          </div>
          <div data-display className={`${styles.projectDisplay} ${project.id === 'homebound' ? styles.homeboundDisplay : ''}`}>
            <div data-cover className={styles.cover} aria-hidden="true"><Cover project={project} /></div>
            <div data-body className={styles.projectBody}>
              {project.id === 'homebound' ? <HomeboundShowcase /> : <div className={styles.projectContent}>
                <header data-reveal className={styles.projectHeader}>
                  <span>{pad(index + 1)} / {project.shortTitle}</span>
                  <h3>{project.title}</h3>
                  {project.url && <a href={project.url} target="_blank" rel="noreferrer">Visit UTMUN.ORG ↗</a>}
                </header>
                <div className={`${styles.projectMedia} ${styles[project.layout] || ''}`}>
                  {project.pieces.map(piece => <Piece key={piece.id} piece={piece} />)}
                </div>
                <p data-reveal className={styles.projectEnd}>Keep scrolling for the next project <span>↓</span></p>
              </div>}
            </div>
          </div>
        </div>
      </section>)}
    </div>
    <footer className={styles.footer}><a href="#homebound">Back to the first project ↑</a></footer>
  </main>;
}
