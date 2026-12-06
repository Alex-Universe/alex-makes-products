# Línea base · 3 de diciembre de 2026

- Rama: web-comercial-y-proceso. Punto de partida: a301090, con cambios locales previos sin confirmar, preservados.
- Sitio estático en dist; Vercel sirve ese directorio y api/contact.js envía consultas a Airtable. Microsoft Clarity está presente en la home. npm test: 3 pruebas aprobadas.
- Rutas y anclas existentes: /, /bolboy.html, /#about, /#work, /#services, /#projects, /#approach, /#contact y el archivo de verificación de Search Console. Preservar destinos útiles.
- Producción, verificado el 3 de diciembre de 2026: / y /bolboy.html devuelven 200 con canonical propio; /sobre-mi devuelve 404 porque aún no se publicó. No se observaron meta robots ni X-Robots-Tag en home y Bolboy. Los títulos publicados describen el perfil y el caso respectivamente.
- Robots de producción responde 200 y permite acceso general; sitemap responde 200 e incluye home y Bolboy. No se verificaron reglas CDN ni indexación de preview.
- No se identificó CV vigente autorizado; no publicar descarga. Ticmas finaliza en dic. 2026 según el dato recibido.
- Alex identificó la base conectada como de pruebas. Ver `airtable.md` para esquema y prueba controlada. El servidor local usa simulación y no envía a Airtable.

## ChatGPT Search

Pendiente: ejecutar en chats nuevos con búsqueda web activa las consultas exactas «Alex Makes Products Alex Sánchez», «automatización de procesos para pymes en Buenos Aires» y «quién desarrolla MVP para emprendedores en Argentina o Colombia». No incluir el dominio en las búsquedas de servicio. Registrar fecha, consulta, categoría (no aparece / menciona marca / enlaza LinkedIn / cita dominio) y URL citada. Repetir tras publicar y 14 días después. No sustituir por Google.

- El CV local de 2026 presenta Ticmas como «actualidad», pero el dato recibido indica cierre en dic. 2026. El perfil web usa ago. 2025 — dic. 2026; no se publica el archivo sin autorización.
