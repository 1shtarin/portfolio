'use client';

import { useState } from 'react';
import Link from 'next/link';
import ScrambleText from './ScrambleText';
import { projects } from '../app/portfolio/projects';
import styles from '../app/portfolio/portfolio.module.css';

export default function PortfolioTV() {
  const [channel, setChannel] = useState(0);
  const project = projects[channel];

  return (
    <section id="portfolio" className="scroll-portfolio">
      <header className="scroll-portfolio-heading" data-character-cover>
        <ScrambleText as="h2" className="display">Portfolio</ScrambleText>
        <p>Selected works of graphic design, branding, 3D modelling, product design, digital drawing.</p>
      </header>
      <div className={`${styles.television} scroll-tv`} data-character-cover>
        <div className={styles.antenna} aria-hidden="true"><span /><span /></div>
        <div className={styles.tvBody}>
          <div className={styles.screenBezel}>
            <div className={`${styles.screen} scroll-tv-screen`}>
              <div key={project.id} className="tv-channel" id="tv-channel" role="tabpanel" aria-labelledby={`channel-${project.id}`}>
                <h3>{project.title}</h3>
                <a href={project.pieces[0].src} target="_blank" rel="noreferrer" aria-label={`Enlarge ${project.title}`}>
                  <img src={project.pieces[0].src} alt={project.pieces[0].alt} width={project.pieces[0].width} height={project.pieces[0].height} loading="lazy" />
                </a>
                <p>{project.pieces[0].description}</p>
                <Link className="tv-view-work" href={`/portfolio/#${project.id}`}>Explore this work <span>↗</span></Link>
              </div>
            </div>
          </div>
          <aside className={styles.tuner} aria-label="TV channels">
            <div className={styles.tunerInner}>
              <span className={styles.channelReadout} aria-hidden="true">{String(channel + 1).padStart(2, '0')}</span>
              <button className={styles.dial} onClick={() => setChannel((channel + 1) % projects.length)} aria-label="Next portfolio channel" style={{ '--dial-turn': `${channel * 40 - 35}deg` }}><span /></button>
              <div className="tv-channels" role="tablist" aria-label="Selected work" aria-orientation="vertical">
                {projects.map((item, index) => (
                  <button key={item.id} id={`channel-${item.id}`} role="tab" aria-selected={channel === index} aria-controls="tv-channel" tabIndex={channel === index ? 0 : -1} onClick={() => setChannel(index)} onKeyDown={event => {
                    let next = index;
                    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % projects.length;
                    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + projects.length) % projects.length;
                    else if (event.key === 'Home') next = 0;
                    else if (event.key === 'End') next = projects.length - 1;
                    else return;
                    event.preventDefault();
                    setChannel(next);
                    document.getElementById(`channel-${projects[next].id}`)?.focus();
                  }}><span>{String(index + 1).padStart(2, '0')}</span>{item.shortTitle}</button>
                ))}
              </div>
              <div className={styles.speaker} aria-hidden="true" />
            </div>
          </aside>
        </div>
        <div className={styles.tvBottom} aria-hidden="true" />
      </div>
    </section>
  );
}
