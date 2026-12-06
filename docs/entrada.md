# Entrada de trabajo

Para cada pedido registrar objetivo y público, alcance, evidencia, dependencias, criterios de aceptación, riesgos, pruebas y pendientes. Revisar Git y preservar cambios existentes. Trabajar en una rama descriptiva y solicitar autorización antes de integrar o publicar.

Al cerrar, registrar versión, rama, commits (git log --oneline), pruebas, preview, riesgos y reversión. No registrar credenciales ni datos personales.

## Resumen de pruebas

Cada fase termina con un resumen breve y repetible:

| Campo | Qué registrar |
| --- | --- |
| Fecha y versión | Fecha local y versión semántica de la entrega. |
| Comando o recorrido | Comando ejecutado, URL revisada o pasos manuales. |
| Escenarios | Éxito, error, reintento, datos opcionales, accesibilidad y responsive según corresponda. |
| Resultado | `Aprobado`, `Falló` o `Pendiente`, con el dato observable. |
| Evidencia | Commit, captura, respuesta HTTP, registro de prueba o salida de consola; nunca credenciales. |
| Alcance | Local, preview, base de prueba o producción. |
| Pendientes | Qué falta, quién puede resolverlo y qué bloquea. |

Plantilla mínima:

```text
Fecha / versión:
Comando o recorrido:
Escenarios:
Resultado:
Evidencia:
Alcance:
Pendientes:
```

No marcar una fase como aprobada si solo se verificó localmente una dependencia que debe funcionar en preview o producción.
