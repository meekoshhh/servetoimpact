import { home } from './home';
import { inner } from './inner';
import { $, gsap, smooth } from './shared';

export async function start(signal, opened) {
  await document.fonts.ready; // headings are split into lines, so the letters must have their final width
  if (signal.aborted) return;
  const lenis = smooth(signal), scenes = gsap.context(() => ($('.site.home') ? home : inner)({ lenis, signal, opened }));
  signal.addEventListener('abort', () => scenes.revert());
}
