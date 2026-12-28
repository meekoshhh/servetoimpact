'use client';
import { useLayoutEffect } from 'react';
import { controls } from '@/motion/controls';
import { menu } from '@/motion/menu';

let visited = false;

// Starts everything that moves on the page it is part of, and stops all of it when that page leaves.
// The pages are plain HTML from the server; the animation library is only fetched once the first screen is up.
export default function Motion() {
  useLayoutEffect(() => {
    const leave = new AbortController(), { signal } = leave, opened = visited ? performance.now() : 0; // the opening's CSS runs from here
    visited = true;
    menu(signal);
    controls(signal);
    if (document.documentElement.classList.contains('motion')) import('@/motion/start').then((m) => signal.aborted || m.start(signal, opened)).catch(console.error);
    return () => leave.abort();
  }, []);
  return null;
}
