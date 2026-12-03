# Sistema visual y componentes

Fuente de verdad práctica para modificar el sitio. Antes de diseñar una sección, reutilizar los componentes y reglas de `dist/styles.css`; adaptar su contenido sin reemplazar la identidad visual. Este documento resume patrones: el CSS y el HTML vigentes son la referencia técnica.

## Identidad

- Paleta: tinta `#10112b`, violeta `#5d20d5`, fondo blanco, lavanda y bordes suaves; variables en `:root`.
- Tipografía Roboto; encabezados de peso alto y espaciado compacto. Tono rioplatense, claro y directo.
- El robot en acuarela y las animaciones existentes son parte de la identidad. Usar `hero-robot-watercolor.gif` en portada y `methodology-flow.gif` en metodología cuando corresponda. Respetar `prefers-reduced-motion`.
- Mantener espacios amplios, contenedores centrados, esquinas redondeadas y tarjetas con borde. Evitar separadores entre secciones si el espacio ya organiza el contenido.

## Componentes reutilizables

| Componente | Clases y comportamiento | Uso |
| --- | --- | --- |
| Encabezado y navegación | `site-header`, `brand`, `nav-link`, `menu-toggle` | Conservar marca e iconos Material; enlaces accesibles y adaptación móvil. |
| Portada | `hero`, `hero-copy`, `eyebrow`, `hero-highlight`, `hero-actions`, `hero-visual` | Título y CTA junto al robot. Mantener jerarquía y legibilidad móvil. |
| Botones | `button primary`, `button secondary` | Una acción principal clara; secundarias con borde. Mantener foco visible y tamaño táctil. |
| Servicios | `services`, `service-grid`, `service-fit` | Tarjetas con icono, etiqueta, título y descripción. Reutilizar la presentación original. |
| Casos y experiencia | `case`, `project-card`, `tags`, `case-grid--experience` | Tarjetas para casos y trayectoria. Las etiquetas de un grupo conservan altura y centrado. |
| Metodología | `approach-header`, `approach-visual`, `approach-carousel`, `approach-icon` | Ilustración animada y pasos con iconos; adaptar cantidad y contenido al recorrido. |
| Contacto | `contact`, `contact-pitch`, `contact-flow`, `contact-form`, `contact-success` | Componente compartido por home y modal de Bolboy. Mantener estados accesibles, datos ante errores y lógica centralizada. |
| Modal | `contact-dialog`, `contact-dialog-close` | Usar `dialog`, control de foco y cierre; no duplicar el formulario. |
| Perfil | `about`, `bio-columns`, `bio-profile`, `bio-copy`, `bio-skills` | Foto, biografía, habilidades y experiencia en la página de perfil. |
| Pie y redes | `site-footer`, `social-component`, `social-links` | Conservar marca y enlaces de contacto accesibles. |

## Regla de cambio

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
