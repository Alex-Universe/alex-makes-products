# Verificación y entrega · 0.1.0

Fecha: 3 de diciembre de 2026. Rama: `web-comercial-y-proceso`. Los identificadores de Git se obtienen con `git log --oneline`.

## Rutas y rastreo

| Ruta | Local | Producción anterior | Canonical previsto | Evidencia para una búsqueda |
| --- | --- | --- | --- | --- |
| `/` | 200 | 200 | `https://alexmakesproducts.com/` | Servicios de automatización y MVP, problemas que resuelven y entregables. |
| `/sobre-mi` | 200 | 404, aún no publicada | `https://alexmakesproducts.com/sobre-mi` | Trayectoria, habilidades y experiencia por empresa. |
| `/bolboy.html` | 200 | 200 | `https://alexmakesproducts.com/bolboy.html` | Problema y plataforma de clases, asistencia, pagos y seguimiento. |

HTML principal y enlaces presentes en archivos locales. Sitemap local incluye las tres rutas; robots de producción permite acceso general. El servidor local responde `X-Robots-Tag: noindex, nofollow`. La configuración de Vercel propone ese header para `*.vercel.app`, pero no se ha verificado en un despliegue. No se verificaron reglas CDN, cabeceras del futuro despliegue ni rastreo real de OAI-SearchBot. Política de GPTBot sin modificar.

## Formulario

| Escenario | Resultado | Alcance |
| --- | --- | --- |
| Envío con WhatsApp vacío | Confirmado | Base de prueba y simulador local. |
| Reintento secuencial | Un registro con el mismo ID | Base de prueba. |
| Dos solicitudes simultáneas | Mismo ID | Simulador local solamente; garantía en Airtable pendiente. |
| Agregar detalles | Actualizado en el mismo registro | Base de prueba y navegador con simulador. |
| Error upstream | Respuesta de error | Prueba unitaria con respuesta simulada. |
| Credencial de actualización incorrecta | Rechazada | Prueba unitaria y simulador. |
| Omitir o error en paso 2 | El código no elimina el contacto | Verificación de implementación; falta prueba en preview. |

`npm test`: cinco pruebas aprobadas. La vista local no usa credenciales ni conecta a Airtable; contiene una simulación en memoria. En la base identificada como de prueba se creó un registro ficticio controlado. No se enviaron registros a producción.

## Resumen de pruebas de la entrega

| Fecha / versión | Comando o recorrido | Resultado | Alcance | Evidencia |
| --- | --- | --- | --- | --- |
| 3 dic. 2026 / 0.1.0 | `npm test` | Aprobado, 5 pruebas | Local | Commit `bd6e9d3` |
| 3 dic. 2026 / 0.1.0 | Home, perfil y Bolboy en `npm run dev` | Aprobado, 200 local | Local | Rutas revisadas con navegador |
| 3 dic. 2026 / 0.1.0 | Envío, reintento y detalles opcionales | Aprobado, 1 registro ficticio | Base de prueba | `docs/airtable.md` |
| 3 dic. 2026 / 0.1.0 | Doble envío simultáneo | Aprobado en simulador; Airtable pendiente | Simulador local | Mismo identificador devuelto |

Pendientes de prueba: teclado completo, preview, concurrencia real en Airtable, omisión y error del segundo paso en preview, cabeceras de noindex y verificación post-publicación.

## Publicación y medición

Antes de publicar: configurar el secreto y campos necesarios, verificar la deduplicación concurrente, las pantallas y la medición en preview, y obtener autorización. Ver `airtable.md` y `entrega-en-curso.md`. No se encontró CV autorizado para descarga; el perfil usa ago. 2025 — dic. 2026 para Ticmas según el dato recibido.

Después de publicar: comprobar las tres rutas, canonicals, robots, sitemap y cabeceras, y ejecutar el protocolo exacto de `linea-base.md`. Repetir 14 días después de la primera medición. La presencia en ChatGPT Search es un resultado a medir, no una garantía. Si Clarity permite segmentar sesiones de entrada por home, calcular consultas confirmadas / sesiones de entrada por home; de lo contrario registrar la limitación.

## Fase de actualización V5.4 · 0.2.0 en preparación


Fecha: 3 de diciembre de 2026. Alcance: local.

- Sistema visual: Dark Violet accesible, superficies por elevación tonal, botones y tarjetas con radio de 12px.
- Navegación: rutas públicas con acceso contextual a Biblioteca.
- Biblioteca: 22 robots transparentes V5.4 cargados desde catalogo.json, 16 flujos SVG y pestaña Backgrounds separada en Admin.
- Experiencia: detalle con categoría en una fila, título reducido a 18px, duración calculada y tags animados reutilizando bio-skills con pausa.
- Perfil: acceso consistente a Email, LinkedIn, GitHub y WhatsApp en el teaser y en Sobre mí.
- Accesibilidad: alt descriptivo, lazy loading, foco visible y reducción de movimiento preservada.
- Verificación técnica: `node --check dist/script.js` y `npm test` (5 pruebas) aprobados.
- Pendiente: la vista del navegador embebido no pudo conectarse de forma estable al servidor local durante esta sesión; falta captura visual final de escritorio y móvil y prueba en preview.

