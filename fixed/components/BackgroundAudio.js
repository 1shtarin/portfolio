'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { IntroReadyContext } from './HomeIntro';
import { sitePath } from '../lib/site-path';

export default function BackgroundAudio() {
  const ready = useContext(IntroReadyContext);
  const audioRef = useRef(null);
  const enabledRef = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.src = sitePath('/backgorundfaudio.mp3');
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    const onPlaying = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onPause);

    // Listen during the intro too: Continue and Skip are user gestures that
    // browsers can use to authorize audio, unlike a later animation callback.
    const interact = event => {
      if (!enabledRef.current || !audio.paused) return;
      if (event.target instanceof Element && event.target.closest('[data-background-audio-control]')) return;
      if (audio.error) audio.load();
      audio.play().catch(() => {});
    };
    document.addEventListener('click', interact, true);
    document.addEventListener('keydown', interact, true);
    return () => {
      document.removeEventListener('click', interact, true);
      document.removeEventListener('keydown', interact, true);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onPause);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !ready || !enabledRef.current || !audio.paused) return;
    // Autoplay may be blocked; the gesture listeners and button can retry.
    // Changing intro state must not cancel an already pending play request.
    audio.play().catch(() => {});
  }, [ready]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio || !ready) return;
    if (playing) {
      enabledRef.current = false;
      audio.pause();
    } else {
      enabledRef.current = true;
      if (audio.error) audio.load();
      // Keep this call inside the click handler for browsers requiring a gesture.
      audio.play().catch(() => {});
    }
  };

  if (!ready) return null;
  const label = playing ? 'Pause background music' : 'Play background music';
  return (
    <button className="background-audio" data-background-audio-control data-playing={playing}
      onClick={toggle} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        {playing ? <><path d="M15 8a6 6 0 0 1 0 8" /><path d="M18 5a10 10 0 0 1 0 14" /></> : <path d="m16 9 6 6m0-6-6 6" />}
      </svg>
    </button>
  );
}
