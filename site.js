const burger = document.querySelector('.burger'), nav = document.querySelector('.nav');
const setNav = open => {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.innerHTML = open ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>' : 'Меню';
  open ? burger.setAttribute('aria-label', 'Закрыть меню') : burger.removeAttribute('aria-label');
};
burger.onclick = () => setNav(!nav.classList.contains('open'));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); burger.focus(); } });

// Photo viewer: photos inside the same [data-gallery] are browsed together
const box = document.querySelector('dialog');
let set = [], at = 0;
const show = i => {
  at = (i + set.length) % set.length;
  const b = set[at], img = box.querySelector('img');
  img.src = b.dataset.full;
  img.alt = b.querySelector('img').alt;
  box.querySelector('figcaption').textContent = b.dataset.caption || '';
};
document.addEventListener('click', e => {
  const b = e.target.closest('.zoom');
  if (!b) return;
  set = [...(b.closest('[data-gallery]') || b.parentNode).querySelectorAll('.zoom')];
  box.querySelectorAll('.prev, .next').forEach(x => x.hidden = set.length < 2);
  show(set.indexOf(b));
  box.showModal();
});
box.querySelector('.prev').onclick = () => show(at - 1);
box.querySelector('.next').onclick = () => show(at + 1);
box.querySelector('.x').onclick = () => box.close();
box.onclick = e => { if (e.target.tagName === 'FIGURE') box.close(); };
box.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };

// Cat blocks: each one stays put while the next slides over it
document.querySelectorAll('.stack > .section:not(:last-child)').forEach(s => {
  new ResizeObserver(() => s.style.setProperty('--h', s.offsetHeight + 'px')).observe(s);
  s.classList.add('stick');
  // Keyboard: if focus lands on something already covered, scroll back until it shows
  s.addEventListener('focusin', e => {
    if (!e.target.matches(':focus-visible')) return;
    const hidden = e.target.getBoundingClientRect().bottom + 20 - s.nextElementSibling.getBoundingClientRect().top;
    if (hidden > 0) scrollBy({ top: -hidden, behavior: 'instant' });
  });
});

// Back to top: shows after the first screen and stays above the footer
const up = document.querySelector('.to-top'), foot = document.querySelector('.foot');
const place = () => {
  up.classList.toggle('on', scrollY > innerHeight);
  up.style.setProperty('--up', Math.max(0, foot ? innerHeight - foot.getBoundingClientRect().top : 0) + 'px');
};
up.onclick = () => {
  scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  document.querySelector('.logo').focus({ preventScroll: true });
};
addEventListener('scroll', place, { passive: true });
addEventListener('resize', place);
place();
