const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

document.querySelectorAll('.site-footer').forEach((footer) => {
  if (!footer.querySelector('[data-resource-library-link]')) {
    const link = document.createElement('a');
    link.href = '/recursos.html';
    link.textContent = 'Biblioteca visual';
    link.dataset.resourceLibraryLink = 'true';
    link.className = 'footer-resource-link';
    footer.append(link);
  }
});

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

const experienceSection = document.querySelector('#work');
const experienceTrack = document.querySelector('#work .case-grid--experience');
const experienceShell = document.querySelector('#work .slider-shell');
if (experienceSection && experienceTrack && experienceShell) {
  experienceSection.classList.add('experience-scroll');
  const progress = document.createElement('div');
  progress.className = 'experience-progress';
  progress.setAttribute('aria-label', 'Progreso de experiencias');
  progress.innerHTML = '<span class="experience-progress-label">Experiencia 1 de 5</span><span class="experience-progress-track"><span class="experience-progress-bar"></span></span>';
  experienceShell.append(progress);
  const label = progress.querySelector('.experience-progress-label');
  const bar = progress.querySelector('.experience-progress-bar');
  const updateExperienceProgress = () => {
    const max = Math.max(0, experienceTrack.scrollWidth - experienceTrack.clientWidth);
    let ratio = max ? experienceTrack.scrollLeft / max : 0;
    if (matchMedia('(min-width: 1024px)').matches) {
      const rect = experienceSection.getBoundingClientRect();
      ratio = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / Math.max(1, experienceSection.offsetHeight - window.innerHeight)));
      experienceTrack.scrollLeft = ratio * max;
    }
    const current = Math.min(5, Math.max(1, Math.round(ratio * 4) + 1));
    label.textContent = `Experiencia ${current} de 5`;
    bar.style.width = `${ratio * 100}%`;
  };
  experienceTrack.addEventListener('scroll', updateExperienceProgress, { passive: true });
  window.addEventListener('scroll', updateExperienceProgress, { passive: true });
  window.addEventListener('resize', updateExperienceProgress);
  updateExperienceProgress();
}

/* Experiencia como relato de carrera: resumen horizontal + detalles verticales. */
const experienceStory = document.querySelector('#work');
const experienceCards = [...document.querySelectorAll('#work .case-grid--experience .case')];
const experienceMeta = [
  { url: 'https://www.ticmas.com/', label: 'Abrir sitio de Ticmas' },
  { url: 'https://somosedison.com/', label: 'Abrir sitio de Edison' },
  { url: 'https://www.digitalhouse.com/', label: 'Abrir sitio de Digital House' },
  { url: 'https://www.despegar.com.ar/', label: 'Abrir sitio de Despegar' },
  { url: 'https://institucional.telecom.com.ar/', label: 'Abrir sitio de Telecom' }
];
const firstPersonExperience = [
  ['Lideré la evolución de producto con foco en IA para fortalecer la formación de talento en empresas e industrias.', 'Identifiqué oportunidades para aplicar IA a partir de las necesidades de alumnos, docentes y supervisores.', 'Evolucioné herramientas para docentes y supervisores, facilitando el seguimiento de alumnos.', 'Diseñé experiencias que integran clases en vivo, prácticas, instancias presenciales, evaluaciones y contenidos.'],
  ['Lideré la estrategia y ejecución de producto desde cero para una plataforma autogestiva de cursos en vivo.', 'Construí un ecosistema con marketplace, checkout, portal del alumno y panel administrativo.', 'Contribuí al lanzamiento de más de 200 cursos y a la formación de 6.000 estudiantes en habilidades digitales.', 'Automaticé procesos operativos con n8n, Airtable, Bubble y agentes de IA.'],
  ['Acompañé la evolución de Playground, el LMS del programa Certified Tech Developer junto a Mercado Libre, con foco en research y experiencia de aprendizaje.', 'Investigué necesidades y fricciones de estudiantes para orientar decisiones de producto.', 'Articulé contenidos teóricos, videos, lecturas y prácticas guiadas en la experiencia.', 'Priorizé mejoras de usabilidad, engagement y autoaprendizaje.'],
  ['Acompañé al PM en la evolución de procesos de posventa y flujos de autogestión para viajeros.', 'Analicé cambios voluntarios, cancelaciones, apertura de tickets y reprogramaciones.', 'Contribuí a simplificar la autogestión y mejorar la experiencia de viaje.', 'Participé en integraciones con proveedores mediante APIs REST.'],
  ['Trabajé en Network Inventory para mejorar la operación de la red de telecomunicaciones.', 'Analicé necesidades del negocio y de la operación de Network Inventory.', 'Definí soluciones para optimizar y automatizar procesos de operación de la red.', 'Articulé análisis funcional con desarrollo Java para implementar soluciones operativas.']
];
if (experienceStory && experienceCards.length) {
  experienceStory.classList.add('experience-story');
  const intro = document.createElement('p');
  intro.className = 'experience-story-intro';
  intro.textContent = 'De entender la operación en grandes organizaciones a construir productos que la hacen más simple.';
  experienceStory.querySelector('h2')?.after(intro);
  experienceCards.forEach((card, index) => {
    const meta = experienceMeta[index];
    if (!meta) return;
    card.style.setProperty('--experience-index', index);
    const link = document.createElement('a');
    link.className = 'experience-link';
    link.href = meta.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', meta.label);
    link.textContent = '↗';
    card.prepend(link);
    const period = card.querySelector('.experience-period');
    if (period) period.insertAdjacentHTML('afterbegin', '<span class="experience-duration-label">Duración · </span>');
    const paragraphs = [...card.querySelectorAll('p')].filter(p => !p.classList.contains('case-type') && !p.classList.contains('experience-role') && !p.classList.contains('experience-period'));
    const bullets = [...card.querySelectorAll('ul:not(.tags) li')];
    const copy = firstPersonExperience[index] || [];
    if (paragraphs[0] && copy[0]) paragraphs[0].textContent = copy[0];
    bullets.forEach((bullet, bulletIndex) => { if (copy[bulletIndex + 1]) bullet.textContent = copy[bulletIndex + 1]; });
  });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-active', entry.isIntersecting)), { threshold: .45 });
    experienceCards.forEach(card => reveal.observe(card));
  }
  const updateParallax = () => experienceCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const offset = Math.max(-18, Math.min(18, (window.innerHeight * .52 - rect.top) * .035));
    card.style.setProperty('--experience-parallax', `${offset}px`);
  });
  window.addEventListener('scroll', updateParallax, { passive: true });
  updateParallax();
}

