import { $, $$, ScrollTrigger, gsap } from './shared';

// ---- posters that travel along a curve behind the sculpture. state: { spread: 0 closed to 1 open, lift: 0 to 1 off the top }

// The free space the posters may use: under the headline and above the button on the left, between badge and text on the right.
function lanes(stage, card) {
  const W = innerWidth, H = stage.clientHeight, GAP = 18; // the stage keeps its height when a phone's address bar slides away
  const top = (el) => el.offsetTop ?? parseFloat(getComputedStyle(el).top);
  const seen = (s) => { const el = $(s, stage); return el && getComputedStyle(el).display !== 'none' ? el : null; };
  const h1 = $('h1', stage), button = seen('.sponsor'), badge = seen('.badge'), text = seen('.blurb');
  const under = h1.offsetTop + h1.offsetHeight + GAP, wideTitle = h1.offsetLeft + h1.offsetWidth > W * 0.62;
  const floor = (el) => (el ? top(el) - GAP : H - GAP);
  const left = [under, text && text.offsetLeft < W * 0.3 ? Math.min(floor(button), floor(text)) : floor(button)];
  const right = [Math.max(H * 0.14, badge ? top(badge) + badge.getBoundingClientRect().height + GAP : 0, wideTitle ? under : 0), floor(text)];
  const mid = ([a, b]) => (a + b) / 2, w = card.offsetWidth, h = card.offsetHeight;
  const fit = ([a, b]) => Math.min(1, (b - a) / (h + w * 0.2)); // a tilted card is taller than an upright one
  return { card, W, H, yl: mid(left), yr: mid(right), yc: Math.max(H * 0.68, mid(left), mid(right)), fl: fit(left), fr: fit(right) };
}
let lane = null;
let width = innerWidth;
addEventListener('resize', () => { if (innerWidth !== width || matchMedia('(hover: hover)').matches) { lane = null; width = innerWidth; } });

export function drawOrbit(cards, t, state) {
  const n = cards.length;
  if (lane?.card !== cards[0]) lane = lanes(cards[0].closest('.stage'), cards[0]);
  const { W, H, yl, yr, yc, fl, fr } = lane;
  cards.forEach((el, i) => {
    const at = (i / n + t * 0.014) % 1;
    const u = 0.5 + (at * 1.36 - 0.68) * state.spread, v = Math.min(1, Math.max(0, u)); // across the screen, 0 to 1
    // level beside the text on both sides, dipping behind the sculpture in the middle
    const side = v < 0.5 ? yl : yr, dip = Math.sin(Math.PI * v) ** 3, y = side + (yc - side) * dip;
    const deg = (v < 0.5 ? -5 : -7) + 12 * dip + (i % 2 ? 2 : -2);
    const size = Math.min(0.96, v < 0.5 ? fl : fr) * (1 - 0.16 * dip);
    el.style.transform = `translate(-50%,-50%) translate(${u * W}px,${y - state.lift * H}px) rotate(${deg}deg) scale(${size})`;
  });
}

export const scrub = (trigger, extra) => gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true, ...extra } });

// ---- panels side by side: the row slides sideways during the first `share` percent of the scene

export function slidePanels(section, share) {
  const track = $('.track', section), w = scrub(section);
  w.to(track, { x: () => innerWidth - track.scrollWidth, duration: share }, 0);
  $$('.panel', section).forEach((p, i) => raise(p, i ? { containerAnimation: w.getTweensOf(track)[0], start: 'left 95%', end: 'left 25%' } : { trigger: section, start: 'top 80%', end: 'top 5%' }));
  $$('.shots img', section).forEach((img) => gsap.fromTo(img, { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: w.getTweensOf(track)[0], start: 'left right', end: 'right left', scrub: true } }));
  return w;
}

// The photos in a panel come up one after another as it arrives.
export function raise(panel, when) {
  const photos = $$('.shots figure', panel);
  if (photos.length) gsap.fromTo(photos, { y: () => innerHeight * 0.55 }, { y: 0, stagger: 0.18, ease: 'power2.out', scrollTrigger: { trigger: panel, scrub: true, ...when } });
}

// ---- a line that draws itself and switches on each stop as it gets there

export function drawLine(section) {
  const line = $('.draw', section), list = $('ol', section), stops = $$('ol > li', section), full = line.getTotalLength();
  // Every stop is a point the path is drawn through, so the line up to it is the path cut off there.
  const d = line.getAttribute('d'), piece = line.cloneNode();
  const lengths = stops.map((li) => {
    const point = `${li.style.getPropertyValue('--x')} ${li.style.getPropertyValue('--y')}`;
    piece.setAttribute('d', d.slice(0, d.indexOf(point) + point.length));
    return piece.getTotalLength() / full;
  });
  ScrollTrigger.create({ trigger: section, start: 'top 55%', end: 'bottom 92%', scrub: true, onUpdate: ({ progress }) => {
    const wide = innerWidth > 800;
    line.style.strokeDashoffset = 1 - progress;
    list.style.setProperty('--drawn', progress);
    stops.forEach((li, i) => li.classList.toggle('on', progress >= (wide ? lengths[i] : (i + 0.15) / stops.length)));
  } });
  const drift = (el, from, to) => el && gsap.fromTo(el, { y: from }, { y: to, ease: 'none', scrollTrigger: { trigger: section, scrub: true } });
  drift($('.one', section), 160, -260);
  drift($('.two', section), 240, -200);
}

export const riseFolders = (list) => gsap.from($$('li', list), { y: 90, opacity: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out', scrollTrigger: { trigger: list, start: 'top 85%' } });
