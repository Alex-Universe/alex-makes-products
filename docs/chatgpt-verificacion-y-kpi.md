# Verificación de ChatGPT y KPI de adquisición

**Alcance.** Verificar el dominio del perfil de negocio. La meta se sirve dentro del HTML inicial de la home canónica. No se modifican formularios, estilos, cookies ni el comportamiento del resto del sitio.

**KPI.** Usuarios únicos que llegan a la home desde ChatGPT, por semana, según los usuarios distintos que registra Microsoft Clarity; es una aproximación por navegador, no un conteo de personas. En Dashboard → Filters → Custom tags seleccioná `Origen: ChatGPT` y consultá usuarios únicos; las sesiones se leen aparte. Empezar a medir desde la publicación, sin reconstruir históricos ni fijar una meta sin una línea base.

**Atribución.** Detectar `utm_source=chatgpt.com` o los dominios de referencia exactos `chatgpt.com`, `www.chatgpt.com` o `chat.openai.com`. Etiquetar una sola vez por carga válida con el Clarity ya presente, solo en el dominio canónico. No se envían URLs, datos de formularios ni identificadores nuevos en esta etiqueta. No cubre tráfico sin UTM ni referente, usuarios que bloquean medición, ni destinos que no tienen este código. Una UTM también puede copiarse manualmente.

**Verificación.** Prueba local del HTML y del código de clasificación, luego comprobación del HTML bruto público. Terminar desde «Verificar sitio web» en el perfil de ChatGPT. La presencia de la etiqueta no prueba que ChatGPT ya haya validado el sitio.

**Despliegue.** Aplicar este parche al snapshot activo de Vercel, conservando exactos los demás archivos desplegados. El `main` de Git estaba atrasado respecto del snapshot; no desplegar ni mezclar ese `main` sin reconciliar primero los cambios existentes. El cambio queda documentado en esta rama. Para revertir, volver al último snapshot de producción o retirar la meta y este script.

Referencia: [Custom tags de Clarity](https://learn.microsoft.com/en-us/clarity/filters/custom-tags).
