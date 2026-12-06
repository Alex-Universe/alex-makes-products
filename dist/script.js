const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

// Keep route and section state synchronized without changing the existing nav markup.
(() => {
  const links = [...document.querySelectorAll('#main-nav a.nav-link')];
  if (!links.length) return;
  const normalizedPath = () => {
    const path = window.location.pathname.replace(/\/index\.html$/, '/') || '/';
    return path.endsWith('/') ? path : `${path}/`;
  };
  const setActive = (active) => links.forEach(link => {
    const selected = link === active;
    if (selected) link.setAttribute('aria-current', link.hash ? 'location' : 'page');
    else link.removeAttribute('aria-current');
    link.classList.toggle('is-active', selected);
  });
  const syncRoute = () => {
    const path = normalizedPath();
    const hash = window.location.hash;
    const sectionLink = hash && links.find(link => link.hash === hash);
    const routeLink = links.find(link => {
      const url = new URL(link.href, window.location.href);
      const target = url.pathname.replace(/\/index\.html$/, '/') || '/';
      return !url.hash && target === path;
    });
    setActive(sectionLink || routeLink || null);
  };
  links.forEach(link => link.addEventListener('click', () => {
    const hash = link.hash;
    if (hash && normalizedPath() === new URL(link.href, window.location.href).pathname.replace(/\/index\.html$/, '/') ) setActive(link);
  }));
  window.addEventListener('hashchange', syncRoute);
  window.addEventListener('popstate', syncRoute);
  const sections = links.map(link => link.hash && document.querySelector(link.hash)).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible && !window.location.hash) setActive(links.find(link => link.hash === `#${visible.target.id}`) || null);
    }, { threshold: [.25, .55], rootMargin: '-18% 0px -58% 0px' });
    sections.forEach(section => observer.observe(section));
  }
  syncRoute();
})();

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let cosmicFrame = 0;
  const updateCosmicShift = () => {
    document.body.style.setProperty('--cosmic-shift', `${-Math.min(48, window.scrollY * 0.03)}px`);
    cosmicFrame = 0;
  };
  window.addEventListener('scroll', () => {
    if (!cosmicFrame) cosmicFrame = window.requestAnimationFrame(updateCosmicShift);
  }, { passive: true });
  updateCosmicShift();
}

function createProfileIdentity() {
  const profile = document.createElement('div');
  profile.className = 'bio-profile';
  profile.innerHTML = '<img src="alex-profile.jpg" alt="Alex Sánchez" width="96" height="96" loading="lazy"><strong>Alex Sánchez</strong><p><span>Product Lead | AI Product Builder</span><span>Product Strategy &amp; Automation</span></p><div class="profile-socials" aria-label="Redes de Alex"><a href="mailto:alexsan227@gmail.com" aria-label="Email" title="Email"><span class="material-symbols-outlined" aria-hidden="true">mail</span></a><a href="https://www.linkedin.com/in/alexnocode" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><span class="material-symbols-outlined" aria-hidden="true">badge</span></a><a href="https://github.com/Alex-Universe/alex-makes-products" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub"><span class="material-symbols-outlined" aria-hidden="true">code</span></a><a href="https://wa.me/541172044570" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><span class="material-symbols-outlined" aria-hidden="true">chat</span></a></div>';
  return profile;
}

