# UniECO V0.7.6 — Aula única y audio nativo

Fecha: 2026-12-03. Prototipo en validación.

- `aula-eco.html`: se elimina el grafo de amplificación de salida del avatar (incluido GainNode); la pista remota LiveKit se reproduce directamente con el elemento HTML de audio, al volumen original. La salida PCM de respaldo conserva su ruta anterior sin compresor. No se modifica el procesamiento interno de OpenAI, LiveAvatar o del navegador.
- Micrófono: se solicita únicamente al mantener presionado el botón, se detienen sus pistas al soltar (antes de enviar fin de turno), se invalida la solicitud pendiente y se detienen las pistas que lleguen tarde. El modo de audio vuelve a playback cuando el navegador soporta AudioSession. Se mantiene cancelación de eco y supresión de ruido de entrada; se conserva el permiso persistente si el navegador lo concede. En Safari, el permiso Preguntar puede solicitarse otra vez. Una autorización inicial o lenta puede requerir otra pulsación. El botón de ayuda orienta a revisar el permiso.
- `aula.html`, `mis-cursos.html`, `evaluacion.html`: sustituidos por redirecciones al temario oficial; sin motor demo, sin captura ni datos ficticios. El respaldo completo queda en el historial Git. `demo.js` se retira de la caché, sin consumidores en las páginas activas. Se eliminan los enlaces transitorios al aula de demostración en aula y evaluación oficiales. No se cambian identificadores de temas, validación, progreso, materiales ni evaluaciones.
- `sw.js`: caché estática v076; excluye páginas demo y su script.
- Se conserva Realtime Mini, LiveAvatar LITE, voz, 300 s acumulados, retorno automático de 2 s y logotipo original. No se cambia Apps Script, Render ni datos.

Validación: sintaxis de scripts, rutas, ausencia de filtros locales y prueba simulada de adquisición/liberación, respuesta tardía del permiso y segunda pregunta. Pendiente prueba física en Safari/Chrome, calidad auditiva, posibles permisos repetidos, reproducción del avatar y confirmación de Pages.

Reversión: restaurar archivos afectados desde a1597583647fdb7f989df2677e95de8827c9f74a y renovar clave de caché.
