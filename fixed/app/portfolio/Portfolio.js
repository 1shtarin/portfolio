'use client';

import { useEffect, useState } from 'react';
import ScrambleText from '../../components/ScrambleText';
import { projects } from './projects';
import styles from './portfolio.module.css';

const pad = value => String(value).padStart(2, '0');

function Piece({ piece, eager }) {
  return (
    <figure className={styles.piece}>
        <a className={styles.imageLink} href={piece.src} target="_blank" rel="noreferrer" aria-label={`View ${piece.alt} at full size (opens in a new tab)`}>
          <img className={styles.artwork} src={piece.src} alt={piece.alt} width={piece.width} height={piece.height} loading={eager ? 'eager' : 'lazy'} />
          <span className={styles.enlarge} aria-hidden="true">Full size ↗</span>
        </a>
      {piece.description && <figcaption className={styles.caption}><p>{piece.description}</p></figcaption>}
    </figure>
  );
}

export default function Portfolio() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (visible.length) setCurrent(Number(visible[0].target.dataset.project));
    }, { rootMargin: '-10% 0px -65% 0px', threshold: 0 });
    document.querySelectorAll('[data-project]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const nextProject = () => {
    const next = (current + 1) % projects.length;
    document.getElementById(projects[next].id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return (
    <main className={`page ${styles.portfolioPage}`} id="portfolio-top">
      <div className={styles.pageInner}>
        <header className={styles.pageHeader}>
          <div>
            <ScrambleText as="h1" className={`display ${styles.pageTitle}`}>Portfolio</ScrambleText>
          </div>
          <p className={styles.intro}>Selected works of graphic design, branding, 3D modelling, product design, digital drawing.</p>
        </header>

        <div className={styles.television}>
          <div className={styles.antenna} aria-hidden="true"><span /><span /></div>
          <div className={styles.tvBody}>
            <div className={styles.screenBezel}>
              <div className={styles.screen}>
                <div className={styles.projectList}>
                  {projects.map((project, index) => (
                    <section key={project.id} id={project.id} data-project={index} className={styles.project} aria-labelledby={`${project.id}-title`}>
                      <header className={styles.projectHeader}>
                        <h2 id={`${project.id}-title`}>{project.url ? <>Logo Set for <a className={styles.titleLink} href={project.url} target="_blank" rel="noreferrer">UTMUN.ORG</a></> : project.title}</h2>
                      </header>
                      <div className={`${styles.projectMedia} ${styles[project.layout] || ''}`}>
                        {project.pieces.map((piece, pieceIndex) => <Piece key={piece.id} piece={piece} eager={index === 0 && pieceIndex === 0} />)}
                      </div>
                    </section>
                  ))}
                </div>
                <footer className={styles.screenFooter}><a href="#portfolio-top">Back to top ↑</a></footer>
              </div>
            </div>

            <aside className={styles.tuner} aria-label="Portfolio project navigation">
              <div className={styles.tunerInner}>
                <span className={styles.channelReadout} aria-hidden="true">{pad(current + 1)}</span>
                <button className={styles.dial} onClick={nextProject} aria-label="Scroll to next project" style={{ '--dial-turn': `${current * 40 - 35}deg` }}><span /></button>
                <nav className={styles.presets} aria-label="Jump to project">
                  {projects.map((project, index) => (
                    <a key={project.id} href={`#${project.id}`} aria-current={current === index ? 'location' : undefined}>
                      <span>{pad(index + 1)}</span><span>{project.shortTitle}</span>
                    </a>
                  ))}
                </nav>
                <div className={styles.speaker} aria-hidden="true" />
              </div>
            </aside>
          </div>
          <div className={styles.tvBottom} aria-hidden="true" />
        </div>
      </div>
    </main>
  );
}