if (location.pathname === '/' || location.pathname === '/index.html') {
  const heroEyebrow = document.querySelector('#top .eyebrow');
  const heroTitle = document.querySelector('#top h1');
  const servicesTitle = document.querySelector('#services h2');
  if (heroEyebrow) heroEyebrow.textContent = 'TU SOCIO DE PRODUCTO Y TECNOLOGÍA';
  if (servicesTitle) servicesTitle.textContent = 'Construir. Mejorar. Resolver.';

  const hero = document.querySelector('#top');
  if (hero && heroTitle) {
    const lines = [...heroTitle.querySelectorAll('.hero-line')];
    const fitHeroTitle = () => {
      const mobile = window.matchMedia('(max-width:760px)').matches;
      const copy = hero.querySelector('.hero-copy');
      const available = mobile
        ? (hero.clientWidth - parseFloat(getComputedStyle(hero).paddingLeft) - parseFloat(getComputedStyle(hero).paddingRight)) * .9
        : Math.min(500, copy.clientWidth);
      heroTitle.style.setProperty('--hero-heading-width', `${Math.floor(available)}px`);
      let low = 18, high = 72;
      const textWidth = (line) => {
        const range = document.createRange();
        range.selectNodeContents(line);
        return range.getBoundingClientRect().width;
      };
      for (let i = 0; i < 8; i++) {
        const size = (low + high) / 2;
        heroTitle.style.setProperty('--hero-heading-size', `${size}px`);
        if (lines.every(line => textWidth(line) <= available - 8)) low = size;
        else high = size;
      }
      heroTitle.style.setProperty('--hero-heading-size', `${low.toFixed(1)}px`);
    };
    new ResizeObserver(fitHeroTitle).observe(hero);
    document.fonts.ready.then(fitHeroTitle);
    fitHeroTitle();
  }
  if (hero) {
    const parallax = document.createElement('div');
    parallax.className = 'hero-parallax';
    parallax.setAttribute('aria-hidden', 'true');
    [0.12, 0.22, 0.34].forEach((depth, index) => {
      const layer = document.createElement('span');
      layer.className = `hero-parallax-layer hero-parallax-layer--${index + 1}`;
      layer.dataset.depth = String(depth);
      parallax.append(layer);
    });
    hero.prepend(parallax);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!reduceMotion.matches) {
      let ticking = false;
      const updateParallax = () => {
        const rect = hero.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
        parallax.querySelectorAll('[data-depth]').forEach(layer => {
          layer.style.transform = `translate3d(0, ${progress * Number(layer.dataset.depth) * 110}px, 0)`;
        });
        ticking = false;
      };
      window.addEventListener('scroll', () => {
        if (!ticking) { window.requestAnimationFrame(updateParallax); ticking = true; }
      }, { passive: true });
      updateParallax();
    }
  }

  const scene = (id, alt) => {
    const image = document.createElement('img');
    image.className = 'support-illustration cosmic-support-illustration';
    image.src = `brand/robots/webp/${id}.webp`;
    image.alt = alt;
    image.width = 237;
    image.height = 188;
    image.loading = 'lazy';
    return image;
  };
  const replaceScenes = (selector, scenes) => {
    document.querySelectorAll(selector).forEach((container, index) => {
      container.querySelectorAll('.support-illustration').forEach(image => image.remove());
      const selected = scenes[index];
      if (selected) {
        const image = scene(selected[0], selected[1]);
        container.style.setProperty('--cosmic-bg', `url("brand/robots/webp/${selected[0]}.webp")`);
        container.prepend(image);
      }
    });
  };
  const replaceFlowScenes = (selector, flows) => {
    document.querySelectorAll(selector).forEach((container, index) => {
      container.querySelectorAll('.support-illustration').forEach(image => image.remove());
      const selected = flows[index];
      if (!selected) return;
      const image = document.createElement('img');
      image.className = 'approach-flow-illustration';
      image.src = `brand/flows/${selected[0]}.svg`;
      image.alt = selected[1];
      image.width = 180;
      image.height = 96;
      image.loading = 'lazy';
      container.prepend(image);
    });
  };
  // Servicios: sin robots, cards simples en slider.
  const casesSection = document.querySelector('#projects');
  casesSection?.remove();
  const casesNav = document.querySelector('#main-nav a[aria-label="Casos"]');
  if (casesNav) casesNav.href = '/bolboy.html';
  document.querySelector('.hero-actions a.secondary')?.remove();
  // Iconos conservados en CTAs de servicios.
  document.querySelector('#services .commercial-services a[href="/bolboy.html"]')?.closest('p')?.remove();
  const caseBanner = document.createElement('a');
  caseBanner.className = 'case-banner';
  caseBanner.href = '/bolboy.html';
  caseBanner.innerHTML = '<span><small>CASO REAL · SPORTS TECH</small><strong>Bolboy: una plataforma para ordenar clases, pagos y seguimiento.</strong></span><span class="case-banner-link">Ver caso <span aria-hidden="true">↗</span></span>';
  document.querySelector('#services')?.after(caseBanner);
  const contactPitch = document.querySelector('#contact .contact-pitch');
  if (contactPitch) {
    contactPitch.querySelectorAll('.support-illustration').forEach(image => image.remove());
    // contact visual removed by request
    const contactHeading = contactPitch.querySelector('h2');
    const contactDescription = contactPitch.querySelector('h2 + img + p');
    if (contactHeading) contactHeading.textContent = 'Contame qué querés resolver, simplificar o construir.';
    contactDescription?.remove();
  }
  const approachSteps = document.querySelector('#approach .approach-carousel > ol');
  const approachCopy = document.querySelector('#approach .approach-copy');
  if (approachCopy) {
    approachCopy.innerHTML = '<p class="eyebrow">METODOLOGÍA DE PRODUCTO + IA</p><h2>Construí con evidencia, paso a paso.</h2><p class="approach-intro">La metodología conecta estrategia, diseño y tecnología en un proceso continuo: se parte de un problema real, se formula una hipótesis y se la pone a prueba. La IA acelera la exploración y la ejecución, pero las decisiones se sostienen en las señales de uso, negocio y operación.</p><a class="button secondary approach-cta" href="#contact">Hablemos de tu proyecto <span aria-hidden="true">↗</span></a>';
  }
  if (approachSteps && approachSteps.children.length === 3) {
    approachSteps.insertAdjacentHTML('beforeend', '<li><span class="approach-icon material-symbols-outlined" aria-hidden="true">bar_chart</span><b>Medir</b><span>Combinar señales de uso, feedback y operación para separar interés de impacto.</span></li><li><span class="approach-icon material-symbols-outlined" aria-hidden="true">sync</span><b>Iterar</b><span>Mejorar la solución, automatizar lo repetible y decidir el siguiente aprendizaje.</span></li>');
  }
  document.querySelectorAll('#approach .approach-carousel > ol > li .support-illustration').forEach(image => image.remove());
  replaceFlowScenes('#approach .approach-carousel > ol > li', [
    ['02_descubrimiento', 'Flujo vectorial de descubrimiento'],
    ['04_organizacion', 'Flujo vectorial de hipótesis'],
    ['12_validacion', 'Flujo vectorial de validación'],
    ['09_datos', 'Flujo vectorial de medición'],
    ['16_mejora', 'Flujo vectorial de iteración']
  ]);
  const approachIcons = ['groups', 'lightbulb', 'science', 'bar_chart', 'sync'];
  document.querySelectorAll('#approach .approach-icon').forEach((icon, index) => { icon.textContent = approachIcons[index] || 'auto_awesome'; });
  const approachContent = [
    ['Descubrir', 'Entender a las personas, el problema, el contexto operativo y las restricciones reales.'],
    ['Hipótesis', 'Definir qué cambio puede generar valor, para quién y cómo sabremos si funcionó.'],
    ['Validar', 'Probar con prototipos, flujos o automatizaciones pequeñas antes de escalar la inversión.'],
    ['Medir', 'Combinar señales de uso, feedback y operación para separar interés de impacto.'],
    ['Iterar', 'Mejorar la solución, automatizar lo repetible y decidir el siguiente aprendizaje.']
  ];
  document.querySelectorAll('#approach .approach-carousel > ol > li').forEach((step, index) => {
    const content = approachContent[index];
    if (!content) return;
    const title = step.querySelector('b');
    const description = step.querySelector('span:last-child');
    if (title) title.textContent = content[0];
    if (description) description.textContent = content[1];
  });
  const profileTeaser = document.querySelector('.profile-teaser');
  if (profileTeaser) {
    profileTeaser.id = 'about';
    profileTeaser.innerHTML = '<span id="work" class="sr-only"></span><div class="profile-teaser-copy"><p class="eyebrow">SOBRE MÍ</p><h2>De procesos complejos a productos digitales</h2><p>Más de 12 años conectando negocio y tecnología en educación, viajes y telecomunicaciones.</p><a class="button secondary profile-teaser-link" href="/sobre-mi">Sobre mí <span aria-hidden="true">↗</span></a></div>';
    profileTeaser.append(createProfileIdentity());
  }
}

