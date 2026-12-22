# Reglas del proyecto

- Cada página nueva o modificada debe contemplar SEO: título y descripción específicos, URL canónica coherente con la ruta pública, encabezados semánticos y enlaces e imágenes accesibles.
- Mantener metadatos Open Graph y tarjetas sociales coherentes con el contenido, y datos estructurados cuando describan información visible y verificable.
- Al agregar o cambiar páginas públicas, actualizar el sitemap y comprobar que `robots.txt`, URL canónicas y rutas coincidan con el dominio de producción. No inventar resultados ni fechas.
- Conservar la identidad visual y comprobar la adaptación responsive y la accesibilidad al modificar componentes.
- Los tags de un mismo grupo deben mantener la misma altura y el texto centrado verticalmente, también cuando se ajusten en varias filas.

- Consultar el proceso de entrada y los estándares en `docs/entrada.md` y `docs/estandares.md`. Registrar versión y commits según `docs/versionado.md`.
- Antes de cambiar el diseño, leer `docs/componentes-y-estilos.md` y reutilizar los componentes y la identidad existentes; actualizar el catálogo al cambiar patrones.
- Registrar evidencias y pendientes de cada fase en `docs/verificacion.md` y mantener actualizados los conocimientos de integración en `docs/airtable.md`.

## Documentación técnica y diagramas

- Usar Mermaid como formato estándar para representar arquitectura, infraestructura, dependencias, flujos de usuario y permisos, estados de requerimientos y secuencias de integración.
- Incluir el código Mermaid directamente en archivos Markdown (`.md`), dentro de bloques delimitados con `mermaid`. Mantenerlos versionados en Git junto al código; no sustituirlos por capturas ni PNG como fuente de verdad.
- Cada MR debe incluir su propio diagrama Mermaid renderizable directamente en la descripción del MR, no solo un enlace a un documento. Representar el alcance del cambio, el flujo afectado, las dependencias reales y, cuando aplique, el antes y después, las pruebas y los puntos de aprobación. Para cambios pequeños, usar un diagrama conciso del flujo afectado o de su validación. Mantener el diagrama sincronizado con los commits y con la documentación `.md` versionada en el mismo MR. Mantener visibles los entornos, servicios, dominios, bases de datos, dependencias y estados de aprobación cuando corresponda; distinguir lo planificado de lo verificado.
- Comprobar que el diagrama renderiza en la vista de GitHub y conservar una descripción textual breve. Exportar SVG/PNG solo cuando el destino no renderice Mermaid o para presentaciones.

- **Bloqueante de entrega (`true`):** ningún MR podrá considerarse listo para aprobación, integración o producción si falta su Mermaid, no renderiza, está desactualizado respecto al alcance o no tiene su documentación técnica correspondiente. Resolverlo antes de aprobar; no trasladar esta deuda documental a un backlog posterior.

## Ficha de producto de cada MR (bloqueante)

- Encabezar la descripción del MR y su documento `.md` con la visión de producto: objetivo, usuario destinatario, problema o necesidad observable, qué soluciona desde su perspectiva y qué acción o resultado de valor mejora.
- Delimitar explícitamente alcance incluido y excluido, dependencias reales, impacto esperado y criterios de aceptación verificables. Identificar el requerimiento del backlog y el KPI afectado cuando aplique, sin inventar métricas.
- Narrar el flujo actual y el propuesto desde el usuario, con Mermaid incorporado, antes de documentar pantallas, componentes, API, datos y detalles de implementación. Vincular decisiones técnicas con el valor y las restricciones de producto.
- La descripción debe permitir que producto, diseño, ingeniería y QA entiendan por qué existe el cambio, qué se entrega y cómo comprobarlo. Si falta la ficha de producto, marcar `bloqueante: true` y no aprobar, integrar ni publicar el MR.
