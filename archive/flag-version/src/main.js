import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { animate, press } from 'motion';
import { createFilm } from './film.js';
import { createFlag } from './flag.js';

// Number of frames in public/film/<section>/. While a section has 0, the flag flies instead.
const FRAMES = { journey: 0, play: 0 };

gsap.registerPlugin(ScrollTrigger);
const $ = (s) => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Student numbers from servetoimpact.org/next-gen-projects
const places = [
  { name: 'Drouillard', count: 22, text: 'Started in 2020, in a city living with gang violence. It gives young people somewhere else to go.' },
  { name: 'Mirebalais', count: 22, text: 'The town has many schools but few places to learn a trade. This is one.' },
  { name: 'Passe-Pilons', count: 50, text: 'Most teenagers here had no way to keep studying and no job to go to.' },
  { name: 'Jonc', count: 22, text: 'For young people whose parents could not pay for secondary school.' },
];
$('.places').innerHTML = places.map((p) => `<li><h3>${p.name}</h3><p class="count">${p.count} students</p><p>${p.text}</p></li>`).join('');

// ---- scroll

const lenis = calm ? null : new Lenis({ lerp: 0.09 });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

const triggers = {};
const scrub = (id, start = 'top top') => {
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: `#${id}`, start, end: 'bottom bottom', scrub: true } });
  triggers[id] = tl.scrollTrigger;
  return tl;
};
const chapter = (tl, name, from, to) => {
  const el = `[data-chapter="${name}"]`;
  tl.fromTo(el, { autoAlpha: 0, y: calm ? 0 : 70 }, { autoAlpha: 1, y: 0, duration: 4, ease: 'power2.out' }, from);
  if (to) tl.to(el, { autoAlpha: 0, y: calm ? 0 : -70, duration: 3, ease: 'power2.in' }, to);
};

// 0-100 timelines. The camera flies up to the cloth, drifts along it, and pulls back out at the end.
const opening = { near: calm ? 1 : 0, u: 0.5, v: 0.56 }, closing = { near: 1, u: 0.42, v: 0.24 };

const j = scrub('journey');
j.to('.hero', { y: () => (calm ? 0 : innerHeight * 0.35), duration: 11, ease: 'power1.in' }, 0)
  .to('.hero', { autoAlpha: 0, duration: 6 }, 5)
  .to(opening, { near: 1, duration: 27, ease: 'power1.inOut' }, 0)
  .to(opening, { u: 0.62, v: 0.78, duration: 18, ease: 'sine.inOut' }, 38)
  .to(opening, { u: 0.4, v: 0.24, duration: 16, ease: 'sine.inOut' }, 68);
chapter(j, 'flag', 25, 38);
chapter(j, 'school', 52, 68);
chapter(j, 'sewing', 80);
j.set({}, {}, 100);

const line = $('#line p');
line.setAttribute('aria-label', line.textContent);
line.innerHTML = line.textContent.split(' ').map((w) => `<b aria-hidden="true">${[...w].map((c) => `<span>${c}</span>`).join('')}</b>`).join(' ');
scrub('line').to('#line span', { opacity: 1, duration: 0.01, stagger: 1 }, 1).set({}, {}, '+=12');

const f = scrub('play', 'top bottom');
f.to(closing, { u: 0.6, v: 0.76, duration: 30, ease: 'sine.inOut' }, 28)
  .to(closing, { near: 0, duration: 24, ease: 'power1.inOut' }, 68);
chapter(f, 'club', 17, 30);
chapter(f, 'team', 37, 50);
chapter(f, 'kit', 57, 70);
chapter(f, 'give', 86);
f.set({}, {}, 100);

// solid sections: the flag behind them rests, and the menu needs a background as they slide under it
const covers = [['#line', '#projects'], ['#donate', 'footer']].map(([from, to]) => ScrollTrigger.create({ trigger: from, start: 'top top', endTrigger: to, end: 'bottom bottom' }));
for (const id of ['#projects', '#donate']) ScrollTrigger.create({ trigger: id, start: 'top 80px', end: 'bottom top', toggleClass: { targets: '.bar', className: 'solid' } });

const go = (target) => {
  const [id, at] = target.split(':'), t = triggers[id];
  const y = t.start + (t.end - t.start) * at;
  lenis ? lenis.scrollTo(y, { duration: 2.2 }) : scrollTo(0, y);
};
document.querySelectorAll('[data-go]').forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); go(el.dataset.go); }));

// ---- buttons

press('.button', (el) => {
  animate(el, { scale: 0.95 }, { duration: 0.1 });
  return () => animate(el, { scale: 1 }, { type: 'spring', stiffness: 600, damping: 18 });
});

// ---- picture: the film where there is one, the 3D flag where there is not

const films = Object.fromEntries(Object.entries(FRAMES).filter(([, n]) => n).map(([id, n]) => [id, createFilm($('#film'), id, n)]));
document.documentElement.classList.toggle('has-film', Object.keys(films).length > 0);
let flag;
try {
  flag = createFlag($('#flag'));
  addEventListener('resize', flag.resize);
} catch (err) {
  console.warn('No 3D graphics here, showing the page on plain colour:', err);
}

gsap.ticker.add((t) => {
  if (covers.some((c) => c.isActive)) return;
  const id = triggers.play.progress > 0 ? 'play' : 'journey';
  $('#film').hidden = !films[id];
  if (films[id]) films[id].draw(triggers[id].progress);
  else flag?.render(id === 'play' ? closing : opening, calm ? null : t);
});