## Fondo narrativo en capas · 5 dic. 2026

- Alcance local: la home usa los seis recursos existentes de `dist/bg` sobre un lienzo continuo de alto documental. El planeta atómico se ancla cerca del banner de Bolboy; las otras capas acompañan el recorrido y no se repiten como baldosas.
- Verificación: `node --check dist/script.js` y `git diff --check` sin errores. En el navegador local, el lienzo y la página miden 3251px, las seis capas tienen `background-repeat: no-repeat`, el banner de Bolboy comienza en 1626px y el planeta se ubica en su tramo. Captura visual del hero: nebulosa y estrellas sin planeta.
- Pendiente: revisión visual adicional en móvil y 1920px antes de publicar.

### Perspectiva Z · 5 dic. 2026

- El hero aplica perspectiva al visual y las seis capas del fondo usan profundidad e inclinación según scroll y puntero, sin mover el texto.
- Comprobación local: el visual del hero cambia de `translateZ(24px)` al inicio a `translateZ(-40px)` cerca de Bolboy; la capa de estrellas avanza de aproximadamente `-39px` a `72px`. Navegador sin errores de consola.
- `prefers-reduced-motion` deja las capas y el visual sin transformaciones animadas.

### Titular de portada · 5 dic. 2026

- H1: «Haz más eficiente tu negocio con tecnología», un único elemento semántico en dos líneas visuales. H2: propuesta de productos digitales y automatización, con peso de texto secundario.
- Revisado en navegador local a 1017px, vista móvil estrecha (288px CSS efectivos) y vista amplia (1477px CSS efectivos): dos líneas, sin desborde horizontal y sin errores de consola. El ajuste conserva un máximo de 500px en escritorio y 90% del ancho útil en mobile.
- `node --check dist/script.js` y `git diff --check`: aprobados.

### Parallax 3D compartido · 6 dic. 2026

- La escena se reorganizó como `.cosmic-viewport` (recorte) → `.cosmic-bg` (cámara con `perspective` y `transform-style: preserve-3d`) → seis planos transparentes con `translate3d(x,y,z)` y escala compensatoria.
- Verificación local: `node --check dist/script.js` y `git diff --check` aprobados; el navegador muestra transformaciones `matrix3d`, cambios de Z por capa al hacer scroll y una sola posición por recurso.
- Perfil reutilizable verificado en `/sobre-mi` y home: subtítulo bloqueado en dos líneas, con foto, nombre y redes centrados cuando corresponde.
- Reduced motion: se eliminan cámara, inclinación, profundidad y escala animadas.

### Revisión de calidad responsive · 6 dic. 2026

- Se retiró el parallax de hero duplicado que se inyectaba y luego se ocultaba por CSS; queda una única escena cósmica como fuente de profundidad.
- Se eliminó el listener de scroll asociado a esa escena obsoleta y el CTA redundante de metodología.
- Metodología: cards sin borde superior, separación fluida entre pasos y ancho completo del contenedor disponible.
- Verificación técnica: `node --check dist/script.js`, `npm test` (5 pruebas) y `git diff --check` aprobados.
- Responsive pendiente de captura visual final en 320px, 768px, 1365px y 1920px; no se modificaron recursos binarios para evitar pérdida de calidad.

### SEO y eventos de contacto · 6 dic. 2026

- Las páginas públicas conservan title, description, canonical, Open Graph, Twitter y JSON-LD; no existen tags especiales de GPT o Gemini: esos agentes consumen HTML, robots, sitemap y datos estructurados estándar.
- Home y `/sobre-mi` declaran `robots=index, follow`; admin y recursos siguen fuera de indexación.
- Clarity registra `contact_click`, `contact_started`, `contact_submitted` y `contact_sent`; el formulario de Bolboy también carga el mismo tag en producción.
- El formulario usa textos guía en nombre, email y mensaje, y elimina la ayuda redundante de WhatsApp.

## Instagram · candidata 0.2.0 · 14/12/2026

- **Objetivo:** conectar el sitio con el canal de Alex Makes Products sin republicar contenido o duplicar imágenes y textos.
- **Alcance:** icono al perfil en el pie de la home, tres enlaces a los carruseles originales y vista previa optativa de Instagram. No hay nueva ruta, cambios en sitemap o credenciales.
- **Verificado:** tres enlaces de respaldo presentes, cada vista previa monta un iframe con título accesible solo al abrirla y no crea duplicados al reabrir. Canónica existente preservada.
- **Pendiente:** verificar que Instagram permita mostrar cada post en el preview de Vercel y revisar anchos móvil/escritorio; el respaldo no depende de que el embed cargue. No se sincronizan nuevas publicaciones: eso requiere configurar [Instagram API con Instagram Login](https://developers.facebook.com/docs/instagram/platform/instagram-api/changelog/) y un token del lado del servidor.
- **Reversión:** cerrar el PR si no se integra; revertir los commits del PR si se integra luego.
