'use client';

import { useContext } from 'react';
import { IntroReadyContext } from './HomeIntro';

export default function HomeStage({ children }) {
  const ready = useContext(IntroReadyContext);

  return (
    <section id="home" aria-label="Welcome" className={`stage home-stage${ready ? ' home-stage--ready' : ''}`}>
      {children}
      <div className="home-flair" aria-hidden="true">
        <div className="home-orbit home-orbit--outer" />
        <div className="home-orbit home-orbit--inner" />
        <div className="home-cross home-cross--one">+</div>
        <div className="home-cross home-cross--two">+</div>
        <div className="home-cross home-cross--three">+</div>
      </div>
    </section>
  );
}
