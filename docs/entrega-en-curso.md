# Entrega en curso · 0.1.0

Rama: web-comercial-y-proceso. Los hashes están en git log --oneline.

## Avances y pruebas

- Línea base de producción: home y Bolboy 200; perfil aún no publicado. Ver linea-base.md. ChatGPT Search y CDN pendientes.
- Home y perfil: adaptados sobre la identidad y componentes originales; revisión visual inicial de escritorio y móvil, perfil accesible en vista local. Falta revisión completa de teclado y capturas para entrega. CV sin publicar; fecha de salida de Ticmas no verificada.
- Formulario: dos pasos, reintento por identificador y prueba real con un único registro ficticio en la base indicada como de prueba; detalles actualizados en el mismo registro. La vista local usa simulación. Cinco pruebas unitarias aprobadas. Ver airtable.md.
- SEO: título y sitemap actualizados. Se configuró noindex para dominios vercel.app, pendiente de verificar en un despliegue de preview.

## Pendientes antes de integrar o publicar

- Configurar CONTACT_SIGNING_SECRET y campos requeridos en cada entorno, sin incluir secretos en Git. Verificar garantías de deduplicación en concurrencia y prueba de error, doble clic y omisión en preview.
- Confirmar fecha de cierre de Ticmas, CV vigente autorizado y acceso a reglas CDN. Confirmar que Clarity permite medir sesiones que entran por la home.
- Hacer revisión final de enlaces, teclado, capturas, robots, canonicals y headers en preview. La publicación requiere autorización. Luego repetir las consultas de línea base y a los 14 días.
