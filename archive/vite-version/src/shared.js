import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import './nav.js';

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true }); // a phone's address bar sliding away must not re-measure the page
export { gsap, ScrollTrigger };
export const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const moving = document.documentElement.classList.contains('motion');

export function smooth() {
  const lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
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
export function ready(orbit) {
  const root = document.documentElement, enter = parseFloat(getComputedStyle(document.body).getPropertyValue('--enter'));
  root.classList.add('ready');
  gsap.to(orbit, { spread: 1, duration: 1.6, ease: 'power3.out', delay: Math.max(0, enter - performance.now() / 1000) });
  const rest = () => (window.requestIdleCallback ?? setTimeout)(() => root.classList.add('rest'));
  if (document.readyState === 'complete') rest(); else addEventListener('load', rest);
}

// The 3D logo is the heaviest part of the site, so it is only fetched when its scene is near. Empty until then.
export function trophyIn(canvas) {
  const trophy = {};
  import('./trophy.js').then((m) => m.createTrophy(canvas)).then((made) => Object.assign(trophy, made)).catch((err) => console.warn('No 3D graphics here, leaving the logo scene dark:', err));
  return trophy;
}

document.addEventListener('click', (e) => { const f = e.target.closest('.folder'); if (f) f.setAttribute('aria-expanded', f.getAttribute('aria-expanded') !== 'true'); });

// ---- carousels: native sideways scrolling, plus arrows and mouse dragging

for (const c of $$('.carousel')) {
  const rail = $('.rail', c), [prev, next] = $$('.arrows button', c), slides = rail.children;
  const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const by = (n) => rail.scrollBy({ left: n * step(), behavior: moving ? 'smooth' : 'auto' });
  const sync = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; };
  prev.addEventListener('click', () => by(-1));
  next.addEventListener('click', () => by(1));
  rail.addEventListener('scroll', sync, { passive: true });
  new ResizeObserver(sync).observe(rail);

  let from = null, moved = 0;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button === 0) { from = { x: e.clientX, left: rail.scrollLeft }; moved = 0; } });
  addEventListener('pointermove', (e) => {
    if (!from) return;
    moved = Math.max(moved, Math.abs(e.clientX - from.x));
    if (moved > 5) { rail.classList.add('drag'); rail.scrollLeft = from.left - (e.clientX - from.x); }
  });
  addEventListener('pointerup', () => {
    if (!from) return;
    from = null;
    if (!rail.classList.contains('drag')) return;
    const to = Math.round(rail.scrollLeft / step()) * step();
    rail.scrollTo({ left: to, behavior: moving ? 'smooth' : 'auto' });
    setTimeout(() => rail.classList.remove('drag'), 450);
  });
  rail.addEventListener('dragstart', (e) => e.preventDefault());
  rail.addEventListener('click', (e) => { if (moved > 5) { e.preventDefault(); moved = 0; } }, true);
}
