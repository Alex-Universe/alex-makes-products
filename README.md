# Alex Makes Products

Portfolio de Alex Sánchez sobre estrategia de producto, IA aplicada y automatización.

## Vista previa local

Ejecutá `npm run dev` y abrí http://127.0.0.1:3000/. El formulario usa una simulación local en memoria.

## Editar el sitio

Actualizá el contenido en `dist/index.html` y los estilos en `dist/styles.css`. La configuración de Vercel está en `vercel.json`.

## Resumen funcional de cambios

- `23834f9`: se reemplazó la imagen principal por el GIF animado y se actualizaron las experiencias de producto.
- `afd2eb5`: se cambió la invitación genérica de contacto por una propuesta colaborativa.
- `4f8589a`: se explicitó el objetivo de agregar valor o reducir costos con una solución tecnológica.
- Se agregó una segunda ilustración animada en metodología, se ordenaron las secciones y el navbar, y se ajustaron el carrusel de servicios y el espaciado.
- Se añadió el archivo HTML de verificación de Google Search Console en la raíz pública del sitio.
- Se desactivó la redirección automática de archivos `.html` para servir directamente la URL de verificación de Search Console.
- Se hicieron más concretos los servicios de producto, IA y prototipado, y se redujo el espacio interno lateral de sus tarjetas en dispositivos móviles.
- Se amplió la oferta a cinco servicios: estrategia de producto, gestión de producto digital, prototipos y validación, IA y automatización, e integraciones; se añadieron metadatos SEO y datos estructurados de perfil.
- Se incorporó Microsoft Clarity para analizar el uso del sitio con el identificador de seguimiento provisto.
- Se excluyen los archivos `.env` y `.env.*` de los despliegues para proteger credenciales locales.

## Diseño y operación

Consultar [componentes y estilos](docs/componentes-y-estilos.md), [estándares](docs/estandares.md), [entrada de trabajo](docs/entrada.md), [Airtable](docs/airtable.md), [versionado](docs/versionado.md) y [cambios](CHANGELOG.md).

La verificación de Search Console debe permanecer en la raíz pública, sin redirección; mantener cleanUrls desactivado. No inventar fechas ni resultados.

## Desarrollo local

Ejecutá `npm run dev` y abrí http://127.0.0.1:3000/. El formulario local utiliza una simulación en memoria y no envía datos a Airtable. Ejecutá `npm test` para las pruebas de la API.
