'use client';

import { useState } from 'react';
import Link from 'next/link';
import ScrambleText from './ScrambleText';
import { projects } from '../app/portfolio/projects';
import styles from '../app/portfolio/portfolio.module.css';

export default function PortfolioTV() {
  const [channel, setChannel] = useState(0);
  const [pieceIndex, setPieceIndex] = useState(0);
  const project = projects[channel];
  const piece = project.pieces[pieceIndex];
  const changeChannel = index => { setChannel(index); setPieceIndex(0); };

  return (
    <section id="portfolio" className="scroll-portfolio">
      <header className="scroll-portfolio-heading" data-character-cover>
        <ScrambleText as="h2" className="display">Portfolio</ScrambleText>
        <p>Selected works of graphic design, branding, 3D modelling, product design, digital drawing.</p>
      </header>
      <div className={`${styles.television} scroll-tv`} data-character-cover>
        <div className={styles.antenna} aria-hidden="true"><span /><span /></div>
        <div className={`${styles.tvBody} tv-body`}>
          <div className={`${styles.screenBezel} tv-bezel`}>
            <div className={`${styles.screen} scroll-tv-screen`}>
              <div key={`${project.id}-${pieceIndex}`} className="tv-channel" id="tv-channel" role="tabpanel" aria-labelledby={`channel-${project.id}`}>
                <h3>{project.title}</h3>
                <a className="tv-artwork" href={piece.src} target="_blank" rel="noreferrer" aria-label={`Enlarge ${piece.alt}`}>
                  <img src={piece.src} alt={piece.alt} width={piece.width} height={piece.height} />
                </a>
                <p>{piece.description || project.pieces[0].description}</p>
                <div className="tv-screen-controls">
                  <Link className="tv-view-work" href={`/portfolio/#${project.id}`}>Explore this work ↗</Link>
                  {project.pieces.length > 1 && <div className="tv-piece-controls" aria-label="Artwork in this channel"><button onClick={() => setPieceIndex((pieceIndex - 1 + project.pieces.length) % project.pieces.length)} aria-label="Previous artwork">←</button><span aria-live="polite">{pieceIndex + 1} / {project.pieces.length}</span><button onClick={() => setPieceIndex((pieceIndex + 1) % project.pieces.length)} aria-label="Next artwork">→</button></div>}
                </div>
              </div>
            </div>
          </div>
          <aside className={`${styles.tuner} tv-tuner`} aria-label="TV channels">
            <div className={`${styles.tunerInner} tv-tuner-inner`}>
              <span className={styles.channelReadout} aria-hidden="true">{String(channel + 1).padStart(2, '0')}</span>
              <button className={styles.dial} onClick={() => changeChannel((channel + 1) % projects.length)} aria-label="Next portfolio channel" style={{ '--dial-turn': `${channel * 40 - 35}deg` }}><span /></button>
              <div className="tv-channels" role="tablist" aria-label="Selected work" aria-orientation="vertical">
                {projects.map((item, index) => (
                  <button key={item.id} id={`channel-${item.id}`} role="tab" aria-selected={channel === index} aria-controls="tv-channel" tabIndex={channel === index ? 0 : -1} onClick={() => changeChannel(index)} onKeyDown={event => {
                    let next = index;
                    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % projects.length;
                    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + projects.length) % projects.length;
                    else if (event.key === 'Home') next = 0;
                    else if (event.key === 'End') next = projects.length - 1;
                    else return;
                    event.preventDefault();
                    changeChannel(next);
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
