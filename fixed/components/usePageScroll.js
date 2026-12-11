'use client';

import { useEffect } from 'react';

export default function usePageScroll(rootRef, ready) {
  useEffect(() => {
    if (!ready) return;
    const root = rootRef.current;
    const pages = [...root.querySelectorAll(':scope > section')];
    const desktop = window.matchMedia('(min-width: 900px) and (min-height: 650px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animation = 0;
    let moving = false;
    let wheelTotal = 0;
    let lastWheel = 0;
    let wheelLocked = false;
    const nearest = () => pages.reduce((best, page, index) => Math.abs(page.offsetTop - window.scrollY) < Math.abs(pages[best].offsetTop - window.scrollY) ? index : best, 0);
    const finish = () => {
      moving = false;
      root.classList.remove('is-jumping');
      document.documentElement.classList.remove('is-page-scrolling');
    };
    const go = (index, speed = 100, remember = true) => {
      index = Math.max(0, Math.min(pages.length - 1, index));
      const from = window.scrollY;
      const target = pages[index].offsetTop;
      const distant = Math.abs(index - nearest()) > 1;
      cancelAnimationFrame(animation);
      finish();
      if (remember && location.hash !== `#${pages[index].id}`) history.pushState(null, '', `#${pages[index].id}`);
      if (motion.matches || Math.abs(target - from) < 2) {
        window.scrollTo({ top: target, behavior: 'instant' });
        return;
      }
      moving = true;
      document.documentElement.classList.add('is-page-scrolling');
      if (distant) root.classList.add('is-jumping');
      const duration = distant ? 680 : Math.max(480, 780 - Math.abs(speed) * 1.2);
      const start = performance.now();
      const tick = now => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
        window.scrollTo({ top: from + (target - from) * eased, behavior: 'instant' });
        if (progress < 1) animation = requestAnimationFrame(tick);
        else finish();
      };
      animation = requestAnimationFrame(tick);
    };
    const canScrollInside = (target, delta) => {
      for (let element = target; element && element !== root; element = element.parentElement) {
        if (!/(auto|scroll)/.test(getComputedStyle(element).overflowY)) continue;
        if (element.scrollHeight > element.clientHeight + 2 && (delta > 0 ? element.scrollTop + element.clientHeight < element.scrollHeight - 2 : element.scrollTop > 0)) return true;
      }
      return false;
    };
    const wheel = event => {
      if (!desktop.matches || event.ctrlKey || event.target.closest('dialog') || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      if (canScrollInside(event.target, delta)) return;
      event.preventDefault();
      const now = performance.now();
      if (now - lastWheel > 320) { wheelTotal = 0; if (!moving) wheelLocked = false; }
      lastWheel = now;
      if (moving || wheelLocked) return;
      if (Math.sign(wheelTotal) !== Math.sign(delta)) wheelTotal = 0;
      wheelTotal += delta;
      if (Math.abs(wheelTotal) < 28) return;
      wheelLocked = true;
      go(nearest() + Math.sign(wheelTotal), wheelTotal);
      wheelTotal = 0;
    };
    const key = event => {
      if (!desktop.matches || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('dialog, input, textarea, select, button, [role="tab"], [contenteditable="true"]')) return;
      let index = nearest();
      if (['ArrowDown', 'PageDown', ' '].includes(event.key)) index += event.shiftKey ? -1 : 1;
      else if (['ArrowUp', 'PageUp'].includes(event.key)) index--;
      else if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = pages.length - 1;
      else return;
      event.preventDefault();
      if (!moving) go(index);
    };
    const click = event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href]');
      if (!link || link.target === '_blank') return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const index = pages.findIndex(page => `#${page.id}` === url.hash);
      if (index < 0) return;
      event.preventDefault();
      go(index);
    };
    const restore = () => {
      const index = pages.findIndex(page => `#${page.id}` === location.hash);
      if (index >= 0 || !location.hash) go(Math.max(0, index), 100, false);
    };
    const resize = () => { cancelAnimationFrame(animation); finish(); };
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('page-entered', entry.isIntersecting && entry.intersectionRatio >= .45);
    }), { threshold: [0, .45] });
    pages.forEach(page => observer.observe(page));
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', key);
    root.addEventListener('click', click);
    window.addEventListener('popstate', restore);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animation);
      finish();
      observer.disconnect();
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', key);
      root.removeEventListener('click', click);
      window.removeEventListener('popstate', restore);
      window.removeEventListener('resize', resize);
    };
  }, [rootRef, ready]);
}
