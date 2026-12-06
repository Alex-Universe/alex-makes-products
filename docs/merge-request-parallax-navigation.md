# MR: parallax 3D, navegación y consistencia visual

## Objetivo

Consolidar la escena parallax 3D y los estados de navegación sin alterar los textos ni la estructura HTML existente.

## Cambios incluidos

- Cámara compartida para el fondo cósmico: `perspective`, `preserve-3d`, profundidad por capa, scroll y puntero.
- Reducción del movimiento en mobile y respeto de `prefers-reduced-motion`.
- Estado activo de la navegación con `aria-current`, hash, historial e intersección de secciones.
- Separación visual del footer con borde y halo sutil; el enlace Admin permanece discreto.
- Formulario de contacto compartido entre home y Bolboy, con apertura/cierre seguro y limpieza al cerrar.
- Paleta violeta consistente en Bolboy; se elimina el naranja aislado.

## Contratos preservados

- No se modificaron textos ni la estructura de las secciones.
- Se conservan las rutas de home, `/sobre-mi`, `/bolboy.html` y `/recursos.html`.
- El formulario mantiene sus campos, nombres y flujo de envío.

## Verificación

- `node --check dist/script.js`
- `node --check dist/contact-modal.js`
- `npm test` (5/5)
- `git diff --check`
- Revisión visual de navegación, footer, contacto y paleta de Bolboy en desktop/mobile.

## Riesgos y seguimiento

- El parallax se mantiene como apoyo narrativo; con movimiento reducido se degrada a una escena estática accesible.
- Antes de mergear, revisar el render final en 1017 px, 1365 px, 1920 px y mobile.
