(() => {
  const template = `<div class="contact-flow" data-contact-flow data-clarity-mask="true">
    <form class="contact-form" novalidate>
      <label>Nombre y apellido<input name="name" autocomplete="name" placeholder="Ej.: Alex Sánchez" required></label>
      <label>Email<input name="email" type="email" autocomplete="email" placeholder="Ej.: alex@tuempresa.com" required></label>
      <label>WhatsApp (opcional)<input name="whatsapp" type="tel" autocomplete="tel" placeholder="+54 11 1234 5678"></label>
      <label>Mensaje<textarea name="message" rows="5" required placeholder="Ej.: quiero ordenar pedidos, automatizar reportes o validar una idea."></textarea></label>
      <p class="form-status" data-form-status role="status" aria-live="polite"></p>
      <button class="button primary contact-submit" type="submit">Enviar consulta</button>
    </form>
    <div class="contact-success" data-contact-success hidden tabindex="-1">
      <h3>Recibí tu consulta</h3><p>Te escribo por email para coordinar una charla inicial sin costo.</p>
      <div data-details-choice><button type="button" class="button primary" data-add-details>Agregar detalles (opcional)</button> <a class="button secondary" href="#top" data-skip-details>Omitir</a></div>
      <form class="contact-form" data-details-form hidden>
        <label>Alcance<textarea name="scope" rows="3"></textarea></label>
        <label>Presupuesto aproximado<input name="budget"></label>
        <label>Plazo<input name="timeline"></label>
        <p role="status" aria-live="polite" data-details-status></p>
        <button class="button primary" type="submit">Guardar detalles</button>
        <button class="button secondary" type="button" data-skip-details>Omitir</button>
      </form>
    </div></div>`;
  document.querySelectorAll('[data-contact-component]').forEach(host => {
    host.innerHTML = template;
    if (host.closest('#contact')) host.querySelector('.contact-submit').textContent = 'Evaluar mi proyecto';
  });
})();
