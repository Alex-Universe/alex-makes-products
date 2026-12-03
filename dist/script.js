const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

menu?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});

navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.country-select').forEach((container) => {
  const select = container.querySelector('select');
  const flags = container.querySelectorAll('[data-country-flag]');
  const updateCountryFlag = () => {
    flags.forEach((flag) => {
      flag.hidden = flag.dataset.countryFlag !== select.value;
    });
  };
  select.addEventListener('change', updateCountryFlag);
  updateCountryFlag();
});

const mountHorizontalSlider = (track, label) => {
  if (!track) return;
  const shell = document.createElement('div');
  shell.className = 'slider-shell';
  track.before(shell);
  shell.append(track);
  track.classList.add('slider-track');
  track.tabIndex = 0;
  const makeButton = (direction, text) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `slider-arrow slider-arrow--${direction}`;
    button.setAttribute('aria-label', `${text} ${label}`);
    button.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">${direction === 'previous' ? 'chevron_left' : 'chevron_right'}</span>`;
    shell.append(button);
    return button;
  };
  const previous = makeButton('previous', 'Ver anteriores:');
  const next = makeButton('next', 'Ver siguientes:');
  const updateControls = () => {
    const hasOverflow = track.scrollWidth > track.clientWidth + 1;
    previous.hidden = next.hidden = !hasOverflow;
  };
  const move = (direction) => {
    const max = track.scrollWidth - track.clientWidth;
    const step = track.firstElementChild?.getBoundingClientRect().width || track.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const target = direction > 0 && track.scrollLeft >= max - 2 ? 0
      : direction < 0 && track.scrollLeft <= 2 ? max
      : Math.max(0, Math.min(max, track.scrollLeft + direction * (step + gap)));
    track.scrollTo({ left: target, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('keydown', (event) => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  new ResizeObserver(updateControls).observe(track);
  updateControls();
};

mountHorizontalSlider(document.querySelector('.case-grid--experience'), 'experiencias');
mountHorizontalSlider(document.querySelector('.service-grid:not(.commercial-services)'), 'servicios');
mountHorizontalSlider(document.querySelector('.approach-carousel ol'), 'pasos de la metodología');
function validateContactForm(form) {
  const values = Object.fromEntries(new FormData(form));
  const fields = ['name', 'email', 'message'];
  const firstEmpty = fields.find((name) => !values[name]?.trim());
  if (firstEmpty) return { valid: false, field: firstEmpty, message: 'Completá los campos obligatorios.' };
  if (!form.elements.email.validity.valid) return { valid: false, field: 'email', message: 'Revisá el formato del email.' };
  const whatsapp = values.whatsapp?.trim() ? `${values.countryCode} ${values.whatsapp.trim()}` : '';
  delete values.countryCode;
  return { valid: true, values: { ...values, name: values.name.trim(), email: values.email.trim(), message: values.message.trim(), whatsapp } };
}

function setContactState(container, state, message = '') {
  const form = container.querySelector('form');
  const success = container.querySelector('[data-contact-success]');
  const status = container.querySelector('[data-form-status]');
  container.dataset.contactState = state;
  if (status) status.textContent = message;
  if (form) form.hidden = state === 'success';
  if (success) success.hidden = state !== 'success';
}

async function submitLead(values, endpoint = '/api/contact') {
  const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
  if (!response.ok) throw new Error('Contact request failed');
  return response.json();
}

function mountContactFlow(container, { endpoint = '/api/contact' } = {}) {
  const form = container.querySelector('form');
  const submit = form?.querySelector('[type="submit"]');
  if (!form || !submit) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setContactState(container, 'error', result.message);
      form.elements[result.field].focus();
      return;
    }
    submit.disabled = true;
    setContactState(container, 'loading', 'Enviando consulta…');
    try {
      await submitLead(result.values, endpoint);
      form.reset();
      setContactState(container, 'success');
      container.querySelector('[data-contact-success]')?.focus();
    } catch {
      setContactState(container, 'error', navigator.onLine ? 'No pudimos enviar tu consulta. Tus datos siguen acá; probá de nuevo.' : 'No pudimos enviar tu consulta. Tus datos siguen acá; probá de nuevo.');
    } finally { submit.disabled = false; }
  });
}

document.querySelectorAll('[data-contact-flow]').forEach((container) => mountContactFlow(container));
