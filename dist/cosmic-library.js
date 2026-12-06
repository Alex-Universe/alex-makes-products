const cosmicGrid = document.querySelector('[data-cosmic-grid]');
const flowGrid = document.querySelector('[data-flow-grid]');

if (document.body.classList.contains('admin-page')) {
  document.querySelector('.resource-intro')?.remove();
}

document.querySelectorAll('.resource-grid .resource-card img[src^="illustrations/"]').forEach(image => image.closest('figure')?.remove());
['methodology-flow.gif', 'hero-illustration.png', 'hero-workflow.png'].forEach(source => {
  document.querySelectorAll(`.resource-grid .resource-card img[src="${source}"]`).forEach(image => image.closest('figure')?.remove());
});
const resourceNav = document.querySelector('.site-header nav');
if (resourceNav && !resourceNav.querySelector('a[href="/#contact"]')) {
  const contactLink = document.createElement('a');
  contactLink.className = 'nav-link header-cta';
  contactLink.href = '/#contact';
  contactLink.textContent = 'Contame tu proyecto';
  resourceNav.insertBefore(contactLink, resourceNav.querySelector('a[aria-current="page"]') || null);
}
resourceNav?.querySelector('a[href="/#projects"]')?.setAttribute('href', '/bolboy.html');
document.querySelector('.footer-resource-link')?.remove();
document.querySelectorAll('.site-header nav a[href*="recursos"]').forEach(link => link.remove());
const adminFooter = document.querySelector('.site-footer');
if (adminFooter && !adminFooter.querySelector('[data-admin-link]')) {
  const adminLink = document.createElement('a');
  adminLink.href = '/admin.html';
  adminLink.textContent = 'Admin';
  adminLink.dataset.adminLink = 'true';
  adminLink.className = 'footer-resource-link';
  adminFooter.append(adminLink);
}

const gifPanel = document.querySelector('.resource-grid')?.closest('.section');
const illustrationPanel = document.querySelector('#cosmic-library');
const vectorPanel = document.querySelector('#flow-library');
const backgroundPanel = document.createElement('section');
backgroundPanel.className = 'section library-panel';
backgroundPanel.id = 'backgrounds-library';
backgroundPanel.innerHTML = '<p class="eyebrow">FONDOS · V5.4</p><h2>Backgrounds</h2><p class="lede">Capas base para portadas, tarjetas y secciones con profundidad.</p><div class="background-grid"></div>';
const backgroundFiles = ['portada.webp', 'cuerpo.webp', 'tarjeta.webp', 'pie.webp'];
backgroundPanel.querySelector('.background-grid').innerHTML = backgroundFiles.map(file => `<figure class="background-card"><img src="brand/backgrounds/${file}" alt="Fondo ${file.replace('.webp','')}" loading="lazy"><figcaption>${file.replace('.webp','')}</figcaption></figure>`).join('');
vectorPanel?.after(backgroundPanel);
if (gifPanel && illustrationPanel && vectorPanel) {
  gifPanel.id = 'gif-library';
  gifPanel.classList.add('library-panel');
  illustrationPanel.classList.add('library-panel');
  vectorPanel.classList.add('library-panel');
  const tabs = document.createElement('div');
  tabs.className = 'resource-tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', 'Tipo de recurso');
  const options = [
    ['illustrations', 'Ilustraciones', illustrationPanel],
    ['gifs', 'GIFs', gifPanel],
    ['vectors', 'Vectores', vectorPanel],
    ['backgrounds', 'Backgrounds', backgroundPanel]
  ];
  options.forEach(([id, label, panel], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'resource-tab';
    button.id = `tab-${id}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-selected', String(index === 0));
    button.textContent = label;
    button.addEventListener('click', () => {
      options.forEach(([optionId, , optionPanel]) => {
        const active = optionId === id;
        optionPanel.hidden = !active;
        document.querySelector(`#tab-${optionId}`)?.setAttribute('aria-selected', String(active));
      });
    });
    tabs.append(button);
  });
  gifPanel.parentElement.insertBefore(tabs, gifPanel);
  gifPanel.hidden = true;
  illustrationPanel.hidden = false;
  vectorPanel.hidden = true;
  backgroundPanel.hidden = true;
}

const escapeHtml = value => String(value).replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));

if (cosmicGrid) {
  fetch('brand/robots/catalogo.json')
    .then(response => response.json())
    .then(catalog => {
      const recursos = Array.isArray(catalog.recursos) ? catalog.recursos : (catalog.archivos || []);
      cosmicGrid.innerHTML = recursos.map(resource => {
        const file = String(resource.webp || resource.file || resource.id || '').replace(/^webp\//, '').replace(/^ilustraciones\//, '').replace(/\.png$/, '').replace(/\.webp$/, '') + '.webp';
        const label = String(resource.concepto || resource.id || file.replace(/\.webp$/, '')).replace(/^\d+-/, '').replace(/-/g, ' ');
        return `
        <figure class="cosmic-card">
          <img src="brand/robots/webp/${escapeHtml(file)}" alt="${escapeHtml(resource.alt || `Robot violeta representando ${label}`)}" width="237" height="188" loading="lazy">
          <figcaption><strong>${escapeHtml(label)}</strong><span>${escapeHtml(resource.id)}</span></figcaption>
        </figure>`;
      }).join('');
    })
    .catch(() => { cosmicGrid.textContent = 'No se pudo cargar el catálogo.'; });
}

if (flowGrid) {
  fetch('brand/flows/catalogo.json')
    .then(response => response.json())
    .then(({ archivos = [] }) => {
      flowGrid.innerHTML = archivos.map(resource => {
        const file = String(resource.file || '').replace(/^svg\//, '');
        const label = String(resource.id || file.replace(/\.svg$/, '')).replace(/^\d+_?/, '').replace(/_/g, ' ');
        return `<figure class="flow-card"><img src="brand/flows/${escapeHtml(file)}" alt="Flujo ${escapeHtml(label)}" loading="lazy"><figcaption>${escapeHtml(label)}</figcaption></figure>`;
      }).join('');
    })
    .catch(() => { flowGrid.textContent = 'No se pudo cargar el catálogo vectorial.'; });
}
