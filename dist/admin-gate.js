(function () {
  const PASSWORD = '624538';
  const KEY = 'alex-admin-unlocked';
  const header = document.querySelector('.site-header');
  if (header) {
    header.innerHTML = '<a class="brand" href="/"><span>Alex</span> Makes Products</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav"><span class="material-symbols-outlined" aria-hidden="true">menu</span><span class="sr-only">Abrir menú</span></button><nav id="main-nav" aria-label="Navegación principal"><a class="nav-link" href="/#services" aria-label="Servicios"><span class="material-symbols-outlined" aria-hidden="true">lightbulb</span><span>Servicios</span></a><a class="nav-link" href="/#projects" aria-label="Casos"><span class="material-symbols-outlined" aria-hidden="true">folder</span><span>Casos</span></a><a class="nav-link" href="/sobre-mi" aria-label="Sobre mí"><span class="material-symbols-outlined" aria-hidden="true">person</span><span>Sobre mí</span></a><a class="nav-link header-cta" href="/#contact" aria-label="Contame tu proyecto"><span class="material-symbols-outlined" aria-hidden="true">mail</span><span>Contame tu proyecto</span></a><a class="nav-link" href="/admin.html" aria-label="Biblioteca visual" aria-current="page"><span class="material-symbols-outlined" aria-hidden="true">auto_awesome</span><span>Biblioteca</span></a></nav>';
    const cta = header.querySelector('.header-cta');
    cta?.setAttribute('aria-label', 'Hablemos');
    const ctaLabel = cta?.querySelector('span:last-child');
    if (ctaLabel) ctaLabel.textContent = 'Hablemos';
    const menu = header.querySelector('.menu-toggle');
    const navigation = header.querySelector('#main-nav');
    menu?.addEventListener('click', () => { const isOpen = navigation.classList.toggle('open'); menu.setAttribute('aria-expanded', String(isOpen)); });
    navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { navigation.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false'); }));
  }
  document.querySelectorAll('.site-header nav a[href*="recursos"]').forEach(link => link.remove());
  const unlock = sessionStorage.getItem(KEY) === 'true';
  document.body.classList.toggle('admin-locked', !unlock);
  if (unlock) return;

  const gate = document.createElement('main');
  gate.className = 'admin-gate';
  gate.innerHTML = '<section class="admin-gate-card" aria-labelledby="admin-gate-title"><h1 id="admin-gate-title" class="sr-only">Acceso</h1><form autocomplete="off"><div class="admin-passcode" role="group" aria-label="Código de acceso"><label class="sr-only" for="admin-code-1">Primer dígito</label><input id="admin-code-1" name="code-1" type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" autocomplete="one-time-code" required><label class="sr-only" for="admin-code-2">Segundo dígito</label><input id="admin-code-2" name="code-2" type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" required><label class="sr-only" for="admin-code-3">Tercer dígito</label><input id="admin-code-3" name="code-3" type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" required><label class="sr-only" for="admin-code-4">Cuarto dígito</label><input id="admin-code-4" name="code-4" type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" required><label class="sr-only" for="admin-code-5">Quinto dígito</label><input id="admin-code-5" name="code-5" type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" required><label class="sr-only" for="admin-code-6">Sexto dígito</label><input id="admin-code-6" name="code-6" type="text" inputmode="numeric" pattern="[0-9]" maxlength="1" required></div><button class="sr-only" type="submit">Acceder</button><p class="admin-gate-error" role="alert" hidden>Código incorrecto.</p></form></section>';
  document.body.append(gate);
  const inputs = [...gate.querySelectorAll('.admin-passcode input')];
  const form = gate.querySelector('form');
  const error = gate.querySelector('.admin-gate-error');
  const verify = () => {
    const code = inputs.map(input => input.value).join('');
    if (code === PASSWORD) {
      sessionStorage.setItem(KEY, 'true');
      gate.remove();
      document.body.classList.remove('admin-locked');
      return;
    }
    error.hidden = false;
    inputs.forEach(input => { input.value = ''; });
    inputs[0]?.focus();
  };
  inputs[0]?.focus();
  inputs.forEach((input, index) => {
    input.addEventListener('input', () => {
      input.value = input.value.replace(/[^0-9]/g, '').slice(-1);
      error.hidden = true;
      if (input.value && inputs[index + 1]) inputs[index + 1].focus();
      if (inputs.every(field => field.value)) verify();
    });
    input.addEventListener('keydown', event => {
      if (event.key === 'Backspace' && !input.value && inputs[index - 1]) inputs[index - 1].focus();
    });
    input.addEventListener('paste', event => {
      const code = (event.clipboardData?.getData('text') || '').replace(/[^0-9]/g, '').slice(0, inputs.length);
      if (!code) return;
      event.preventDefault();
      code.split('').forEach((digit, offset) => { if (inputs[index + offset]) inputs[index + offset].value = digit; });
      const next = inputs[Math.min(index + code.length, inputs.length - 1)];
      next?.focus();
      if (inputs.every(field => field.value)) verify();
    });
  });
  form?.addEventListener('submit', event => {
    event.preventDefault();
    verify();
  });
}());
