(function () {
  const PASSWORD = '624538';
  const KEY = 'alex-admin-unlocked';
  document.querySelectorAll('.site-header nav a[href*="recursos"]').forEach(link => link.remove());
  const unlock = sessionStorage.getItem(KEY) === 'true';
  document.body.classList.toggle('admin-locked', !unlock);
  if (unlock) return;

  const gate = document.createElement('main');
  gate.className = 'admin-gate';
  gate.innerHTML = '<section class="admin-gate-card" aria-labelledby="admin-gate-title"><p class="eyebrow">ÁREA PRIVADA</p><h1 id="admin-gate-title">Biblioteca de recursos</h1><p>Ingresá la contraseña para ver ilustraciones, GIFs, fondos y vectores.</p><form><label for="admin-password">Contraseña</label><input id="admin-password" name="password" type="password" inputmode="numeric" autocomplete="current-password" required><button class="button primary" type="submit">Ingresar</button><p class="admin-gate-error" role="alert" hidden>La contraseña no coincide.</p></form></section>';
  document.body.append(gate);
  gate.querySelector('input')?.focus();
  gate.querySelector('form')?.addEventListener('submit', event => {
    event.preventDefault();
    const input = gate.querySelector('input');
    const error = gate.querySelector('.admin-gate-error');
    if (input.value === PASSWORD) {
      sessionStorage.setItem(KEY, 'true');
      gate.remove();
      document.body.classList.remove('admin-locked');
      return;
    }
    error.hidden = false;
    input.select();
  });
}());
