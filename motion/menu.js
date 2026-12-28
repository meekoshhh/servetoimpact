// The bar grows into a picture menu. Mouse: opens on hover. Keyboard: Enter opens and moves in, Escape closes. Phone: one full-screen menu.
import { $, $$ } from './dom';

export function menu(signal) {
  const bar = $('.bar'), menu = $('#menu'), glide = $('.glide'), burger = $('.burger'), triggers = $$('#menu button'), sheets = $$('.sheet');
  const wide = matchMedia('(min-width: 801px)');
  let timer, from = 0;

  // The menu's pictures are only fetched once someone reaches for the menu.
  for (const kind of ['pointerenter', 'pointerdown', 'focusin']) bar.addEventListener(kind, () => bar.classList.add('warm'), { once: true, signal });

  const mark = (el) => {
    if (el) { glide.style.width = `${el.offsetWidth}px`; glide.style.transform = `translateX(${el.offsetLeft}px)`; }
    glide.classList.toggle('on', !!el);
  };

  function open(btn) {
    clearTimeout(timer);
    if (!bar.classList.contains('open')) from = scrollY;
    triggers.forEach((t) => t.setAttribute('aria-expanded', t === btn));
    sheets.forEach((s) => s.classList.toggle('on', s.id === btn.getAttribute('aria-controls')));
    bar.classList.add('open');
    mark(btn);
  }

  function close() {
    clearTimeout(timer);
    bar.classList.remove('open');
    document.documentElement.classList.remove('held');
    triggers.forEach((t) => t.setAttribute('aria-expanded', false));
    burger.setAttribute('aria-expanded', false);
    mark(null);
  }

  for (const btn of triggers) {
    btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { mark(btn); clearTimeout(timer); timer = setTimeout(open, 80, btn); } });
    btn.addEventListener('click', (e) => {
      const byKey = e.detail === 0, isOpen = btn.getAttribute('aria-expanded') === 'true';
      if (isOpen && (byKey || e.pointerType !== 'mouse')) return close();
      open(btn);
      if (byKey) setTimeout(() => $(`#${btn.getAttribute('aria-controls')} a`).focus(), 60);
    });
  }
  bar.addEventListener('pointerenter', () => clearTimeout(timer));
  bar.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && wide.matches) { clearTimeout(timer); timer = setTimeout(close, 220); } });
  menu.addEventListener('pointerleave', () => { clearTimeout(timer); mark(triggers.find((t) => t.getAttribute('aria-expanded') === 'true')); });

  burger.addEventListener('click', () => {
    if (bar.classList.contains('open')) return close();
    bar.classList.add('open');
    document.documentElement.classList.add('held');
    burger.setAttribute('aria-expanded', true);
  });

  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !bar.classList.contains('open')) return;
    const back = triggers.find((t) => t.getAttribute('aria-expanded') === 'true') ?? burger;
    close();
    back.focus();
  }, { signal });
  bar.addEventListener('focusout', (e) => { if (wide.matches && e.relatedTarget && !bar.contains(e.relatedTarget)) close(); });
  $('.scrim').addEventListener('click', close);
  $$('.mega a, .brand').forEach((a) => a.addEventListener('click', close));
  addEventListener('scroll', () => { if (wide.matches && bar.classList.contains('open') && Math.abs(scrollY - from) > 60) close(); }, { passive: true, signal });
  wide.addEventListener('change', close, { signal });
  signal.addEventListener('abort', close);

  // The group that holds the current page gets a dot.
  triggers.forEach((t) => t.classList.toggle('here', !!$(`#${t.getAttribute('aria-controls')} [aria-current]`)));
}