const track = name => { if (typeof window.clarity === 'function') window.clarity('event', name); };
document.querySelectorAll('a[href$="#contact"]').forEach(link => link.addEventListener('click', () => track('contact_click')));
document.querySelectorAll('[data-contact-flow]').forEach(container => {
  const form = container.querySelector('.contact-form');
  const success = container.querySelector('[data-contact-success]');
  const status = container.querySelector('[data-form-status]');
  const submit = form.querySelector('[type="submit"]');
  const details = container.querySelector('[data-details-form]');
  let started = false, saved = null, inFlight = false;
  let requestId = sessionStorage.getItem('contact-request-id') || crypto.randomUUID();
  sessionStorage.setItem('contact-request-id', requestId);
  form.addEventListener('input', () => { if (!started) { started = true; track('contact_started'); } });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (inFlight) return;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form));
    if (!values.name.trim() || !values.message.trim()) { status.textContent = 'Completá los campos obligatorios.'; return; }
    inFlight = true; submit.disabled = true; status.textContent = 'Enviando consulta…';
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, requestId }) });
      if (!response.ok) throw new Error('save failed');
      const result = await response.json();
      if (!result.ok || !result.recordId || !result.proof) throw new Error('invalid response');
      saved = result;
      sessionStorage.removeItem('contact-request-id');
      track('lead_saved');
      form.hidden = true; success.hidden = false; success.focus();
    } catch { status.textContent = 'No pudimos enviar tu consulta. Tus datos siguen acá; probá de nuevo.'; }
    finally { inFlight = false; submit.disabled = false; }
  });
  container.querySelector('[data-add-details]').addEventListener('click', () => { container.querySelector('[data-details-choice]').hidden = true; details.hidden = false; details.elements.scope.focus(); });
  container.querySelectorAll('[data-skip-details]').forEach(button => button.addEventListener('click', () => { details.hidden = true; container.querySelector('[data-details-choice]').hidden = true; }));
  details.addEventListener('submit', async event => {
    event.preventDefault(); if (!saved) return;
    const button = details.querySelector('[type="submit"]'); if (button.disabled) return;
    button.disabled = true;
    const note = details.querySelector('[data-details-status]'); note.textContent = 'Guardando detalles…';
    try {
      const response = await fetch('/api/contact', { method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ ...Object.fromEntries(new FormData(details)), recordId:saved.recordId, proof:saved.proof }) });
      if (!response.ok) throw new Error('save failed');
      note.textContent = 'Detalles guardados.'; button.hidden = true;
    } catch { note.textContent = 'No pudimos guardar los detalles. Tu consulta ya está guardada; podés intentar de nuevo u omitir este paso.'; }
    finally { button.disabled = false; }
  });
});
