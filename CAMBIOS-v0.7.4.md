# UniECO V0.7.4 — Logotipo institucional

Fecha: 2026-12-03. Prototipo en validación.

Se conserva exactamente la imagen WebP institucional de 780 × 120 px (29,844 bytes), antes incrustada en Inicio y Evaluación. Se sustituye el archivo compartido de 220 × 34 px (5,772 bytes) por esta imagen, sin reescalado ni recompresión. Inicio y Evaluación apuntan al mismo archivo externo. Las demás páginas ya usan esa ruta. Se conservan CSS, dimensiones de presentación y comportamiento funcional, incluyendo el ajuste de micrófono V0.7.3. Caché estática v074. El identificador del motor del aula continúa V0.7.3 por no cambiar su lógica.

Validación: comparación de las fuentes y coincidencia de bytes del activo original, revisión de referencias y sintaxis del service worker. Pendiente confirmación visual en navegador y publicación de Pages.

Reversión: restaurar el activo, index.html, evaluacion-eco.html y sw.js desde el commit 06bc5b3e6b44e0df062bb9e964842bc24b9f9efc; renovar clave de caché si corresponde.
