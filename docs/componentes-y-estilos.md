# Sistema visual y componentes

Fuente de verdad práctica para modificar el sitio. Antes de diseñar una sección, reutilizar los componentes y reglas de `dist/styles.css`; adaptar su contenido sin reemplazar la identidad visual. Este documento resume patrones: el CSS y el HTML vigentes son la referencia técnica.

## Identidad

- Paleta vigente: Void `#100D1F`, Deep Violet `#1C1533`, Electric Violet `#7544F5`, Neon Lilac `#B69AFF`, Ghost White `#F5F2FF` y Muted Lavender `#A8A0BF`; variables en `:root`.
- Tipografía Roboto; encabezados de peso alto y espaciado compacto. Tono rioplatense, claro y directo.
- El flujo operativo `flujo-operativo-v4.gif` es la pieza aprobada para la portada. La metodología prioriza texto y pasos; no agrega una ilustración de cabecera ni iconos redundantes. Respetar `prefers-reduced-motion`.
- Mantener espacios amplios, contenedores centrados y superficies sólidas. Botones y tarjetas usan radio de 12px; las tarjetas no llevan bordes salvo que un estado de foco lo requiera.

## Manual de marca V4.1 · aplicación vigente

- Tema único público: **Dark Violet Flat**. No usar la variante blanca como tema de página.
- Tokens oficiales: Void `#100D1F`, Deep Violet `#1C1533`, Electric Violet `#7544F5`, Neon Lilac `#B69AFF`, Ghost White `#F5F2FF` y Muted Lavender `#A8A0BF`.
- Superficies sólidas: no usar degradados, sombras decorativas, transparencias tipo vidrio ni neón ornamental. Excepción aprobada: las cards de servicios usan un glass sutil (fondo translúcido + `backdrop-filter: blur`) con borde claro de 1px; sus controles de slider van debajo del track y no se superponen al contenido.
- Biblioteca cósmica: las escenas tienen fondo opaco oscuro; no tratarlas como PNG transparentes. Usarlas en tarjetas y componentes pequeños con fondo `#100D1F` o `#1C1533`, radio de 12px y sin borde.
- Mantener el tamaño intrínseco y `object-fit: contain`; no estirar, recolorear ni aplicar filtros. No usar estas escenas como hero de pantalla completa.
- Tipografía Roboto: 700 para titulares/CTAs, 500 para etiquetas y 400 para narrativa.
- Voz: voseo, frases concretas y resultado antes que tecnología. El inglés queda reservado a nombres de marca y firma creativa.
- Promesa narrativa: **Construir. Mejorar. Resolver.** Las comunicaciones se orientan a emprendedores con una idea, dueños de negocio que quieren digitalizar y responsables operativos con una necesidad técnica.
- El robot original es el único elemento tridimensional del sistema; no agregar mascotas, 3D genérico ni ilustraciones de stock.
- La selección se hace por `concepto` o `id` en `dist/brand/robots/catalogo.json`, nunca por posición visual. El texto alternativo proviene del catálogo; usar `alt=""` cuando la escena sea decorativa.
- Las escenas cósmicas acompañan servicios, estados y procesos; el hero conserva la pieza de flujo operativo. La metodología se mantiene deliberadamente liviana para que el recorrido y sus decisiones sean lo primero que se lea.
- En las cards de servicios, la escena ocupa la esquina superior derecha como ancla visual independiente; el texto conserva su columna y no se superpone. El caso Bolboy vive fuera de las cards en un banner-resumen y la portada no repite la sección de casos.
- Contacto usa el flujo animado `flujo-operativo-v4.gif` debajo del título, compartiendo el lenguaje visual del hero. No se agrega un robot adicional si el flujo ya explica la acción.
- Metodología usa tres SVG del sistema de flujos (`02_descubrimiento`, `04_organizacion`, `12_validacion`) sin personajes; las cards mantienen una altura común para alinear bordes y reservar el personaje para el hero y los detalles que realmente lo necesitan.
- La identidad de perfil (`bio-profile`) se crea desde una sola función para la home y `/sobre-mi`: misma foto, nombre, títulos y accesos a Email, LinkedIn, GitHub y WhatsApp, con tooltips `title` y foco visible.
- La página de caso Bolboy es deliberadamente textual: no carga imágenes decorativas ni ilustraciones dentro del estudio; el CTA final usa violeta claro para conservar la jerarquía de marca.
- El teaser de trayectoria en home ocupa como máximo `var(--content)` (1200px) y se centra; nunca se extiende hasta los bordes del viewport. Usa una foto de 112px en escritorio y 80px en mobile, altura determinada por el contenido y una superficie violeta discreta. El resumen queda a la izquierda y la identidad de perfil a la derecha. Su CTA extiende el área clickeable a todo el banner y lleva a `/sobre-mi`; los cuatro enlaces sociales conservan su destino independiente.
- El banner del caso sigue el mismo límite horizontal de `var(--content)`, con margen automático. En ambos banners toda la superficie actúa como enlace, dentro del ancho central del sitio.
- El `h2` del teaser y el `h1` de `/sobre-mi` hablan del paso de la operación al producto digital, coherente con la trayectoria descrita. El CTA se nombra simplemente «Sobre mí»; el título no repite una instrucción de navegación.
- La Biblioteca V5.x vive en `/admin.html`, enlazada sólo desde el footer y protegida por la contraseña local acordada. La navegación pública no expone el acceso; `/recursos.html` queda como redirección deprecada.
- El admin organiza cuatro pestañas: Ilustraciones, GIFs, Vectores y Backgrounds. La colección vigente de robots es V5.4: 22 WebP transparentes seleccionados por concepto; reemplaza las versiones V5.2/V5.3.
- `/admin.html` es una superficie de revisión privada: elimina el intro y la grilla legacy al montar, incluye `noindex,nofollow` y queda fuera del sitemap/robots; la ruta pública `/recursos.html` sólo redirige y tampoco se indexa.
- El `h1` de la portada es un único encabezado: «Haz más eficiente tu negocio con tecnología». Dos spans visuales fijan exactamente dos líneas; `ResizeObserver` ajusta su tamaño según el ancho disponible, hasta 500px en escritorio y 90% del ancho útil en mobile. El H2 inmediato explica la propuesta de productos digitales y automatización; debe ser más liviano que el H1. El fondo espacial usa recursos separados con parallax suave y se desactiva con `prefers-reduced-motion`.
- El fondo vigente de la home es un único lienzo `.cosmic-bg` de alto documental: base violeta continua y seis recursos transparentes de `dist/bg` posicionados por hitos del recorrido. La nebulosa abre la portada; conexiones y estrellas acompañan los servicios; el planeta atómico aparece junto al banner de Bolboy; planetas lejanos y primer plano llegan después. Cada recurso se dibuja una sola vez, sin `repeat` ni capas fijas al viewport. `dist/script.js` recalcula las posiciones al cargar y redimensionar y aplica desplazamientos distintos por scroll/puntero. Con movimiento reducido, las capas conservan posición y dejan de moverse.
- La profundidad del recorrido usa un viewport externo `.cosmic-viewport` para recortar y un único escenario `.cosmic-bg` con `perspective` + `transform-style:preserve-3d`. Las seis capas transparentes viven dentro de ese escenario y reciben `translate3d(x,y,z)`, escala compensatoria e inclinación mínima por puntero; la cámara compartida se desplaza suavemente con el scroll. El planeta atómico aparece junto al banner de Bolboy. Los textos, botones y tarjetas quedan en un plano estable. En `prefers-reduced-motion: reduce`, se eliminan traslación, inclinación y cambio de escala.
- Regla de alineación horizontal: el contenedor de dos columnas debe ocupar todo el ancho disponible. En `/sobre-mi`, `.bio-heading` usa `width:100%; max-width:none` y Grid con `minmax(0,1fr) 200px`; `.bio-profile` ocupa la segunda columna y se ancla con `justify-self:end`. La foto circular sigue la escala de avatar de LinkedIn: 96px en el detalle, 80px en el teaser y 72px en mobile. `justify-content:space-between` por sí solo no corrige un `max-width` que recorta el contenedor.
- El caso Bolboy reutiliza las clases visuales de navegación de experiencias (`experience-summary-list`, `experience-summary-card`, `experience-summary-company`, `experience-expand`) para sus siete pasos. Un solo panel se muestra a la vez; el botón activo expone `aria-current="step"` y `aria-expanded`, el progreso indica el paso, y el hash permite enlazar directamente. En mobile la lista se desplaza horizontalmente y el panel queda debajo.
- En el teaser de trayectoria de la home, el copy ocupa el extremo izquierdo y el componente de perfil el extremo derecho mediante Grid de ancho completo; en mobile el perfil usa foto de 96px con nombre, títulos y redes al lado. En el detalle de experiencia, el arte usa una caja uniforme de `180×150px` en desktop y una columna fluida con `clamp()` en pantallas menores; siempre queda en la fila superior, antes del separador del contenido. `object-fit: contain` conserva las proporciones de cada escena.

