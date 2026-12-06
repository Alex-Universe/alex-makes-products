# Airtable y consultas

## Conexión identificada

- El sitio usa `api/contact.js` como intermediario hacia Airtable. Las credenciales están en variables de entorno y no se guardan en Git ni se muestran en la documentación.
- La configuración local incluye `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID` y `AIRTABLE_LEADS_TABLE`. La tabla configurada se llama `Lead`; su esquema leído el 3 de diciembre de 2026 contiene `Email`, `Nombre`, `Estado`, `Whatsapp`, `Mensaje` y `Creado`.
- Alex indicó que la base conectada es de pruebas. Se creó un único registro ficticio controlado: creación y reintento devolvieron el mismo ID, la actualización de detalles funcionó y la consulta posterior encontró un solo registro. No se enviaron pruebas a producción.

## Nueva versión del flujo

- La consulta inicial utiliza una clave aleatoria en `ID de consulta` y Airtable upsert. El paso opcional actualiza el mismo registro en `Detalles`, con una autorización firmada por el servidor; requiere `CONTACT_SIGNING_SECRET` independiente de las credenciales.
- Al revisar la tabla conectada, `ID de consulta` y `Detalles` no existían; se crearon como campos de texto en la base identificada como de prueba; configurar también `CONTACT_SIGNING_SECRET` en cada entorno. No copiar secretos al repositorio.
- Un identificador estable permite reintentar tras fallos de red y el navegador bloquea el doble clic mientras espera. No se ha verificado que Airtable garantice unicidad bajo solicitudes simultáneas; resolverlo y comprobarlo antes de publicar si se requiere garantía estricta.
- El servidor local `npm run dev` simula el formulario en memoria y jamás usa Airtable. Los datos se pierden al reiniciar. La prueba real requiere un entorno aislado configurado con la base de prueba y la API de Vercel, y confirmar el número de registros creados.
- La instrumentación prevista utiliza eventos sin datos personales: `contact_click`, `contact_started` y `lead_saved`. Revisar si Clarity permite calcular el denominador de sesiones que entran por la home antes de afirmar el KPI.

## Pendientes

- Configurar los dos campos y el secreto en los entornos que correspondan; verificar permisos y aislamiento antes de enviar pruebas.
- Probar éxito, error, doble clic, WhatsApp vacío, omisión y fallo de detalles; revisar un solo registro en la tabla de prueba y ninguno en producción.

Clarity se carga solo en el dominio de producción; los formularios llevan `data-clarity-mask` y los eventos no incluyen valores de campos. Fuente: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking.
