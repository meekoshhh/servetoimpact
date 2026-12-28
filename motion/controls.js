import { $, $$ } from './dom';

// Folders that open and carousels that slide. Works with reduced motion too.
export function controls(signal) {
  document.addEventListener('click', (e) => { const f = e.target.closest('.folder'); if (f) f.setAttribute('aria-expanded', f.getAttribute('aria-expanded') !== 'true'); }, { signal });

  // ---- carousels: native sideways scrolling, plus arrows and mouse dragging

  for (const c of $$('.carousel')) {
    const rail = $('.rail', c), [prev, next] = $$('.arrows button', c), slides = rail.children;
    const moving = document.documentElement.classList.contains('motion');
    const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
    const by = (n) => rail.scrollBy({ left: n * step(), behavior: moving ? 'smooth' : 'auto' });
    const sync = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; };
    prev.addEventListener('click', () => by(-1));
    next.addEventListener('click', () => by(1));
    rail.addEventListener('scroll', sync, { passive: true });
    const size = new ResizeObserver(sync);
    size.observe(rail);
    signal.addEventListener('abort', () => size.disconnect());

    let from = null, moved = 0;
    rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button === 0) { from = { x: e.clientX, left: rail.scrollLeft }; moved = 0; } });
    addEventListener('pointermove', (e) => {
      if (!from) return;
      moved = Math.max(moved, Math.abs(e.clientX - from.x));
      if (moved > 5) { rail.classList.add('drag'); rail.scrollLeft = from.left - (e.clientX - from.x); }
    }, { signal });
    addEventListener('pointerup', () => {
      if (!from) return;
      from = null;
      if (!rail.classList.contains('drag')) return;
      const to = Math.round(rail.scrollLeft / step()) * step();
      rail.scrollTo({ left: to, behavior: moving ? 'smooth' : 'auto' });
      setTimeout(() => rail.classList.remove('drag'), 450);
    }, { signal });
    rail.addEventListener('dragstart', (e) => e.preventDefault());
    rail.addEventListener('click', (e) => { if (moved > 5) { e.preventDefault(); moved = 0; } }, true);
  }
}