## Componentes reutilizables

| Componente | Clases y comportamiento | Uso |
| --- | --- | --- |
| Encabezado y navegación | `site-header`, `brand`, `nav-link`, `menu-toggle` | Conservar marca e iconos Material; `display:flex`, `justify-content:space-between`, `align-items:center`; enlaces accesibles y adaptación móvil. |
| Portada | `hero`, `hero-copy`, `eyebrow`, `hero-highlight`, `hero-actions`, `hero-visual` | Título y CTA junto al robot. Mantener jerarquía y legibilidad móvil. |
| Botones | `button primary`, `button secondary` | Una acción principal clara; secundarias con borde. Mantener foco visible y tamaño táctil. |
| Servicios | `services`, `service-grid`, `service-fit` | Tarjetas con icono, etiqueta, título y descripción. Reutilizar la presentación original. |
| Casos y experiencia | `case`, `project-card`, `case-grid--experience`, `case-banner` | La portada enlaza el caso destacado desde un banner-resumen; la trayectoria conserva sus cards propias. |
| Metodología | `approach-header`, `approach-copy`, `approach-carousel` | Encabezado y pasos textuales; evitar una segunda ilustración o iconografía redundante. |
| Contacto | `contact`, `contact-pitch`, `contact-flow`, `contact-form`, `contact-success` | Componente compartido por home y modal de Bolboy. Mantener estados accesibles, datos ante errores y lógica centralizada. |
| Modal | `contact-dialog`, `contact-dialog-close` | Usar `dialog`, control de foco y cierre; no duplicar el formulario. |
| Perfil | `about`, `bio-heading`, `bio-profile`, `bio-columns`, `bio-copy`, `bio-skills` | En desktop, texto y perfil se anclan a extremos opuestos con Grid; en mobile se apilan. La foto de perfil es circular (`border-radius:200px`). |
| Pie y redes | `site-footer`, `social-component`, `social-links` | Conservar marca y enlaces de contacto accesibles. |
| Biblioteca cósmica | `cosmic-library`, `cosmic-grid`, `cosmic-card`, `resource-tabs` | Catálogo de escenas V4.1 cargado desde `catalogo.json`; pestaña Ilustraciones con tarjetas pequeñas y lectura por concepto. |
| GIFs y flujos vectoriales | `gif-library`, `flow-library`, `flow-grid`, `flow-card` | Pestañas separadas para GIFs y Vectores; cada panel evita mezclar recursos y reduce ruido visual. |

