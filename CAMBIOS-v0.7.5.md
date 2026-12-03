# UniECO V0.7.5 — Voz del avatar sin compresión local

Fecha: 2026-12-03. Prototipo en validación.

- `aula-eco.html`: ganancia fija 1.5 (150 %), retirada del DynamicsCompressorNode (anteriormente 16:1) y conexión directa de GainNode a destino. Conserva la salida nativa de respaldo, liberación de nodos y gestión de estado de AudioContext. No se cambian el micrófono ni el reproductor de YouTube, modelo, voz, LiveAvatar, tiempos de consulta o navegación.
- `sw.js`: caché estática v075.

Validación: sintaxis JS, ausencia de compresor local y comparación del alcance del cambio. Pendiente prueba auditiva de naturalidad, volumen y posible saturación (ganancia superior a 1 sin limitador). Si hay saturación, reducir ganancia; no implica que los proveedores externos dejen de aplicar su propio procesamiento.

Reversión: restaurar `aula-eco.html` y `sw.js` desde el commit ef330b1933ada758c58f6c0f9cfea9abbdc77a74 y renovar clave de caché si procede.