if (location.pathname.endsWith('/bolboy.html')) {
  document.querySelectorAll('.case-study img').forEach(image => image.remove());
  document.querySelectorAll('.case-study .case-figure').forEach(figure => figure.remove());
  document.querySelectorAll('.case-study .platform-gallery, .case-study .case-comparison').forEach(group => {
    if (!group.children.length) group.remove();
  });
  const backLink = document.querySelector('.case-nav a[href*="#projects"]');
  if (backLink) backLink.href = 'index.html#services';
  const caseHero = document.querySelector('.case-study > .case-hero');
  const caseSteps = [...document.querySelectorAll('.case-study > .case-section')];
  if (caseHero && caseSteps.length) {
    const board = document.createElement('div');
    board.className = 'case-step-board';
    const navigation = document.createElement('nav');
    navigation.className = 'experience-summary-list case-step-list';
    navigation.setAttribute('aria-label', 'Pasos del caso Bolboy');
    const panel = document.createElement('div');
    panel.className = 'case-step-panel';
    const progress = document.createElement('div');
    progress.className = 'case-step-progress';
    progress.innerHTML = '<span class="case-step-progress-label"></span><span class="case-step-progress-track" aria-hidden="true"><span class="case-step-progress-bar"></span></span>';
    board.append(navigation, panel, progress);
    caseHero.after(board);
    const buttons = caseSteps.map((step, index) => {
      step.id = `bolboy-paso-${index + 1}`;
      step.classList.add('case-step-content');
      step.hidden = true;
      panel.append(step);
      const eyebrow = step.querySelector('.eyebrow')?.textContent || '';
      const label = eyebrow.split('·').pop().trim().toLocaleLowerCase('es');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'experience-summary-card case-step-nav-item';
      button.setAttribute('aria-controls', step.id);
      button.setAttribute('aria-expanded', 'false');
      button.title = `Ver paso ${index + 1}: ${label}`;
      button.innerHTML = '<span class="experience-summary-company"></span><span class="experience-expand" aria-hidden="true">›</span>';
      button.querySelector('.experience-summary-company').textContent = label.charAt(0).toLocaleUpperCase('es') + label.slice(1);
      navigation.append(button);
      return button;
    });
    const showStep = (index, fromClick = false) => {
      caseSteps.forEach((step, stepIndex) => {
        const selected = stepIndex === index;
        step.hidden = !selected;
        buttons[stepIndex].classList.toggle('is-selected', selected);
        buttons[stepIndex].setAttribute('aria-expanded', String(selected));
        if (selected) buttons[stepIndex].setAttribute('aria-current', 'step');
        else buttons[stepIndex].removeAttribute('aria-current');
      });
      progress.querySelector('.case-step-progress-label').textContent = `Paso ${index + 1} de ${caseSteps.length}`;
      progress.querySelector('.case-step-progress-bar').style.width = `${((index + 1) / caseSteps.length) * 100}%`;
      if (fromClick) {
        history.replaceState(null, '', `#${caseSteps[index].id}`);
        if (window.matchMedia('(max-width: 760px)').matches) panel.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    };
    buttons.forEach((button, index) => button.addEventListener('click', () => showStep(index, true)));
    const requestedStep = caseSteps.findIndex(step => location.hash === `#${step.id}`);
    showStep(requestedStep < 0 ? 0 : requestedStep);
  }
}

if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') {
  const fingerprint = (value) => { let hash = 2166136261; for (let i = 0; i < value.length; i += 1) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619); return hash >>> 0; };
  const devSources = [location.pathname, '/styles.css', '/script.js'];
  let sourceFingerprints = null;
  const readSources = async () => Promise.all(devSources.map(async source => fingerprint(await fetch(`${source}?__dev_reload=${Date.now()}`, { cache: 'no-store' }).then(response => response.text()))));
  readSources().then(value => { sourceFingerprints = value; });
  setInterval(async () => { try { const next = await readSources(); if (sourceFingerprints && next.some((value, index) => value !== sourceFingerprints[index])) location.reload(); sourceFingerprints = next; } catch {} }, 900);
}