## Regla de cambio

- La home incluye opciones de necesidades en dos tarjetas, una propuesta diferencial de tres columnas y preguntas frecuentes con elementos nativos `details/summary`; en móvil las tarjetas se apilan. Los casos se presentan después de las cuatro etapas de metodología.
- La capa transparente de estrellas proporcionada se repite sobre el color base de la home, sin interceptar interacciones ni ampliar el archivo más allá de su resolución original.
- El hero ocupa todo el ancho y usa la nebulosa proporcionada sobre la misma base oscura, sin ampliarla por encima de su resolución original; su contenido conserva la alineación general del sitio.

1. Inspeccionar el componente existente y sus variantes responsive antes de agregar código o estilos.
2. Cambiar contenido o extender clases existentes con la mínima variación necesaria. Evitar crear una segunda implementación para el mismo patrón.
3. Verificar escritorio, móvil, teclado, foco, textos accesibles y movimiento reducido. Si cambia un patrón reutilizable, actualizar este catálogo y registrar la decisión.
4. Antes de quitar un componente, comprobar sus usos y compatibilidad con rutas y contenidos existentes. Mantener los elementos que el pedido expresamente conserve.

## Regla de ilustraciones

- Una ilustración nunca es el primer elemento de una card. El contenido y el título deben establecer primero qué se está describiendo.
- Una ilustración solo aparece cuando representa de forma directa el texto del bloque: problema, proceso, método, resultado o siguiente acción.
- Las cards de experiencia laboral no llevan ilustraciones salvo que el caso se presente explícitamente como proyecto visual. La trayectoria se entiende por cargo, fechas, contexto y logros.
- No combinar una ilustración con una foto de persona en el mismo componente. `bio-profile` usa la foto como único recurso visual principal.
- No apilar varias ilustraciones en una card. Si hay más de un estado relevante, llevarlos a una sección de proceso o a una ayuda independiente.

## Navegación de experiencia

- Ajuste del detalle: empresa a 18px, categoría en una línea en escritorio y duración en años/meses junto al período existente. Los tags específicos de cada empresa reutilizan `bio-skills`, con pausa explícita, pausa en hover/foco y respeto por movimiento reducido.

- En desktop, `#work` usa un panel sticky: el scroll vertical avanza por las cards horizontalmente y la barra indica `Experiencia n de 5`.
- En mobile, las cards se recorren con swipe horizontal; la barra de progreso comunica la posición y no se superponen flechas sobre el contenido.
- El panel debe conservar lectura completa, foco de teclado y una salida natural hacia la sección siguiente.
- No usar Three.js ni capas 3D genéricas en el sitio público: el manual define al robot original como el único elemento tridimensional del sistema.
## Biblioteca visual

La página `/recursos.html` funciona como catálogo de la Biblioteca cósmica V4.1 y del sistema vectorial. Cada escena se carga desde `dist/brand/robots/catalogo.json` y se presenta en `cosmic-card`; los SVG viven en `dist/brand/flows`. En páginas públicas se incorpora una escena sólo cuando su concepto explica el bloque (por ejemplo, automatización, integración o validación). No usar la biblioteca como decoración masiva ni dentro de experiencias laborales por defecto.

## Storytelling de experiencia

La sección `#work` cuenta la trayectoria en orden cronológico: Ticmas, Edison, Digital House, Despegar y Telecom. En escritorio cada experiencia ocupa el ancho disponible y se apila con scroll vertical mediante tarjetas `position: sticky`: el resumen horizontal queda a la izquierda y los detalles se recorren verticalmente a la derecha con un parallax leve. En móvil conserva lectura lineal y desplazamiento horizontal. El acceso externo es un icono en la esquina, la duración se muestra junto al período y el relato se escribe en primera persona, sin usar fotos ni ilustraciones como primer elemento.
