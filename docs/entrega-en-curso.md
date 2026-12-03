# Entrega en curso · 0.1.0

Rama: web-comercial-y-proceso. Consultar los hashes con git log --oneline.

## Estado

- Línea base y documentación: preparadas.
- Home y perfil: primera versión implementada, pendiente revisión móvil, teclado y capturas. La fecha de salida de Ticmas y el CV no se encontraron verificados.
- Formulario: ajustes iniciales; siguen pendientes el segundo paso, idempotencia duradera, eventos de analítica y pruebas integrales. No considerar listo para publicar. El servidor local es estático y no procesa la API.
- SEO: título y sitemap actualizados; pendiente comprobar respuesta y cabeceras en preview y producción y asegurar que preview no se indexe.
- ChatGPT Search: mediciones pendientes según linea-base.md. No se accedió al dominio publicado ni al CDN.

## Dependencias

Para verificar el formulario sin contactos reales se necesita una base Airtable de prueba y sus variables en un entorno aislado. Hay que identificar los campos y resolver deduplicación persistente y autorización de actualización del registro antes de habilitar el segundo paso. No usar producción para probar.

## Antes de publicar

Completar pruebas, confirmar CV y fechas si se dispone de ellos, revisar enlaces, accesibilidad, rastreo y preview. Pedir autorización antes de integrar o publicar. Luego repetir las consultas indicadas en la línea base, inicialmente y a los 14 días.
