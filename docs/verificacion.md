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
