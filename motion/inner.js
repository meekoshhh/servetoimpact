import { $, $$, gsap, hideBar, onFrame, ready, riseFlag, riseHeadings, split, trophyIn } from './shared';
import { drawLine, drawOrbit, raise, riseFolders, scrub, slidePanels } from './scenes';

// Every other page: runs whichever scenes the page has.
export function inner({ signal, opened }) {
  const hero = $('.cover'), beliefs = $('.creed'), orbit = { spread: 0, lift: 0 };
  if (hero) cover(hero, orbit, signal);
  if (beliefs) creed(beliefs, signal);
  $$('.spin').forEach(spin);
  $$('.work').forEach((s) => slidePanels(s, 100));
  $$('.duo .panel').forEach((p) => {
    raise(p, { start: 'top 85%', end: 'top 15%' });
    const cut = $('.cut', p);
    if (cut) gsap.fromTo(cut, { yPercent: 22 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: p, start: 'top 90%', end: 'top 10%', scrub: true } });
  });
  $$('.steps').forEach(drawLine);
  $$('.read').forEach(read);
  $$('.night').forEach(night);
  $$('.folders ul').forEach(riseFolders);
  riseHeadings($$('.steps h2, .folders h2, .faq h2, .shout h2, footer h2'));
  riseFlag();
  hideBar();
  ready(orbit, opened, signal);
}

// How each sculpture moves while the first screen is scrolled through.
const moves = {
  roll: (t, el) => t.fromTo(el, { rotation: 0 }, { rotation: 620, duration: 88 }, 6).to(el, { yPercent: -16, duration: 24, ease: 'sine.inOut' }, 6),
  carry: (t, el) => t.to(el, { keyframes: { rotation: [0, -5, 4, -4, 5, -3, 0], y: [0, -26, 0, -26, 0, -26, 0] }, duration: 88, ease: 'none' }, 6),
  swing: (t, el) => t.to(el, { keyframes: { rotation: [0, 9, -8, 7, -6, 4, 0] }, duration: 88, ease: 'none' }, 6),
  sway: (t, el) => t.to(el, { keyframes: { rotation: [0, 6, -5, 6, -4, 0] }, duration: 88, ease: 'none' }, 6),
  turn: (t, el) => t.to(el, { rotation: 120, duration: 88 }, 6),
  stitch: (t, el) => t.to(el, { keyframes: { y: Array.from({ length: 37 }, (_, i) => (i % 2 ? -9 : 0)) }, duration: 88, ease: 'none' }, 6),
  lift: (t, el) => t.fromTo(el, { scale: 1 }, { scale: 1.14, duration: 88 }, 6),
};

// The headline leaves, the sculpture steps aside (down, on a phone), and one sentence arrives whole and stays put.
function cover(section, orbit, signal) {
  const line = $('.sentence', section), object = $('.object', section), cards = $$('.orbit .poster', section).filter((c) => c.offsetWidth);
  const wide = () => innerWidth > 800, t = scrub(section);
  t.to($$('h1, .blurb, .sponsor', section), { y: () => -innerHeight, duration: 36 }, 0)
    .to(orbit, { lift: 1, duration: 36 }, 0)
    .to($('.orbit', section), { autoAlpha: 0, duration: 6 }, 28)
    // by position, not transform: the sculpture is centred with CSS `translate`, which a GSAP x or y would replace
    .to(object, { left: () => (wide() ? '74%' : `${object.offsetLeft}px`), marginTop: () => (wide() ? 0 : innerHeight * 0.1), marginBottom: () => (wide() ? 0 : -innerHeight * 0.14), duration: 40, ease: 'power2.inOut' }, 10)
    .fromTo(line, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 22, ease: 'power2.out' }, 22);
  moves[section.dataset.move](t, $('.thing', section));
  t.set({}, {}, 100);
  onFrame(signal, (time) => { if (t.scrollTrigger.progress < 0.36) drawOrbit(cards, time, orbit); });
}

// The four-sided box. The sentence beside it stays still (CSS places both).
function spin(section) {
  const box = $('.box', section), facts = $$('.fact', section).map((f) => $$('span > span, b > span', f));
  gsap.set(facts.flat(), { yPercent: 115 });
  gsap.from($('.holder', section), { y: () => innerHeight * 0.7, ease: 'none', scrollTrigger: { trigger: section, start: 'top 90%', end: 'top top', scrub: true } });
  const t = scrub(section);
  t.fromTo($$('.face:not(.sun)', section), { visibility: 'hidden' }, { visibility: 'visible', duration: 0.1 }, 15);
  facts.forEach((f, i) => t.to(f, { yPercent: 0, duration: 4, stagger: 1, ease: 'power2.out' }, 1 + i * 26));
  [16, 42, 68].forEach((at, i) => t.to(box, { rotationY: -90 * (i + 1), duration: 13, ease: 'power1.inOut' }, at));
  t.set({}, {}, 100);
}

// Large text that lights up word by word.
function read(section) {
  const p = $('p', section), walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  for (const node of texts) {
    const bits = node.textContent.split(/(\s+)/).map((w) => { if (!w.trim()) return w; const s = document.createElement('span'); s.className = 'w'; s.textContent = w; return s; });
    node.replaceWith(...bits);
  }
  const t = scrub(section);
  t.fromTo($$('.w, .pic', p), { opacity: 0.42 }, { opacity: 1, duration: 4, stagger: 1 }, 0).set({}, {}, '+=8');
}

// A dark room where one thing is lit.
function night(section) {
  const words = split($('h2', section)), t = scrub(section);
  gsap.set(words, { yPercent: 115 });
  t.fromTo($('.room', section), { opacity: 0.1, scale: 1.14 }, { opacity: 1, scale: 1, duration: 50 }, 0)
    .to(words, { yPercent: 0, duration: 14, stagger: 2, ease: 'power2.out' }, 22)
    .fromTo($('p', section), { opacity: 0 }, { opacity: 1, duration: 14 }, 42)
    .set({}, {}, 100);
}

// Beliefs: the lit logo turns while the texts change beside it, then the camera flies into the light.
function creed(section, signal) {
  const texts = $$('article', section), cam = { zoom: 0 }, t = scrub(section), gap = 88 / texts.length;
  texts.slice(1).forEach((a) => gsap.set(a, { autoAlpha: 0 }));
  texts.forEach((a, i) => {
    if (i) t.fromTo(a, { autoAlpha: 0, y: () => innerHeight * 0.3 }, { autoAlpha: 1, y: 0, duration: gap * 0.3, ease: 'power2.out' }, i * gap - gap * 0.02);
    t.to(a, { autoAlpha: 0, y: () => -innerHeight * 0.3, duration: gap * 0.26, ease: 'power2.in' }, (i + 1) * gap - gap * 0.28);
  });
  t.to(cam, { zoom: 1, duration: 10, ease: 'power2.in' }, 88).to($('.trophy', section), { x: 0, duration: 6, ease: 'power1.inOut' }, 86).fromTo($('.flash', section), { opacity: 0 }, { opacity: 1, duration: 4 }, 95).set({}, {}, 100);
  const trophy = trophyIn($('canvas', section), signal);
  onFrame(signal, (time) => { const p = t.scrollTrigger.progress; if (p < 0.99) trophy.render?.(cam.zoom, -0.35 + Math.sin(p * Math.PI * 5) * 0.65 + Math.sin(time * 0.5) * 0.08); });
}
