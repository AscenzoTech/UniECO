# UniECO
Universidad ECO Embotelladora de Colima

## V0.1.0 — 29 noviembre 2026
Prototipo visual público (sin datos reales). Acceso ficticio: 000000 / demo. No utilizar datos reales.

- index.html: entrada de demostración.
- mis-cursos.html: cursos asignados, avance y nota; curso concluido informativo.
- aula.html: copia adaptada del Instructor Virtual ECO v0.12.16 (blob 6ecd6fa8e16109e765f018f00f336da420edaa6d); conserva estructura y lógica de clase, deshabilita servidor, voz y avatar real. Video YouTube de prueba, pendiente Cloud Storage privado.
- evaluacion.html: estilo de evaluación original (blob 4953a4199149f53ef51d0da795c0e24e2ede32c2), pregunta sintética; no se publica el banco original.
- demo.js: estado local ficticio; no constituye autenticación o acreditación real.
- estilos.css: referencia visual Mi Persona ECO, cabecera negra y azul, tarjetas; sin copiar su lógica de acceso.
- Logo oficial copiado del instructor, blob 3a227d0b4701d70bce81441ae0fd9599b78e7d6a.

Flujo: acceso → Mis Cursos → aula → video completo → evaluación → Mis Cursos con nota. No hay API ni datos personales. Se conserva posición local; no es evidencia de visualización ni seguridad efectiva. Diálogo por texto simulado. Falta autenticación externa, API de Apps Script, CUBO, progreso servidor, control de examenes, Cloud Storage, pruebas navegador y control de consumo. No desplegar con alumnos reales.

Migración: rutas relativas y archivos estáticos; API y almacenamiento externos pendientes. Reversión: revertir el commit de esta versión, sin alterar otros repositorios. No se ha habilitado Pages ni modificado los originales.

## V0.1.1 — 29 noviembre 2026
- Recuperación del motor audiovisual íntegro de Avatar ECO V0.12.16 (6ecd6fa8e16109e765f018f00f336da420edaa6d), incluyendo captura, medidor de audio, flujo de transcripción, LiveAvatar, manejo de sesiones, conversación, pausa y retorno. Conserva el avance y acceso de demostración de UniECO.
- Modo local explícito: permite probar la captura real del micrófono sin enviar audio; diálogo de texto simulado. Endpoint vacío y barrera LOCAL_TEST impiden llamadas IA. El avatar real requiere API con autorización, límites de consumo y validación de curso; no usar el acceso automático del laboratorio en el portal público.
- Icono de app aprobado por el usuario (propuesta gráfica, no sustituto de logotipos oficiales), PNG 180/192/512. Manifest, apple touch icon, service worker restringido a archivos estáticos. No cachear APIs ni datos privados. Prueba de instalación pendiente en dispositivos reales.
- Conserva la evaluación sintética y los datos ficticios. No constituye autenticación ni acreditación oficial.
- Reversión: revertir el commit de V0.1.1; versión previa a7a52ba3b1783c4560428eedb793abe801edcba2. Repositorios fuente intactos.
