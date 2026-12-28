import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { $ } from './dom';

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true }); // a phone's address bar sliding away must not re-measure the page
export { gsap, ScrollTrigger };
export { $, $$ } from './dom';

// Runs on every frame until the page is left.
export function onFrame(signal, step) {
  gsap.ticker.add(step);
  signal.addEventListener('abort', () => gsap.ticker.remove(step));
}

export function smooth(signal) {
  const lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  onFrame(signal, (t) => lenis.raf(t * 1000));
  signal.addEventListener('abort', () => lenis.destroy());
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const split = (el) => SplitText.create(el, { type: 'lines,words', mask: 'lines', linesClass: 'ln' }).words;

export function riseHeadings(list) {
  for (const h of list) gsap.from(split(h), { yPercent: 115, duration: 0.9, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 90%' } });
}

export function riseFlag() {
  gsap.fromTo('.flag img', { yPercent: 22, scale: 1.18 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } });
}

// The menu leaves as you scroll down and comes back when you scroll up.
export function hideBar() {
  const past = () => innerHeight * 0.15;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => $('.bar').classList.toggle('away', s.scroll() > past() && s.direction > 0) });
  ScrollTrigger.create({ start: past, end: 'max', toggleClass: { targets: '.bar', className: 'solid' } });
}

// Everything is in place: show the moving parts, fan the posters out as the black sheet lifts, and fetch the pictures of the next scenes.
export function ready(orbit, opened, signal) {
  const root = document.documentElement, enter = parseFloat(getComputedStyle($('.site')).getPropertyValue('--enter'));
  root.classList.add('ready');
  gsap.to(orbit, { spread: 1, duration: 1.6, ease: 'power3.out', delay: Math.max(0, enter - (performance.now() - opened) / 1000) });
  signal.addEventListener('abort', () => root.classList.remove('ready', 'rest'));
  const rest = () => (window.requestIdleCallback ?? setTimeout)(() => signal.aborted || root.classList.add('rest'));
  if (document.readyState === 'complete') rest(); else addEventListener('load', rest, { signal });
}

// The 3D logo is the heaviest part of the site, so it is only fetched when its scene is near. Empty until then.
export function trophyIn(canvas, signal) {
  const trophy = {};
  import('./trophy').then((m) => signal.aborted || m.createTrophy(canvas, signal)).then((made) => Object.assign(trophy, made)).catch((err) => console.warn('No 3D graphics here, leaving the logo scene dark:', err));
  return trophy;
}
