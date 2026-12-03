(() => {
  const dialog = document.querySelector('#contact-dialog');
  const opener = document.querySelector('[data-open-contact]');
  const close = dialog.querySelector('[data-close-contact]');
  opener.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.showModal();
    close.focus();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector('[data-contact-success] a').addEventListener('click', (event) => {
    event.preventDefault();
    dialog.close();
  });
  dialog.addEventListener('close', () => opener.focus());
})();
