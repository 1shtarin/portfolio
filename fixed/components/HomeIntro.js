'use client';

import { createContext, useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import ASCIIText from '../src/component/ASCIIText';
import AsciiReveal from './AsciiReveal';

const MESSAGES = ['[kx]: ', '[kx]: !!!', '[kx]: hi there :]'];
const WHITE = ['#ffffff', '#ffffff', '#ffffff'];
export const IntroReadyContext = createContext(true);

export default function HomeIntro({ children }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState(() => isHome ? 'checking' : 'done');
  const continueRef = useRef(null);
  const active = isHome && phase !== 'done';
  const finish = useCallback(() => setPhase('done'), []);

  useEffect(() => {
    // Leaving Home cancels its introduction; client-side returns stay immediate.
    // A full refresh creates a new instance and plays the Home intro again.
    if (!isHome) { setPhase('done'); return; }
    if (phase !== 'checking') return;
    const mobile = navigator.userAgentData?.mobile ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    setPhase(mobile ? 'caution' : 'greeting');
  }, [isHome, phase]);

  useEffect(() => {
    if (active && phase === 'caution') continueRef.current?.focus();
  }, [active, phase]);

  useEffect(() => {
    if (!active || phase !== 'greeting') return;
    const timers = [
      setTimeout(() => setStep(1), 1200),
      setTimeout(() => setStep(2), 2600),
      setTimeout(() => setPhase('leaving'), 4400),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active, phase]);

  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [active]);

  return (
    <>
      <div inert={active ? true : undefined} aria-hidden={active ? true : undefined}>
        <IntroReadyContext.Provider value={!active}>{children}</IntroReadyContext.Provider>
      </div>
      {active && (
        <div className={`home-intro${phase === 'leaving' ? ' home-intro--leaving' : ''}`}>
          {phase === 'caution' ? (
            <div className="home-intro__caution" role="dialog" aria-modal="true" aria-labelledby="mobile-caution" onKeyDown={event => {
              if (event.key === 'Tab') { event.preventDefault(); continueRef.current?.focus(); }
            }}>
              <p id="mobile-caution"><span>Caution: This website is best viewed </span><span>on desktop, continue anyway?</span></p>
              <button ref={continueRef} onClick={() => setPhase('greeting')}>Continue</button>
            </div>
          ) : phase === 'leaving' ? <AsciiReveal onComplete={finish} /> : phase === 'greeting' ? (
          <div className="home-intro__visual" aria-hidden="true">
            <ASCIIText
              text={MESSAGES[step]}
              colors={WHITE}
              textColor="#ffffff"
              fontFamily="monospace"
              asciiFontSize={4}
              textScale={step === 2 ? 0.65 : 1.1}
              waves={0.2}
              chroma={0}
              hueShift={0}
              interactive={false}
              blocks={0}
            />
          </div>
          ) : null}
          {(phase === 'greeting' || phase === 'leaving') && <>
            <span className="home-intro__status" role="status" aria-live="polite" aria-atomic="true">
              {phase === 'leaving' ? 'Opening page' : MESSAGES[step]}
            </span>
            <button className="home-intro__skip" onClick={finish}>Skip intro</button>
          </>}
        </div>
      )}
    </>
  );
}
