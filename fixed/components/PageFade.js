'use client';

import { useCallback, useContext, useLayoutEffect, useRef, useState } from 'react';
import { IntroReadyContext } from './HomeIntro';
import AsciiReveal from './AsciiReveal';
import { usePathname, useRouter } from 'next/navigation';

export default function PageFade({ children }) {
  const pathname = usePathname();
  const ready = useContext(IntroReadyContext);
  const router = useRouter();
  const contentRef = useRef(null);
  const animationRef = useRef(null);
  const navigatingRef = useRef(false);
  const [transition, setTransition] = useState(null);
  const finishTransition = useCallback(() => {
    setTransition(null);
    navigatingRef.current = false;
    if (contentRef.current) contentRef.current.inert = false;
  }, []);

  useLayoutEffect(() => {
    const content = contentRef.current;
    let cancelled = false;
    const textAnimations = [];
    let observer;
    let imageTimeout;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stopMotion = () => {
      if (!motion.matches) return;
      observer?.disconnect();
      textAnimations.forEach(animation => animation.cancel());
    };
    motion.addEventListener('change', stopMotion);
    animationRef.current?.cancel();
    content.style.opacity = '0';
    content.inert = true;

    const reveal = async () => {
      // Decode the actual mounted images, including both aligned home layers,
      // before their first visible frame. Failed images must not block navigation.
      await Promise.race([
        Promise.allSettled(
          Array.from(content.querySelectorAll('img'))
            .filter(image => image.loading !== 'lazy')
            .map(image => image.decode())
        ),
        // A slow image connection must not leave the entire page invisible/inert.
        new Promise(resolve => { imageTimeout = setTimeout(resolve, 3000); }),
      ]);
      clearTimeout(imageTimeout);
      if (cancelled) return;
      if (!ready) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      content.style.opacity = '1';
      if (navigatingRef.current) {
        if (reduced) finishTransition();
        else setTransition(current => current && { ...current, playing: true });
        return;
      }
      if (pathname !== '/' && !reduced) {
        const selector = 'h1, h2, h3, h4, h5, h6, p, li, a, button, .experience-number';
        const targets = Array.from(content.querySelectorAll(selector))
          .filter(element => !element.closest('[data-own-entrances]') && !element.parentElement.closest(selector));
        const animateText = (element, index) => {
          textAnimations.push(element.animate([
            { opacity: 0, transform: 'translateY(-10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ], { duration: 450, delay: Math.min(index * 25, 175), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
        };
        observer = new IntersectionObserver(entries => {
          entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
            animateText(entry.target, index);
            observer.unobserve(entry.target);
          });
        }, { threshold: 0 });
        targets.forEach((element, index) => {
          const bounds = element.getBoundingClientRect();
          if (bounds.top < window.innerHeight && bounds.bottom > 0) animateText(element, index);
          else observer.observe(element);
        });
      }
      const animation = content.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: reduced ? 0 : 220,
        easing: 'ease-out',
      });
      animationRef.current = animation;
      await animation.finished.catch(() => {});
      if (cancelled) return;
      content.inert = false;
      navigatingRef.current = false;
    };
    reveal();

    return () => {
      cancelled = true;
      clearTimeout(imageTimeout);
      animationRef.current?.cancel();
      textAnimations.forEach(animation => animation.cancel());
      observer?.disconnect();
      motion.removeEventListener('change', stopMotion);
    };
  }, [pathname, ready, finishTransition]);

  const navigate = event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin ||
        url.pathname.replace(/\/$/, '') === window.location.pathname.replace(/\/$/, '') ||
        /\.[^/]+$/.test(url.pathname)) return;
    event.preventDefault();
    if (navigatingRef.current) return;
    const content = contentRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
    const routePath = basePath && url.pathname.startsWith(`${basePath}/`)
      ? url.pathname.slice(basePath.length) : url.pathname;
    const destination = `${routePath}${url.search}${url.hash}`;
    router.prefetch(destination);
    animationRef.current?.cancel();
    if (!reduced) {
      const bounds = link.getBoundingClientRect();
      navigatingRef.current = true;
      content.inert = true;
      setTransition({
        origin: { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 },
        playing: false,
      });
    }
    try {
      router.push(destination);
    } catch {
      finishTransition();
      window.location.assign(url.href);
    }
  };

  return <>
    <div ref={contentRef} onClickCapture={navigate}>{children}</div>
    {transition && <div className="page-reveal" aria-hidden="true">
      <AsciiReveal origin={transition.origin} playing={transition.playing} onComplete={finishTransition} />
    </div>}
  </>;
}
