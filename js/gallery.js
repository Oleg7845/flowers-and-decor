const gallery = document.querySelector('.gallery');
const grid = gallery.querySelector('.gallery__grid');
const moreBtn = gallery.querySelector('.gallery__more');
const initial = Number(grid.dataset.initial) || 8;
const extraItems = [...grid.children].slice(initial);
const DURATION = 400;

if (extraItems.length) {
  const collapse = document.createElement('div');
  collapse.className = 'gallery__collapse';
  collapse.id = 'gallery-extra';

  const inner = document.createElement('div');
  inner.className = 'gallery__collapse_inner';

  const extraGrid = document.createElement('div');
  extraGrid.className = 'gallery__grid gallery__grid--extra';
  extraItems.forEach((item) => extraGrid.append(item));

  inner.append(extraGrid);
  collapse.append(inner);
  grid.after(collapse);

  moreBtn.hidden = false;
  moreBtn.setAttribute('aria-controls', collapse.id);

  let timer;
  moreBtn.addEventListener('click', () => {
    const open = !collapse.classList.contains('is-open');
    clearTimeout(timer);

    if (open) {
      collapse.classList.add('is-open');
      timer = setTimeout(() => collapse.classList.add('is-settled'), DURATION);
    } else {
      collapse.classList.remove('is-settled', 'is-open');
      if (gallery.getBoundingClientRect().top < 0) {
        gallery.scrollIntoView({ behavior: 'smooth' });
      }
    }

    moreBtn.setAttribute('aria-expanded', String(open));
    moreBtn.innerHTML = open ? '<i class="fa-solid fa-arrow-up"></i>' : '<i class="fa-solid fa-arrow-down"></i>';
  });
}