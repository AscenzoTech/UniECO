# UniECO V0.7.3 — Reproducción multimedia y micrófono

Fecha: 2026-12-03. Prototipo en validación.

- `aula-eco.html`: no abre el micrófono al ingresar ni al recuperar visibilidad; adquisición solo al iniciar conversación mediante gesto. Reutiliza pista dentro de la conversación. Detiene pistas y desconecta grafo de captura, cierra AudioContext y retorna a modo playback en iOS/iPadOS antes de reanudar la clase. Invalida solicitudes de permiso pendientes al finalizar y detiene pistas tardías. Mantiene cancelación de eco y supresión de ruido de entrada.
- `sw.js`: caché estática v073.
- Sin cambios en compresor, ganancia 1.8, modelo, voz, LiveAvatar, presupuesto acumulado 300 s, retorno 2 s, backend, evaluaciones y datos.

Validación: análisis sintáctico JS de ambos archivos y comprobación de invariantes; pendiente prueba auditiva, permisos persistentes, transición video-conversación-video y captura inicial en Safari/Chrome y dispositivos móviles. El navegador decide si conserva permisos. La primera adquisición puede añadir latencia.

Reversión: restaurar `aula-eco.html` y `sw.js` de la versión anterior en commit 2b5ab403e257b28dacf730104747372cc0c440f6 y renovar la clave de caché si procede.
