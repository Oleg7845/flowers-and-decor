const topBar = document.querySelector('.top_bar');
let lastScrollY = window.scrollY;
let ticking = false;

function update() {
    const currentY = window.scrollY;
    const delta = currentY - lastScrollY;

    if (currentY <= 0) {
        topBar.classList.remove('top_bar--hidden');
    } else if (Math.abs(delta) > 5) {
        topBar.classList.toggle('top_bar--hidden', delta > 0);
    }

    lastScrollY = currentY;
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
    }
}, { passive: true });