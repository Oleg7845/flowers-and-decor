(() => {
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('main-nav');
  const mobileQuery = window.matchMedia('(max-width: 900px)');

  function setNavOpen(open) {
    nav.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  burger.addEventListener('click', () => setNavOpen(!nav.classList.contains('is-open')));

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setNavOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) setNavOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setNavOpen(false);
  });

  window.addEventListener('scroll', () => setNavOpen(false), { passive: true });

  mobileQuery.addEventListener('change', () => setNavOpen(false));
})();