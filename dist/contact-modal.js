(() => {
  const dialog = document.querySelector('#contact-dialog');
  const opener = document.querySelector('[data-open-contact]');
  if (!dialog || !opener) return;
  const close = dialog.querySelector('[data-close-contact]');
  const open = (event) => {
    event.preventDefault();
    dialog.showModal();
    close.focus();
  };
  opener.addEventListener('click', open);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector('[data-contact-success] a').addEventListener('click', (event) => {
    event.preventDefault();
    dialog.close();
  });
  dialog.addEventListener('close', () => {
    opener.focus();
    const form = dialog.querySelector('.contact-form');
    if (form && !form.hidden) form.reset();
  });
})();
