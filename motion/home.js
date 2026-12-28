import { $, $$, gsap, hideBar, onFrame, ready, riseFlag, riseHeadings, split, trophyIn } from './shared';
import { drawLine, drawOrbit, riseFolders, scrub, slidePanels } from './scenes';

// The landing page.
export function home({ lenis, signal, opened }) {
  const orbit = { spread: 0, lift: 0 }; // the posters that pass behind the sculpture
  // 1. sculpture -> card -> turning box -> classroom, on a 0-100 scale
  const box = $('.box'), CARD = 0.54;
  const aside = () => (innerWidth > 800 ? innerWidth * 0.22 : 0); // the card sits right of centre, leaving the sentence its own space
  const drop = () => (innerWidth > 800 ? 0 : innerHeight * 0.12); // on a phone it sits below the sentence instead
  const card = () => { const w = box.offsetWidth * CARD, h = box.offsetHeight * CARD; return { w, h, x: (innerWidth - w) / 2 + aside(), y: (innerHeight - h) / 2 + drop() }; };
  const heading = split('.desks h2');
  gsap.set([heading, '.fact span > span', '.fact b > span'], { yPercent: 115 });
  gsap.set('.mission, .desks p', { opacity: 0 });
  const t = scrub('#turn');
  t.to('h1, .badge, .sponsor, .blurb', { y: () => -innerHeight, duration: 11 }, 0)
    .to(orbit, { lift: 1, duration: 11 }, 0)
    .to('.orbit', { autoAlpha: 0, duration: 1 }, 10)
    .fromTo('.holder', { scale: 1, y: 0, x: () => innerWidth * (innerWidth > 800 ? 0.04 : 0) }, { scale: CARD, x: aside, y: () => { const c = card(); return c.y + c.h - innerHeight; }, duration: 12, ease: 'power1.inOut' }, 0)
    .fromTo('.face .bust', { scale: 1 }, { scale: 0.86, duration: 12, ease: 'power1.inOut' }, 0)
    .fromTo('.face .bg', { opacity: 0 }, { opacity: 1, duration: 5 }, 3)
    .set('.face:not(.sun)', { visibility: 'visible' }, 19.5)
    .fromTo('.face.sun', { borderRadius: 0 }, { borderRadius: () => box.offsetWidth * 0.022, duration: 1 }, 2)
    .fromTo('.sentence', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 7, ease: 'power2.out' }, 9)
    .to('.sentence', { autoAlpha: 0, duration: 5 }, 62);
  $$('.face .fact').forEach((f, i) => t.fromTo(f.querySelectorAll('span > span, b > span'), { yPercent: 115 }, { yPercent: 0, duration: 3, stagger: 0.8, ease: 'power2.out' }, 11 + i * 16));
  [20, 36, 52].forEach((at, i) => t.to(box, { rotationY: -90 * (i + 1), duration: 10, ease: 'power1.inOut' }, at));
  t.fromTo('.mission', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 4 }, 58)
    .fromTo('.desks', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 68)
    .fromTo('.desks', { clipPath: () => { const c = card(); return `inset(${c.y}px ${innerWidth - c.x - c.w}px ${innerHeight - c.y - c.h}px ${c.x}px round 14px)`; } }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 8, ease: 'power1.inOut' }, 69)
    .fromTo('.room', { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 11 }, 74)
    .fromTo('.over', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 4 }, 82)
    .fromTo(heading, { yPercent: 115 }, { yPercent: 0, duration: 4, stagger: 0.6, ease: 'power2.out' }, 80)
    .fromTo('.desks p', { opacity: 0 }, { opacity: 1, duration: 4 }, 86)
    .set({}, {}, 100);

  // 2. panels slide sideways, then the camera flies into the logo
  const cam = { zoom: 0 }, w = slidePanels($('#work'), 76);
  w.to(cam, { zoom: 1, duration: 17, ease: 'power2.in' }, 78)
    .fromTo('.flash', { opacity: 0 }, { opacity: 1, duration: 5 }, 90)
    .fromTo('.flash i', { opacity: 1 }, { opacity: 0, duration: 4 }, 96)
    .set({}, {}, 100);
  $$('.floats .poster').forEach((card) => { const drift = +card.style.getPropertyValue('--drift'); w.fromTo(card, { x: () => -drift * innerWidth * 0.012 }, { x: () => drift * innerWidth * 0.012, duration: 45 }, 25); });

  // 3. the line draws itself and switches each step on
  drawLine($('#steps'));

  // 4. headings, folders, footer flag
  riseHeadings($$('#steps h2, .carousel h2, #places h2, .faq h2, #donate h2, footer h2'));
  riseFolders($('#places ul'));
  riseFlag();
  $$('.strip ul').forEach((row, i) => gsap.fromTo(row, { x: () => (i ? innerWidth - row.scrollWidth : 0) }, { x: () => (i ? 0 : innerWidth - row.scrollWidth), ease: 'none', scrollTrigger: { trigger: '.strip', start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } }));

  hideBar();

  const cards = $$('.orbit .poster').filter((c) => c.offsetWidth);
  let trophy;
  onFrame(signal, (time) => {
    if (t.scrollTrigger.progress < 0.12) drawOrbit(cards, time, orbit);
    else if (t.scrollTrigger.progress > 0.6) trophy ??= trophyIn($('.trophy canvas'), signal); // several screens before it is seen
    const p = w.scrollTrigger.progress;
    if (p > 0.42 && p < 0.97) trophy?.render?.(cam.zoom, -0.5 + (p - 0.42) * 0.9 + Math.sin(time * 0.5) * 0.08);
  });

  ready(orbit, opened, signal);

  $$('a[href^="#"], a[href="/"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); go(a.getAttribute('href').replace(/^\/$/, '#top'), lenis, w); }));
  if (location.hash) go(location.hash, lenis, w, true);
}

function go(hash, lenis, work, immediate = false) {
  const el = document.querySelector(hash);
  if (!el) return;
  const st = work.scrollTrigger;
  // Panels sit side by side in one pinned screen, so their place on the page is a share of that screen's scroll.
  const y = el.matches('.panel') ? st.start + (st.end - st.start) * 0.76 * (el.offsetLeft / ($('.track').scrollWidth - innerWidth)) : hash === '#top' ? 0 : el.getBoundingClientRect().top + scrollY;
  lenis.scrollTo(y, { duration: 2, immediate, force: true });
  if (hash === '#donate') el.focus({ preventScroll: true });
}
