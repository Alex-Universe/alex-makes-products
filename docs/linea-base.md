# Línea base · 3 de diciembre de 2026

- Rama: web-comercial-y-proceso. Punto de partida: a301090, con cambios locales previos sin confirmar, preservados.
- Sitio estático en dist; Vercel sirve ese directorio y api/contact.js envía consultas a Airtable. Microsoft Clarity está presente en la home. npm test: 3 pruebas aprobadas.
- Rutas y anclas existentes: /, /bolboy.html, /#about, /#work, /#services, /#projects, /#approach, /#contact y el archivo de verificación de Search Console. Preservar destinos útiles.
- El acceso externo a producción falló: HTTP final, canonical, robots, sitemap, metadatos y reglas CDN no verificados. No se infiere bloqueo de robots.
- La configuración local de robots permite acceso general y el sitemap incluye home y Bolboy. No se verificó CDN ni indexación de preview.
- No se identificó CV vigente autorizado; no publicar descarga ni inventar fecha de salida de Ticmas.
- No se identificó un destino Airtable de pruebas aislado. Usar mocks locales; no enviar pruebas a producción.

## ChatGPT Search

Pendiente: ejecutar en chats nuevos con búsqueda web activa las consultas exactas «Alex Makes Products Alex Sánchez», «automatización de procesos para pymes en Buenos Aires» y «quién desarrolla MVP para emprendedores en Argentina o Colombia». No incluir el dominio en las búsquedas de servicio. Registrar fecha, consulta, categoría (no aparece / menciona marca / enlaza LinkedIn / cita dominio) y URL citada. Repetir tras publicar y 14 días después. No sustituir por Google.
