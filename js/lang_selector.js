document.querySelectorAll('[data-lang-switch]').forEach((root) => {
  const toggle = root.querySelector('.lang__toggle');
  const label = root.querySelector('.lang__current');
  const menu = root.querySelector('.lang__menu');
  const links = [...menu.querySelectorAll('a')];

  const pageLang = document.documentElement.lang.toLowerCase().split('-')[0];

  const current =
    links.find((a) => (a.getAttribute('lang') || '').toLowerCase() === pageLang) ||
    links.find((a) => a.getAttribute('aria-current') === 'true') ||
    links[0];

  links.forEach((a) => a.removeAttribute('aria-current'));
  current.setAttribute('aria-current', 'true');

  label.textContent = current.dataset.short || current.textContent.trim();
  toggle.setAttribute('aria-label', `Language: ${current.textContent.trim()}`);

  function setOpen(open) {
    root.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  function focusLink(index) {
    links[(index + links.length) % links.length].focus();
  }

  toggle.addEventListener('click', () => setOpen(!root.classList.contains('is-open')));

  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      focusLink(links.indexOf(current));
    }
  });

  menu.addEventListener('keydown', (e) => {
    const i = links.indexOf(document.activeElement);
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); focusLink(i + 1); break;
      case 'ArrowUp':   e.preventDefault(); focusLink(i - 1); break;
      case 'Home':      e.preventDefault(); focusLink(0); break;
      case 'End':       e.preventDefault(); focusLink(links.length - 1); break;
      case 'Escape':    setOpen(false); toggle.focus(); break;
    }
  });

  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) setOpen(false);
  });
  root.addEventListener('focusout', (e) => {
    if (!root.contains(e.relatedTarget)) setOpen(false);
  });
  window.addEventListener('scroll', () => setOpen(false), { passive: true });
});