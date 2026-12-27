const starGrid = document.querySelector('#stars');
const totalDays = 30;
const missedDays = new Set([2, 6, 9, 13, 21, 24]);
let complete = false;
function renderStars() {
  const stars = Array.from({length: totalDays}, (_, index) => {
    const star = document.createElement('span');
    const today = index === totalDays - 1;
    const missed = missedDays.has(index);
    star.className = today ? 'today' : missed ? 'empty' : '';
    star.classList.toggle('just-lit', today && complete);
    star.textContent = today && !complete ? '◔' : missed ? '·' : '★';
    return star;
  });
  starGrid.replaceChildren(...stars);
}
renderStars();
const log = document.querySelector('#log');
const count = document.querySelector('#count');
const partialCount = count.textContent;
const addLabel = log.textContent;
log.addEventListener('click', () => {
  complete = !complete;
  count.textContent = complete ? log.dataset.complete : partialCount;
  log.textContent = complete ? log.dataset.undo : addLabel;
  renderStars();
});
const views = document.querySelectorAll('[data-view]');
for (const button of views) button.addEventListener('click', () => {
  const key = button.dataset.view;
  for (const choice of views) choice.setAttribute('aria-pressed', String(choice === button));
  const image = document.querySelector('#view');
  image.src = button.dataset.src || new URL(key + '.webp', image.src).href;
  image.alt = button.dataset.alt;
  document.querySelector('#caption').textContent = button.querySelector('strong').textContent;
});
const dialog = document.querySelector('dialog');
const movie = dialog.querySelector('video');
document.querySelector('#film').addEventListener('click', () => {
  dialog.showModal();
  movie.play().catch(() => {});
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => movie.pause());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
