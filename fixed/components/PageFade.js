'use client';

import { useContext, useLayoutEffect, useRef } from 'react';
import { IntroReadyContext } from './HomeIntro';
import { usePathname, useRouter } from 'next/navigation';

export default function PageFade({ children }) {
  const pathname = usePathname();
  const ready = useContext(IntroReadyContext);
  const router = useRouter();
  const contentRef = useRef(null);
  const animationRef = useRef(null);
  const navigatingRef = useRef(false);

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
      if (pathname !== '/' && !reduced) {
        const selector = 'h1, h2, h3, h4, h5, h6, p, li, a, button, .experience-number';
        const targets = Array.from(content.querySelectorAll(selector))
          .filter(element => !element.parentElement.closest(selector));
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
  }, [pathname, ready]);

  const navigate = async event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname === pathname) return;
    event.preventDefault();
    if (navigatingRef.current) return;
    navigatingRef.current = true;
    const content = contentRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    router.prefetch(url.pathname);
    animationRef.current?.cancel();
    const animation = content.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: reduced ? 0 : 140,
      easing: 'ease-in',
      fill: 'forwards',
    });
    animationRef.current = animation;
    try {
      await animation.finished;
      router.push(`${url.pathname}${url.search}${url.hash}`);
    } catch {
      // A history navigation or unmount can supersede an in-flight click.
      navigatingRef.current = false;
    }
  };

  return <div ref={contentRef} onClickCapture={navigate}>{children}</div>;
}
