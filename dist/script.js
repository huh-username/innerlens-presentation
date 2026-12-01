const slides = [...document.querySelectorAll('.slide')];
const count = document.getElementById('count');
const progress = document.getElementById('progress-fill');
const previous = document.getElementById('previous');
const next = document.getElementById('next');
let index = 0;

function show(newIndex) {
  index = Math.max(0, Math.min(slides.length - 1, newIndex));
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
  });
  count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  progress.style.width = `${((index + 1) / slides.length) * 100}%`;
  previous.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  history.replaceState(null, '', `#${index + 1}`);
}
previous.addEventListener('click', () => show(index - 1));
next.addEventListener('click', () => show(index + 1));
document.addEventListener('keydown', event => {
  if (['ArrowRight', 'PageDown', ' '].includes(event.key) && !event.target.closest('a, button')) { event.preventDefault(); show(index + 1); }
  if (['ArrowLeft', 'PageUp'].includes(event.key) && !event.target.closest('a, button')) { event.preventDefault(); show(index - 1); }
  if (event.key === 'Home') show(0);
  if (event.key === 'End') show(slides.length - 1);
});
let touchX = null;
document.addEventListener('touchstart', event => { touchX = event.changedTouches[0].screenX; }, {passive:true});
document.addEventListener('touchend', event => { if (touchX === null) return; const delta = event.changedTouches[0].screenX - touchX; if (Math.abs(delta) > 65) show(index + (delta < 0 ? 1 : -1)); touchX = null; }, {passive:true});
const hash = Number(location.hash.slice(1));
show(Number.isInteger(hash) && hash >= 1 && hash <= slides.length ? hash - 1 : 0);