const bioStoryToggle = document.querySelector('.bio-story-toggle');
bioStoryToggle?.addEventListener('click', () => {
  const more = document.querySelector('.bio-story-more');
  const expanded = bioStoryToggle.getAttribute('aria-expanded') === 'true';
  more.hidden = expanded;
  bioStoryToggle.setAttribute('aria-expanded', String(!expanded));
  bioStoryToggle.textContent = expanded ? 'Ver más' : 'Ver menos';
});

const bioHeading = document.querySelector('.bio-heading');
const bioColumns = document.querySelector('.bio-columns');
const bioProfile = document.querySelector('.bio-profile');
if (bioHeading && bioColumns && bioProfile) {
  bioHeading.append(createProfileIdentity());
  bioColumns.remove();
}

document.querySelectorAll('.site-footer').forEach((footer) => {
  footer.querySelectorAll('a[href*="recursos.html"]').forEach(link => link.remove());
  if (!footer.querySelector('[data-resource-library-link]')) {
    const link = document.createElement('a');
    link.href = '/admin.html';
    link.textContent = 'Admin';
    link.dataset.resourceLibraryLink = 'true';
    link.className = 'footer-resource-link';
    const footerIdentity = footer.querySelector(':scope > div:first-child');
    (footerIdentity || footer).append(link);
  }
});
document.querySelectorAll('.site-header nav a[href*="recursos"]').forEach(link => link.remove());
document.querySelectorAll('.site-header .header-cta').forEach(link => {
  link.setAttribute('aria-label', 'Hablemos');
  const label = link.querySelector('span:last-child');
  if (label) label.textContent = 'Hablemos';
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
  if (label === 'pasos de la metodología') {
    let looping = false;
    track.addEventListener('scroll', () => {
      if (looping) return;
      const max = track.scrollWidth - track.clientWidth;
      if (max > 0 && track.scrollLeft >= max - 2) {
        looping = true;
        requestAnimationFrame(() => { track.scrollTo({ left: 0, behavior: 'auto' }); looping = false; });
      }
    }, { passive: true });
  }
  track.addEventListener('keydown', (event) => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  new ResizeObserver(updateControls).observe(track);
  updateControls();
};

mountHorizontalSlider(document.querySelector('.case-grid--experience'), 'experiencias');
if (!window.matchMedia('(min-width: 1600px)').matches) mountHorizontalSlider(document.querySelector('.service-grid.commercial-services'), 'servicios');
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
  { url: 'https://www.ticmas.com/desarrollo-de-talento', label: 'Abrir sitio de Ticmas' },
  { url: 'https://somosedison.com/', label: 'Abrir sitio de Edison' },
  { url: 'https://www.digitalhouse.com/', label: 'Abrir sitio de Digital House' },
  { url: 'https://www.despegar.com.ar/', label: 'Abrir sitio de Despegar' },
  { url: 'https://institucional.telecom.com.ar/', label: 'Abrir sitio de Telecom' }
];
const experienceStages = ['Hoy · liderar con IA', 'Escala · construir desde cero', 'Aprendizaje · diseñar experiencias', 'Operación · simplificar viajes', 'Origen · conectar negocio y tecnología'];
const experienceDurations = ['1 año 4 meses', '2 años 3 meses', '1 año 7 meses', '2 años 11 meses', '4 años 1 mes'];
const experienceIllustrations = ['15-resultados.webp', '04-automatizacion.webp', '05-validacion.webp', '11-planificacion.webp', '20-conversacion.webp'];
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
    const paragraphs = [...card.querySelectorAll('p')].filter(p => !p.classList.contains('case-type') && !p.classList.contains('experience-role') && !p.classList.contains('experience-period'));
    const bullets = [...card.querySelectorAll('ul:not(.tags) li')];
    const copy = firstPersonExperience[index] || [];
    if (paragraphs[0] && copy[0]) paragraphs[0].textContent = copy[0];
    bullets.forEach((bullet, bulletIndex) => { if (copy[bulletIndex + 1]) bullet.textContent = copy[bulletIndex + 1]; });
    const duration = document.createElement('span');
    duration.className = 'experience-summary-duration';
    duration.textContent = experienceDurations[index] || '';
    card.querySelector('.experience-period')?.after(duration);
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

/* Vista resumen + vista detalle para toda la sección de experiencia. */
if (experienceStory && experienceCards.length) {
  const originalList = experienceCards[0].parentElement;
  const board = document.createElement('div');
  board.className = 'experience-board';
  const list = document.createElement('div');
  list.className = 'experience-summary-list';
  const detail = document.createElement('div');
  detail.className = 'experience-detail-panel';
  const detailHeading = document.createElement('div');
  detailHeading.className = 'experience-detail-heading';
  detailHeading.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">menu_book</span><div><h3>Vista detalle</h3><p>Experiencia expandida con resumen, logros e impacto.</p></div>';
  board.append(list, detail);
  originalList.replaceWith(board);
  experienceCards.forEach((card, index) => {
    const meta = experienceMeta[index];
    if (!meta) return;
    const fullSource = card.cloneNode(true);
    card.className = 'experience-summary-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-expanded', index === 0 ? 'true' : 'false');
    const company = card.querySelector('h3');
    const companyName = document.createElement('span');
    companyName.className = 'experience-summary-company';
    companyName.textContent = company?.textContent || '';
    card.replaceChildren(companyName);
    card.title = `Ver detalle de ${companyName.textContent}`;
    const expand = document.createElement('span');
    expand.className = 'experience-expand';
    expand.setAttribute('aria-hidden', 'true');
    expand.textContent = '›';
    expand.title = `Abrir detalle de ${companyName.textContent}`;
    card.append(expand);
    list.append(card);
    const open = () => {
      detail.hidden = false;
      experienceCards.forEach(item => { item.classList.remove('is-selected'); item.setAttribute('aria-expanded', 'false'); });
      card.classList.add('is-selected');
      card.setAttribute('aria-expanded', 'true');
      const progressLabel = experienceStory.querySelector('.experience-progress-label');
      const progressBar = experienceStory.querySelector('.experience-progress-bar');
      if (progressLabel) progressLabel.textContent = `Experiencia ${index + 1} de ${experienceCards.length}`;
      if (progressBar) progressBar.style.width = `${(index / Math.max(1, experienceCards.length - 1)) * 100}%`;
      const full = fullSource.cloneNode(true);
      full.className = 'experience-detail-card';
      full.removeAttribute('tabindex');
      full.removeAttribute('role');
      full.querySelector('.experience-expand')?.remove();
      full.querySelector('.experience-summary-duration')?.remove();
      full.querySelectorAll('.experience-link').forEach(link => { link.textContent = 'open_in_new'; link.classList.add('material-symbols-outlined'); link.setAttribute('aria-label', `Visitar sitio de ${companyName.textContent}`); link.title = `Visitar sitio de ${companyName.textContent}`; });
      const summary = document.createElement('div');
      summary.className = 'experience-detail-summary';
      const content = document.createElement('div');
      content.className = 'experience-detail-content';
      full.querySelectorAll('.case-type, h3, .experience-role, .experience-period, .experience-link').forEach(node => summary.append(node));
      const detailLink = summary.querySelector('.experience-link');
      if (detailLink) summary.append(detailLink);
      const period = summary.querySelector('.experience-period');
      if (period && experienceDurations[index]) period.append(` · ${experienceDurations[index]}`);
      full.querySelectorAll('p:not(.case-type):not(.experience-role):not(.experience-period), ul').forEach(node => content.append(node));
      content.querySelectorAll('ul:not(.tags) li').forEach(item => {
        const marker = document.createElement('span');
        marker.className = 'experience-bullet-icon material-symbols-outlined';
        marker.textContent = 'auto_awesome';
        marker.setAttribute('aria-hidden', 'true');
        item.prepend(marker);
      });
      full.replaceChildren(summary, content);
      const tags = content.querySelector('.tags');
      if (tags) {
        const strip = document.createElement('div');
        strip.className = 'bio-skills experience-skills';
        strip.setAttribute('aria-label', `Habilidades en ${companyName.textContent}`);
        const pause = document.createElement('button');
        pause.type = 'button'; pause.className = 'bio-motion-toggle';
        pause.textContent = 'Pausar movimiento'; pause.setAttribute('aria-pressed', 'false');
        pause.addEventListener('click', () => {
          const paused = strip.classList.toggle('is-paused');
          pause.setAttribute('aria-pressed', String(paused));
          pause.textContent = paused ? 'Reanudar movimiento' : 'Pausar movimiento';
        });
        const viewport = document.createElement('div'); viewport.className = 'bio-skills-window';
        const track = document.createElement('div'); track.className = 'bio-skills-track';
        const group = document.createElement('div'); group.className = 'bio-skills-group';
        tags.querySelectorAll('li').forEach(tag => { const chip = document.createElement('span'); chip.textContent = tag.textContent; group.append(chip); });
        const duplicate = group.cloneNode(true); duplicate.setAttribute('aria-hidden', 'true');
        track.append(group, duplicate); viewport.append(track); strip.append(pause, viewport); tags.replaceWith(strip);
      }
      const collapse = document.createElement('button');
      collapse.type = 'button';
      collapse.className = 'experience-collapse material-symbols-outlined';
      collapse.textContent = 'expand_less';
      collapse.setAttribute('aria-label', 'Contraer detalle');
      collapse.title = 'Contraer detalle';
      collapse.addEventListener('click', () => { detail.hidden = true; card.classList.remove('is-selected'); card.setAttribute('aria-expanded', 'false'); card.focus(); });
      const art = document.createElement('img');
      art.className = 'experience-detail-art';
      art.src = `brand/robots/webp/${experienceIllustrations[index]}`;
      art.alt = '';
      art.setAttribute('aria-hidden', 'true');
      full.append(collapse, art);
      detail.replaceChildren(detailHeading, full);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
    if (index === 0) open();
  });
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



// Service cards: desktop whole card clickable + hover label; mobile uses button.
document.querySelectorAll('#services .service-card[data-href]').forEach((card) => {
  const href = card.dataset.href || '#contact';
  const go = () => { window.location.hash = href; };
  card.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    go();
  });
  card.addEventListener('keydown', (event) => {
    if (event.target !== card) return;
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); go(); }
  });
  card.addEventListener('mouseenter', () => card.classList.add('is-hovered'));
  card.addEventListener('mouseleave', () => { if (!card.matches(':focus-within')) card.classList.remove('is-hovered'); });
  card.addEventListener('focusin', () => card.classList.add('is-hovered'));
  card.addEventListener('focusout', () => setTimeout(() => { if (!card.matches(':focus-within')) card.classList.remove('is-hovered'); }, 0));
});


