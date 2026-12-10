const faqList = document.querySelector('.faq__list');
const ONE_AT_A_TIME = true;

function setOpen(item, open) {
  item.classList.toggle('is-open', open);
  item.querySelector('.faq__question').setAttribute('aria-expanded', String(open));
}

faqList.addEventListener('click', (e) => {
  const button = e.target.closest('.faq__question');
  if (!button) return;

  const item = button.closest('.faq__item');
  const willOpen = !item.classList.contains('is-open');

  if (ONE_AT_A_TIME && willOpen) {
    faqList.querySelectorAll('.faq__item.is-open').forEach((other) => setOpen(other, false));
  }

  setOpen(item, willOpen);
});