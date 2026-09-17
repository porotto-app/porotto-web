// Enhance an already readable document. With scripts disabled every practice is visible.
(() => {
  const buttons = [...document.querySelectorAll('[data-mode]')];
  function select(button) {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
    for (const p of document.querySelectorAll('.task-panel')) p.hidden = p.id !== 'panel-' + button.dataset.mode;
    for (const p of document.querySelectorAll('[data-description]')) p.hidden = p.dataset.description !== button.dataset.mode;
  }
  if (buttons.length) {
    for (const button of buttons) button.addEventListener('click', () => select(button));
    select(buttons.find(b => b.dataset.mode === 'reading') || buttons[0]);
    document.querySelector('.selectors').hidden = false;
  }
  const dialog = document.getElementById('viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  let opener;
  for (const button of document.querySelectorAll('[data-zoom]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      opener = button;
      const source = button.closest('figure').querySelector('img');
      const image = dialog.querySelector('img');
      image.src = source.src; image.alt = source.alt;
      document.getElementById('viewer-title').textContent = source.alt;
      dialog.showModal();
    });
  }
  document.getElementById('close-viewer').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus());
})();
