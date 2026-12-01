'use client';

import { useEffect } from 'react';

import { sitePath } from '../lib/site-path';

export default function ClickSounds() {
  useEffect(() => {
    const navigation = new Audio(sitePath('/Capskako.wav'));
    navigation.preload = 'auto';
    const play = event => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href]');
      let sound;
      if (link) {
        const url = new URL(link.href, window.location.href);
        if (!link.hasAttribute('download') && /^https?:$/.test(url.protocol) &&
            (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search)) {
          sound = navigation;
        }
      }
      if (!sound) return;
      sound.currentTime = 0;
      sound.play().catch(() => {});
    };
    document.addEventListener('click', play, true);
    return () => {
      document.removeEventListener('click', play, true);
      navigation.pause();
    };
  }, []);
  return null;
}
