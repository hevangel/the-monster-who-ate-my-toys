(() => {
  const pages = Array.from(document.querySelectorAll('.spread'));
  const controls = document.querySelector('.reader-controls');
  const previous = document.querySelector('#prev');
  const next = document.querySelector('#next');
  const status = document.querySelector('#page-status');
  const progress = document.querySelector('#page-progress');
  if (!pages.length || !controls || !previous || !next) return;
  let index = 0;
  function render(i) {
    index = Math.max(0, Math.min(pages.length - 1, i));
    pages.forEach((page, n) => { page.hidden = n !== index; });
    previous.disabled = index === 0;
    next.disabled = index === pages.length - 1;
    status.textContent = 'Spread ' + (index + 1) + ' of ' + pages.length;
    progress.max = pages.length;
    progress.value = index + 1;
  }
  previous.addEventListener('click', () => render(index - 1));
  next.addEventListener('click', () => render(index + 1));
  controls.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); render(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); render(index + 1); }
  });
  controls.hidden = false;
  render(0);
})();
