# Alex Makes Products

Portfolio de Alex Sánchez sobre estrategia de producto, IA aplicada y automatización.

## Vista previa local

Abrí `dist/index.html` en un navegador o serví el directorio `dist` con un servidor estático.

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

## Criterios editoriales y de diseño

- Las experiencias se redactan en primera persona plural para reconocer el trabajo del equipo y el aporte propio.
- Los logros deben reflejar el alcance real de cada rol: Digital House se presenta desde research y experiencia de aprendizaje, sin atribuirle IA ni no-code; en Despegar se aclara el trabajo como Product Analyst acompañando al PM.
- Las secciones y el navbar mantienen el mismo orden: Sobre mí, Servicios, Experiencia, Metodología y Contacto. La sección de servicios conserva el encabezado “En qué puedo ayudar”; los iconos del navbar van sobre el texto y miden 16 px.
- Los carruseles con controles de escritorio deben mostrar un siguiente elemento y permitir un desplazamiento perceptible. En mobile se recorren con gesto horizontal, sin controles manuales visibles.
- En dispositivos móviles, las tarjetas de servicios deben conservar un espacio interno lateral compacto y dejar visible parte de la siguiente tarjeta para sugerir el desplazamiento horizontal.
- Los servicios se presentan en cinco líneas respaldadas por la experiencia real: estrategia de producto, gestión de producto digital, prototipos y validación, IA y automatización, e integraciones. Los encabezados de las tarjetas se mantienen en dos líneas y conectan cada servicio con su ganancia para el negocio; las descripciones detallan el alcance.
- Mantener título, descripción, URL canónica, metadatos Open Graph y datos estructurados coherentes con el perfil y las ofertas reales; el contenido visible se redacta en español latino y el SEO puede incluir cargos y búsquedas habituales en inglés sin acumular palabras clave.
- Se evitan separadores lineales entre secciones; el espacio y la agrupación visual organizan el contenido, conservando los bordes de las tarjetas.
- El archivo `googlea455668b8570b585.html` debe permanecer en la raíz pública después de verificar la propiedad en Search Console; no renombrarlo ni retirarlo.
- La ruta de verificación de Search Console debe responder directamente, sin redirección; mantener `cleanUrls` desactivado mientras se use ese archivo.
- La tipografía y el hero deben conservar legibilidad en mobile, sin desbordamientos.

## Proceso de trabajo y versiones

Consultá [entrada de trabajo](docs/entrada.md), [estándares](docs/estandares.md), [versionado](docs/versionado.md) y [cambios](CHANGELOG.md). La vista local se inicia con `node local-server.cjs` y se abre en http://127.0.0.1:3000/. Esta vista estática no envía formularios a Airtable.