// Shared 3D scene: one camera, six transparent planes, one story anchor per plane.
(() => {
  const viewport = document.querySelector('.cosmic-viewport');
  const scene = viewport?.querySelector('.cosmic-bg');
  if (!viewport || !scene) return;
  const layers = [...scene.querySelectorAll('.cosmic-layer[data-speed]')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pageY = (element) => element ? element.getBoundingClientRect().top + window.scrollY : 0;
  const hero = document.querySelector('#top');
  const heroVisual = hero?.querySelector('.hero-visual');
  const services = document.querySelector('#services');
  const bolboy = document.querySelector('.case-banner');
  const approach = document.querySelector('#approach');
  const contact = document.querySelector('#contact');
  let px = 0, py = 0, tx = 0, ty = 0, raf = 0;

  const request = () => { if (!raf) raf = requestAnimationFrame(apply); };
  const positionScenes = () => {
    viewport.style.setProperty('--story-height', `${document.documentElement.scrollHeight}px`);
    const markers = [
      { at: pageY(hero) - 80, focus: 0 },
      { at: pageY(approach) + 500, focus: .10 },
      { at: pageY(services) + 120, focus: .38 },
      { at: pageY(bolboy) + (bolboy?.offsetHeight || 0) / 2, focus: .40 },
      { at: pageY(hero) + 160, focus: .12 },
      { at: pageY(contact) + 100, focus: .76 }
    ];
    layers.forEach((layer, index) => {
      const marker = markers[index];
      const top = Math.max(index === 3 ? pageY(bolboy) - layer.offsetHeight * .29 : 0,
        marker.at - layer.offsetHeight * marker.focus);
      layer.style.setProperty('--layer-top', `${Math.round(top)}px`);
      layer.dataset.anchor = String(top);
    });
    request();
  };
  const apply = () => {
    raf = 0;
    if (reduce.matches) {
      scene.style.removeProperty('--camera-y');
      scene.style.removeProperty('--camera-rx');
      scene.style.removeProperty('--camera-ry');
      layers.forEach(layer => ['--px','--py','--sy','--pz','--rx','--ry','--scale'].forEach(name => layer.style.removeProperty(name)));
      if (heroVisual) heroVisual.style.removeProperty('transform');
      return;
    }
    px += (tx - px) * .075;
    py += (ty - py) * .075;
    const scrollY = window.scrollY || 0;
    scene.style.setProperty('--camera-y', `${Math.max(-90, Math.min(90, scrollY * -.035)).toFixed(2)}px`);
    scene.style.setProperty('--camera-rx', `${(py * -1.2).toFixed(2)}deg`);
    scene.style.setProperty('--camera-ry', `${(px * 1.8).toFixed(2)}deg`);
    for (const layer of layers) {
      const speed = parseFloat(layer.dataset.speed || '0');
      const anchor = Number(layer.dataset.anchor || 0);
      const progress = Math.max(-1, Math.min(1, (scrollY + window.innerHeight * .5 - anchor) / (window.innerHeight * 1.25)));
      const z = (progress * speed * 150);
      const scale = 1 + Math.max(-.035, Math.min(.06, z / 4800));
      layer.style.setProperty('--px', (px * speed * 18).toFixed(2) + 'px');
      layer.style.setProperty('--py', (py * speed * 18).toFixed(2) + 'px');
      layer.style.setProperty('--sy', Math.max(-72, Math.min(72, (scrollY - anchor) * speed * -.055)).toFixed(2) + 'px');
      layer.style.setProperty('--pz', z.toFixed(2) + 'px');
      layer.style.setProperty('--scale', scale.toFixed(4));
      layer.style.setProperty('--rx', (py * speed * -1.5).toFixed(2) + 'deg');
      layer.style.setProperty('--ry', (px * speed * 2.2).toFixed(2) + 'deg');
    }
    if (heroVisual) {
      heroVisual.style.setProperty('--hero-z', `${Math.max(-24, 16 - scrollY * .045).toFixed(2)}px`);
      heroVisual.style.setProperty('--hero-rx', `${(py * -1.1).toFixed(2)}deg`);
      heroVisual.style.setProperty('--hero-ry', `${(px * 1.8).toFixed(2)}deg`);
    }
    if (Math.abs(tx - px) > .001 || Math.abs(ty - py) > .001) raf = requestAnimationFrame(apply);
  };
  window.addEventListener('pointermove', (event) => {
    if (reduce.matches) return;
    tx = (event.clientX / window.innerWidth - .5) * 2;
    ty = (event.clientY / window.innerHeight - .5) * 2;
    request();
  }, { passive: true });
  window.addEventListener('pointerleave', () => { tx = 0; ty = 0; request(); }, { passive: true });
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', positionScenes, { passive: true });
  window.addEventListener('load', positionScenes, { once: true });
  reduce.addEventListener?.('change', request);
  positionScenes();
})();
