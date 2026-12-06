(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'image-viewer';
  dialog.setAttribute('aria-label', 'Imagen ampliada');
  dialog.innerHTML = '<button type="button" class="image-viewer-close" aria-label="Cerrar imagen">×</button><img alt="">';
  document.body.append(dialog);
  const expanded = dialog.querySelector('img');
  const close = dialog.querySelector('button');
  let opener;

  document.querySelectorAll('.case-figure img').forEach((image) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'image-expand';
    button.setAttribute('aria-label', `Ampliar imagen: ${image.alt}`);
    image.before(button);
    button.append(image);
    button.addEventListener('click', () => {
      opener = button;
      expanded.src = image.currentSrc || image.src;
      expanded.alt = image.alt;
      dialog.showModal();
      close.focus();
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus());
})();
