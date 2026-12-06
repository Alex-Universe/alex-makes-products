# Biblioteca de ilustraciones V5.4

La biblioteca vigente contiene 22 robots transparentes y conectores vectoriales. Las escenas viven en `dist/brand/robots/webp/`, el catálogo en `dist/brand/robots/catalogo.json` y los flujos en `dist/brand/flows/`. Se usan como apoyo de lectura, no como decoración repetitiva.

## Reglas V4.1

- Seleccionar por `id` o `concepto` del catálogo.
- Las escenas tienen canal alfa: no agregar fondos, máscaras ni `mix-blend-mode`; el fondo cósmico es una capa independiente.
- Mantener tamaño intrínseco y `object-fit: contain`; no estirar, recolorear ni aplicar filtros.
- Usar tarjetas de 12px sin bordes; no usar la biblioteca como hero de pantalla completa.
- Usar `alt` del catálogo cuando la escena comunica y `alt=""` si es decorativa.
- Combinar un conector vectorial con una escena solo cuando clarifique un flujo.

## Hero

`dist/flujo-operativo-v4.gif` es la pieza vigente de la portada. Su composición muestra el paso de tareas dispersas a trabajo organizado y acompaña el titular sin reemplazarlo.

`dist/flujo-operativo-v4.gif` acompaña el contacto debajo del título: retoma el lenguaje de flujo del hero y muestra cómo una necesidad dispersa se organiza. No se usa como sticker dentro del formulario.

`dist/fondo-espacial-violeta.png` se usa como atmósfera de portada mediante tres capas CSS con profundidades distintas. El movimiento es sólo de scroll, sutil y desactivable con `prefers-reduced-motion`; no se aplica a cards ni reemplaza el hero operativo.

`dist/fondo-nebulosa-violeta.png` se prueba en metodología como fondo de sección; sus pasos usan una superficie glass translúcida con blur y contraste para mantener la lectura.

La biblioteca operativa vigente es V5.4: `dist/brand/robots/webp` contiene 22 ilustraciones transparentes, `dist/brand/backgrounds` los cuatro fondos, `dist/brand/gifs` las animaciones y `dist/brand/flows` los vectores ampliados. El acceso de revisión es `/admin.html` con gate local; `/recursos.html` queda deprecado y redirige. Las ilustraciones V5.4 se usan sólo cuando agregan significado; el hero y los flujos tienen prioridad narrativa.

## Mapa de estados

| Archivo | Estado | Punto del recorrido |
| --- | --- | --- |
| `state-01` | Descubrir con curiosidad | Portada y metodología |
| `state-02` | Escuchar al cliente | Sobre mí y contacto |
| `state-03` | Proceso enredado | Servicio de automatización |
| `state-04` | Proceso aclarado | Servicio de automatización |
| `state-05` | Ordenar planillas | Servicio de automatización |
| `state-06` | Conectar herramientas | Integraciones y caso Bolboy |
| `state-07` | Automatizar | Servicio de automatización |
| `state-08` | IA como ayuda | Servicio de IA y propuesta de automatización |
| `state-09` | Puente de API | Integraciones y caso Bolboy |
| `state-10` | Lanzar un MVP | Servicio de MVP |
| `state-11` | Prototipar | MVP y metodología |
| `state-12` | Probar con usuarios | Validación |
| `state-13` | Iterar con feedback | Metodología |
| `state-14` | Orientar el roadmap | Metodología y priorización |
| `state-15` | Priorizar | Servicios |
| `state-16` | Medir | Contacto y casos |
| `state-17` | Operación en calma | Automatización |
| `state-18` | Detectar errores manuales | Problema que resuelve la automatización |
| `state-19` | Entrega entre equipos | Cómo trabajo |
| `state-20` | Colaboración | Metodología y casos |
| `state-21` | Datos protegidos | Formulario |
| `state-22` | Invitación a conversar | CTA de contacto |
| `state-23` | Producto entregado | Casos |
| `state-24` | Pausa para pensar | Reserva para futuras iteraciones |

Las imágenes se sirven con texto alternativo contextual. No repetir el mismo estado dentro de una pantalla ni usarlo para reemplazar una explicación textual. La portada, los servicios, la metodología, los casos y el contacto distribuyen el pack según la intención del visitante. Las cards de experiencia laboral y el bloque de foto de perfil no usan ilustraciones.

## Mapa cósmico por contexto

| Contexto | IDs recomendados |
| --- | --- |
| Estrategia y planificación | `07-arquitectura`, `11-planificacion`, `13-objetivos` |
| Integración y automatización | `08-integracion`, `04-automatizacion`, `22-flujo-de-tareas` |
| IA y datos | `02-ideas`, `21-datos`, `18-producto-digital` |
| Validación y aprendizaje | `05-validacion`, `06-exploracion`, `10-optimizacion` |
| Entrega y resultados | `14-lanzamiento`, `15-resultados`, `17-soluciones` |
| Comunicación y colaboración | `20-conversacion`, `12-colaboracion`, `01-orquestacion` |
