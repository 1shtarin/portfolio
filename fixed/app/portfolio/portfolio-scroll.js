// Smooth document scrolling while keeping project openings and hand-offs atomic.
// Touch, scrollbars, and assistive navigation retain native scrolling; an idle
// gesture settles only the transition zones, never the middle of project artwork.
export function createPortfolioScroll({ root, chapters, getBounds, motion }) {
  let frame = 0, timer = 0, target = window.scrollY, tween = null;
  let direction = 1, lastY = window.scrollY, lastTime = 0, lockedUntil = 0;
  let touching = false;
  const limit = value => Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, value));
  const geometry = chapter => {
    const start = chapter.section.getBoundingClientRect().top + scrollY - getBounds().top;
    return { start, reading: start + chapter.open, end: start + chapter.open + chapter.travel };
  };
  const current = () => {
    let index = 0;
    chapters.forEach((chapter, i) => { if (geometry(chapter).start <= scrollY + 2) index = i; });
    return { index, ...geometry(chapters[index]) };
  };
  const cancel = () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    frame = 0;
    tween = null;
    target = scrollY;
    root.dataset.scrolling = 'idle';
  };
  const scheduleSettle = () => {
    clearTimeout(timer);
    timer = setTimeout(settle, 160);
  };
  const tick = now => {
    const elapsed = Math.min(40, now - (lastTime || now - 16));
    lastTime = now;
    let next;
    if (tween) {
      const progress = Math.min(1, (now - tween.time) / tween.duration);
      const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      next = tween.from + (tween.to - tween.from) * eased;
      if (progress === 1) { target = tween.to; tween = null; lockedUntil = now + 140; }
    } else {
      next = scrollY + (target - scrollY) * (1 - Math.exp(-elapsed / 85));
      if (Math.abs(next - target) < 1) next = target;
    }
    window.scrollTo({ top: next, behavior: 'instant' });
    if (tween || Math.abs(scrollY - target) > 1) frame = requestAnimationFrame(tick);
    else { frame = 0; root.dataset.scrolling = 'idle'; scheduleSettle(); }
  };
  const animate = (destination, duration = 680) => {
    cancel();
    target = limit(destination);
    if (motion.matches) { window.scrollTo({ top: target, behavior: 'instant' }); return; }
    if (Math.abs(target - scrollY) < 1) return;
    tween = { from: scrollY, to: target, time: performance.now(), duration };
    root.dataset.scrolling = 'transition';
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const nextStart = index => index + 1 < chapters.length
    ? geometry(chapters[index + 1]).start
    : document.documentElement.scrollHeight - innerHeight;
  function settle() {
    if (motion.matches || touching || frame || tween) return;
    const { index, start, reading, end } = current();
    if (scrollY > start + 2 && scrollY < reading - 2) animate(direction > 0 ? reading : start, 520);
    else if (scrollY > end + 2 && index < chapters.length - 1) animate(direction > 0 ? nextStart(index) : end, 680);
  }
  const advance = delta => {
    const sign = Math.sign(delta);
    if (!sign || performance.now() < lockedUntil) return;
    if (tween) {
      if (sign === Math.sign(tween.to - tween.from)) return;
      cancel();
    }
    direction = sign;
    const { index, start, reading, end } = current();
    if (scrollY < reading - 2) {
      const destination = sign > 0 ? reading : scrollY <= start + 2 && index > 0 ? geometry(chapters[index - 1]).end : start;
      animate(destination);
      return;
    }
    if (sign < 0 && scrollY <= reading + 2) { animate(start); return; }
    if (sign > 0 && scrollY >= end - 2) { animate(nextStart(index), 820); return; }
    if (scrollY > end + 2) { animate(sign > 0 ? nextStart(index) : end, 820); return; }
    target = Math.max(reading, Math.min(end, target + delta * (1 + Math.min(Math.abs(delta) / 600, .25))));
    root.dataset.scrolling = 'reading';
    if (!frame) { lastTime = performance.now(); frame = requestAnimationFrame(tick); }
  };
  const nativeControl = target => target instanceof Element && target.closest('[data-scroll-native], video, input, textarea, select, [contenteditable="true"]');
  const wheel = event => {
    if (motion.matches || event.defaultPrevented || event.ctrlKey || event.metaKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || nativeControl(event.target) || root.closest('[inert]')) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? getBounds().height : 1;
    advance(event.deltaY * unit);
  };
  const key = event => {
    if (motion.matches || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
        nativeControl(event.target) || event.target.closest?.('button') || root.closest('[inert]')) return;
    const height = getBounds().height;
    const delta = { ArrowDown: 70, ArrowUp: -70, PageDown: height * .8, PageUp: -height * .8, ' ': height * (event.shiftKey ? -.8 : .8) }[event.key];
    if (delta) { event.preventDefault(); advance(delta); }
    else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      animate(event.key === 'Home' ? 0 : geometry(chapters.at(-1)).end);
    }
  };
  const onScroll = () => {
    if (!frame && !tween) {
      if (Math.abs(scrollY - lastY) > 1) direction = Math.sign(scrollY - lastY);
      target = scrollY;
      if (!touching) scheduleSettle();
    }
    lastY = scrollY;
  };
  const touchStart = () => { touching = true; cancel(); };
  const touchEnd = () => { touching = false; scheduleSettle(); };
  const pointerDown = () => cancel();
  window.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('keydown', key);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('touchstart', touchStart, { passive: true });
  window.addEventListener('touchend', touchEnd, { passive: true });
  window.addEventListener('touchcancel', touchEnd, { passive: true });
  window.addEventListener('pointerdown', pointerDown, { passive: true });
  motion.addEventListener('change', cancel);
  return {
    cancel,
    goTo: (index, expanded = false) => {
      if (motion.matches && expanded) { chapters[index].body.scrollIntoView({ behavior: 'instant' }); return; }
      const destination = geometry(chapters[index]);
      animate(expanded ? destination.reading : destination.start, expanded ? 680 : 820);
    },
    destroy() {
      cancel();
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', key);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchstart', touchStart);
      window.removeEventListener('touchend', touchEnd);
      window.removeEventListener('touchcancel', touchEnd);
      window.removeEventListener('pointerdown', pointerDown);
      motion.removeEventListener('change', cancel);
    },
  };
}
