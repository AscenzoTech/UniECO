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

## V0.1.2 — 29 noviembre 2026
- Limpieza de textos de demostración en acceso, cursos, aula y evaluación. Estado técnico únicamente en esta documentación; si el instructor no está conectado, se informa en una línea operativa, sin simular respuestas.
- Se conservan credenciales ficticias, datos locales, captura de audio, evaluación sintética, avance, iconos, PWA y barrera de IA. El sitio es público; el acceso local no es una autenticación real. No introducir credenciales o datos reales.
- El botón Restablecer avance se conserva para desarrollo, con confirmación. Credenciales de desarrollo: 000000 / demo. No se modificaron servicios externos.
- Caché estática versionada v012. Reversión: revertir el commit de esta versión; versión previa 8d8bb43c299edd2464d22d9e4670ea16e1dacadf.

## V0.1.3 — 29 noviembre 2026
- Se eliminan las referencias restantes al laboratorio y entorno de pruebas de todos los mensajes visibles, incluidos los errores dinámicos del aula. Se mantienen los identificadores del protocolo del servidor y los controles existentes.
- Se actualiza la caché PWA a v013 y se evita la caché HTTP al solicitar recursos actuales; se conserva el respaldo sin conexión. La información técnica sobre el estado del proyecto permanece aquí.
- Sin cambios en autenticación, progreso, evaluación, micrófono o conexiones de IA. Reversión: revertir el commit de esta versión; anterior b2d1c2ae029a31dcc59f278bad6fc3e287a65d8e.

## V0.1.4 — 29 noviembre 2026
- Eliminado el botón Restablecer avance y su controlador de Mis Cursos ECO. La pantalla del alumno no incluye herramientas de desarrollo ni acciones de reinicio académico. Se conserva el progreso local y los demás controles. Caché v014. Reversión: revertir este commit; versión previa ea2bceb9402d56228f49173759d7891e84e24baf.

## V0.1.5 — 29 noviembre 2026
- Personalización del nombre visible del perfil de desarrollo a solicitud del usuario. Sin cambios en las credenciales, la asignación de cursos ni el almacenamiento. Caché v015. Reversión: revertir este commit; versión previa 1b429cf370280b1308033087677946790bcd4995.

## V0.1.6 — 29 noviembre 2026
- Portal con siete cursos iniciales: cinco pendientes y dos concluidos. Recuento derivado del estado y orden dinámico; los concluidos quedan al final, con estilo atenuado, calificación y sin enlace ni botón de ingreso. Se conserva el avance anterior de Bienvenida a ECO. Los cuatro cursos nuevos pendientes aún no tienen contenido asociado; no se reutiliza indebidamente el video de Inducción. Sus títulos y la segunda calificación inicial son ejemplos de interfaz, no registros oficiales. Caché v016. Reversión: revertir este commit; versión previa 5a6be6fc4a2b3e185df5e19fd25a8afca29c07dd.

## V0.1.7 — 29 noviembre 2026
- Botón Cerrar sesión trasladado al extremo derecho de la barra superior gris azulada de Mis Cursos ECO, con estilo discreto y tamaño reducido. Se conserva su acción y se muestra únicamente al validar acceso. Caché v017. Reversión: revertir este commit; versión previa 0c9670d6330e76d361c4e4941f0e8f4ccbd9572f.

## V0.1.8 — 29 noviembre 2026
- Botón Cerrar sesión con estilo local independiente: transparente, borde blanco tenue, 26 px de alto y texto 11 px. Barra superior flex local. URL de CSS versionada y caché v018 para reducir inconsistencias de versiones. No se alteran otras acciones ni estilos. Reversión: revertir este commit; versión previa 9fb021c50124e673f50852cf4a9a48edeba23c11.

## V0.1.9 — 29 noviembre 2026
- Acciones de los cursos en gris claro, texto gris oscuro, borde tenue y tamaño compacto. Estilo limitado a las tarjetas de cursos y duplicado localmente para evitar inconsistencias por caché. Se conserva la lógica de ingreso, cierre de sesión y cursos concluidos. Caché v019. Reversión: revertir este commit; versión previa 5fc596385eeda2a97c43838132c5b3d95425f75a.

## V0.2.0 — 29 noviembre 2026
- Bienvenida a ECO se inicializa una vez como video completado, evaluación pendiente, a petición del usuario. Se reemplaza solo la calificación local previa de ese curso durante esta inicialización. Se mantiene la opción de volver a reproducir el video. El menú de cierre se muestra sin depender de YouTube.
- Evaluación reutiliza cinco preguntas generales del examen previo de Inducción (blob 4953a4199149f53ef51d0da795c0e24e2ede32c2), selección de ejemplo para definir formato; no es el banco definitivo de Bienvenida y no se copia el banco completo. Una pregunta por pantalla, cuatro opciones, orden aleatorio de opciones, progreso, navegación, validación de todas las respuestas, confirmación de envío, cálculo /100, guardado local y regreso a Mis Cursos. Los resultados no se revelan durante el examen. Sin repetición desde el portal tras concluir. No hay datos ni acreditación oficial; la evaluación segura requerirá servidor.
- Se conserva la opción de dialogar con el instructor; la IA real permanece sin conexión autorizada. Caché v020. Reversión: revertir el commit; versión previa 552fbd4a35c724e6d595d15ddf7a6f59a21c53d1. El estado local migrado no se revierte automáticamente.


## V0.2.1 — 30 noviembre 2026
- Portada inicial con dos opciones: Inducción ECO (seleccionable) y Universidad ECO (visualmente deshabilitada, sin navegación).
- Se conserva el acceso de demostración previo (000000 / demo) dentro del flujo de Inducción. Este acceso sigue siendo ficticio; no usar datos personales ni tratarlo como autenticación real.
- Se agrega induccion.html como sección inicial con los 13 títulos de temas publicados registrados en la base de capacitación a la fecha. Se presentan como guía temporal; sus aulas no están conectadas todavía con Apps Script ni sus exámenes reales.
- Se preservan aula.html, evaluacion.html, mis-cursos.html, demo.js y la lógica audiovisual original sin cambios. El instructor real sigue pendiente de conexión autorizada (LOCAL_TEST=true).
- PWA: nueva sección precargada y caché estática v021.
- Arquitectura acordada: un solo repositorio UniECO y un solo motor audiovisual de aula reutilizable por tema; Apps Script será el backend para acceso, temario, exámenes, progreso y resultados. No almacenar respuestas correctas, claves de IA o datos personales en GitHub Pages.
- Reversión: restaurar index.html al blob 411fcee9ec7900d34ead683e35b361837a496bd8 y sw.js al blob 5fb8c68cfa088776e91c33425ad5a64341723fae; eliminar induccion.html si se desea volver al inicio anterior.
- Pendiente: integración segura entre GitHub y Apps Script, carga dinámica de temas, validación del video, avatar por voz y evaluaciones; no se declara despliegue listo para alumnos.


## V0.2.2 — 30 noviembre 2026
- Corregido el acceso de Inducción ECO: formulario únicamente con número de nómina, sin campo de contraseña. El esquema de referencia en Apps Script valida inscripción mediante abrirPortalAlumno y convocatoria ACTIVA.
- El prototipo GitHub aún no tiene el enlace a la validación de Apps Script: no se concede acceso a nóminas reales sin confirmación de servidor. Se conserva solo la nómina ficticia 000000 para la demostración existente.
- Aula, evaluaciones, lista de temas y datos originales no modificados. Caché PWA v022. Pendiente conectar la Web App de Inducción para validar nómina por servidor, evitando exponer nóminas o preguntas en GitHub.
- Reversión: index.html previo blob e82769e6dd6f3dbdf6896c7ef2c6522a77ec0c42; sw.js previo blob 8d26286656a0b992e6f9e7756fea23e5116c2633.


## V0.2.3 — Integración de Inducción ECO, 30 noviembre 2026
- UniECO es exclusivamente la interfaz del alumno. El Google Apps Script **existente** de Inducción ECO es administración, motor de aprendizaje y evaluación. Misma base de Sheets, sin servidor nuevo.
- La entrada de alumno desde la vista `?vista=alumno` del Apps Script presenta un enlace a UniECO con el URL /exec del despliegue, que UniECO conserva en sessionStorage únicamente por pestaña. No requiere codificar un ID de despliegue en el repositorio. Acceso solo por nómina inscrita en convocatoria ACTIVA.
- El enlace es necesario para configurar inicialmente esa pestaña. Entrar directamente en la URL general de GitHub sin configurarla mostrará que falta la conexión.
- Backend: dos archivos existentes, `Code.gs` versión 0.1.23 e `Index.html` versión 0.1.23. No instalar un puente HTML independiente: lo entrega la función unePaginaPuente_ del Code.gs. No reemplazar los datos de Sheets.
- El puente funciona mediante HtmlService con XFrameOptionsMode.ALLOWALL y mensajes que verifican el origen. Requiere un despliegue Web App actualizado accesible a los alumnos. La interoperabilidad del iframe con dispositivos/navegadores y cookies de terceros **no está verificada**.
- `induccion.html` consulta al servidor temas asignados y progreso; `aula-eco.html` mantiene el código y diseño audiovisual derivado del aula GitHub original, con YouTube y bloqueo visual de controles, pausa de consultas, captura de micrófono, transcripción, asesoría contextual y voz. Conservamos `aula.html` original intacto como respaldo.
- `evaluacion-eco.html` consulta las preguntas sin soluciones, muestra únicamente la evaluación de los temas configurados y permite un intento, calificado y registrado en Apps Script.
- La nueva pestaña `AvanceAula` se crea automáticamente en la **misma** base maestra al guardar progreso por primera vez; no duplica la información académica ni crea otro proyecto.
- El avatar animado LiveAvatar **no está conectado todavía**; el instructor de texto/voz utiliza la integración del asistente IA existente y voz sintetizada del navegador. El motor de avatar del aula original permanece sin modificación; conectar LiveAvatar exigirá validar claves, autorizaciones y costo de sesión en el motor existente.
- El aula y el examen están preparados, pero no se declaran listos para estudiantes hasta instalar Code/Index, actualizar **el mismo despliegue /exec** y realizar pruebas reales de sesión, video, audio, persistencia y preguntas. El bloqueo visual de YouTube no prueba que una persona haya visto el video íntegramente.
- Reversión: la versión previa permanece en GitHub main (commits anteriores), y los dos archivos Apps Script pueden restaurarse desde los respaldos v0.1.17 y v0.1.19.


## V0.2.4 — acceso directo desde GitHub (30 noviembre 2026)
- **Vigente:** los alumnos ingresan únicamente por https://ascenzotech.github.io/UniECO/ y escriben su nómina, sin contraseña. GitHub presenta el portal y envía la solicitud de validación al despliegue existente de Inducción ECO en Apps Script.
- `aula-config.js` contiene la URL pública oficial del despliegue ya proporcionada por el responsable de la aplicación. No contiene credenciales, claves de API ni datos personales. Se retiró la dependencia de que los alumnos visiten previamente la vista `?vista=alumno` de Apps Script.
- `sw.js` incrementa la caché estática a `unieco-static-v024` para servir la nueva configuración al actualizar la PWA.
- No se cambian el proyecto Google Apps Script, `Code.gs`, `Index.html`, Google Sheets, el aula original ni los exámenes de Inducción ECO. Las instrucciones anteriores del README sobre entrar primero por Apps Script quedan superadas por esta versión.
- Pruebas: lectura de archivos GitHub y compilación sintáctica del JavaScript; **pendiente la verificación funcional de mensajes iframe en Safari** con el Apps Script desplegado.
- Revertir `aula-config.js` a SHA `e6819780adbde374259f23ebdca2872eddfeb1c8` y `sw.js` a SHA `b635c9ce93b8f3437636b88bf204383353a00d2f`, si se requiere recuperar el comportamiento anterior.


## V0.2.6 — conexión de Inducción ECO sin iframe (30 noviembre 2026)
- Se sustituye el puente oculto de Apps Script, incompatible en algunos navegadores, por un transporte directo al MISMO despliegue /exec. No se crea ningún proyecto, servidor ni base de datos nuevos.
- Los alumnos entran exclusivamente desde GitHub con su nómina. \`eco-bridge.js\` envía operaciones por POST \`text/plain\` (sin preflight, respuesta opaca) y obtiene la respuesta mediante GET JSONP de ContentService con un identificador aleatorio de 128 bits. Nómina, token de sesión y respuestas de examen nunca aparecen en la URL GET.
- Se requiere instalar \`Code_Induccion_ECO_UniECO_v0_1_24.txt\` como archivo COMPLETO \`Code.gs\` del mismo proyecto Apps Script y actualizar la versión de la implementación existente (misma URL). El \`Index.html\` de Apps Script no se cambia.
- El nuevo \`doPost(e)\` permite solo operaciones del alumno y delega en la función de validación previa \`uniEcoBridge\`; \`doGet(e)\` incorpora únicamente la ruta \`?vista=unieco_result\` para respuestas identificadas. El resto de funciones administrativas y de exámenes queda intacto.
- Protocolo idempotente por identificador de solicitud mientras esté en caché y expiración breve de respuestas. **No habilita autenticación fuerte:** por decisión del prototipo el único factor de entrada es la nómina; los permisos y datos deben limitarse en operación real.
- Verificaciones: sintaxis del Code.gs en Node, pruebas locales de POST/JSONP (éxito, error, pendiente, nombre de callback), y prueba simulada de login y consulta desde el cliente. Prueba real de Safari, Apps Script, calificación y desempeño pendiente después del despliegue del código.
- Recuperación: \`eco-bridge.js\` SHA \`01bdd440c4e51b0cc76c8677bd7b41dced08e092\` y \`sw.js\` SHA \`82fc0b9d5e81afcf8a8f20e1537a60923e717b67\`; Code.gs previo v0.1.23 disponible como respaldo local.


## V0.2.7 — Optimización del acceso inicial (30 noviembre 2026)
- GitHub: `eco-bridge.js` conserva **una sola vez** la respuesta autenticada de inicio de sesión (nómina validada, convocatoria, temario y progreso) durante como máximo 90 segundos y solo para el token de esa pestaña. `induccion.html` consume esa respuesta sin volver a consultar `portal` al entrar por primera vez; si falta, ha expirado o cambió el token, consulta el servidor normalmente.
- El cierre de sesión borra la respuesta temporal. No se guardan respuestas correctas de exámenes ni contraseñas en el cliente; la autorización real sigue siendo responsabilidad de Apps Script en cada operación.
- Apps Script: `Code_Induccion_ECO_UniECO_v0_1_25.txt` prepara una variante de lectura para ingreso, `unePortalAccesoRapido_`, que abre el Spreadsheet una sola vez y consulta cada pestaña con una lectura de datos. Conserva íntegra la función original `abrirPortalAlumno`, la administración y los exámenes.
- Pruebas: comparación automatizada de resultados entre la función original y la optimizada para inscripción activa, nómina sin inscripción, convocatoria finalizada y encabezados incorrectos. Resultados y errores idénticos; en simulación, aperturas 5→1 y lecturas de celdas 10→5. Pruebas de consumo único y caducidad del temario en el navegador.
- **No hay benchmark real** de tiempos de Apps Script todavía; el rendimiento debe verificarse en Safari después de actualizar el despliegue existente.
- Reversión GitHub: `eco-bridge.js` al blob `af05aaaf7b93a0d88f8a6dd8dca8a30d421b4f51`, `induccion.html` al blob `ca4c05fc900dbb9d64872535311de3a5f509e65b` y `sw.js` al blob `cc750e197eee321ccb582e81bb2d938b36586966`. Code.gs vuelve al archivo v0.1.24.


## V0.2.8 — dos modalidades por inscripción (30 noviembre 2026)
- **En línea:** el estudiante mantiene su aula audiovisual y evaluación; el requisito de video sigue aplicándose antes de presentar el examen.
- **Presencial:** el alumno ve exclusivamente temas con evaluación y entra directamente al examen, sin abrir ni completar videos. Los temas sin examen dependen de la asistencia validada por RH, no de un porcentaje ficticio de visualización.
- El backend actual requiere **Code.gs v0.1.26** y la administración requiere **Index.html v0.1.26**, ambos en el proyecto EXISTENTE de Inducción ECO y publicados juntos como nueva versión del mismo despliegue.
- Base actual: pestaña `Inscripciones` agrega la columna K `Modalidad_Alumno`. El backend realiza migración automática conservadora al primer acceso: comprueba encabezados de A:J y que K esté vacía, preserva los datos originales y retrocompleta la modalidad según la convocatoria original. No crea otra base. Si K contiene datos inesperados, la migración se detiene.
- El administrador elige En línea/Presencial al inscribir y puede cambiarlo en Resultados > Cambiar modalidad; se deja constancia en Bitácora. El CSV y la lista de resultados incluyen modalidad.
- El backend valida siempre la inscripción ACTIVA; para modalidad presencial quita videoUrl y documentos del dato de tema, y el requisito de video se omite únicamente en presencial. Un intento de guardar progreso audiovisual desde presencial se rechaza.
- Respaldo de la hoja maestra realizado en Drive (copia fechada). No se modificaron datos en vivo durante la edición del código; la migración ocurrirá solo al instalar el nuevo Code.gs.
- Pruebas locales: sintaxis JavaScript, inscripción/tema/portal/en línea, asistencia por inscripción, resultados administrativos, migración segura e idempotente. Pendiente probarlo con el despliegue real de Google Apps Script y Safari.
- Reversión GitHub: `induccion.html` SHA `e358bd7ecb68d32fcc13ceed39dac399ad769a63`, `aula-eco.html` SHA `78ac10ae789528e2605259bcd1ab7db2dd849dfe`, `sw.js` SHA `f4acd43676de1f7ed6ea182781a959fa6c3b8441`. Reversión Apps Script: Code.gs v0.1.25 e Index.html v0.1.23. Para revertir la estructura de Sheets, restaurar desde el respaldo si fuera necesario.


## V0.3.2 — avance secuencial del alumno (1 diciembre 2026)
- Los temas mostrados en \`induccion.html\` se ordenan por \`orden\` y solo se habilitan cuando se cumplen los requisitos académicos de los temas anteriores; los pendientes muestran 🔒 Bloqueado y no generan enlace de apertura.
- Para \`En línea\`: tema con examen queda completado al registrar \`resultado\` (el backend ya exige finalizar el video antes de aceptar una evaluación); tema con video y sin examen requiere \`progreso.completed\`. Temas que solo contienen materiales de consulta no bloquean la secuencia, porque todavía no tienen evidencia de conclusión.
- Para \`Presencial\`: solo se muestran evaluaciones; cada examen enviado desbloquea el siguiente. La asistencia continúa siendo evidencia independiente de la formación presencial, sin marcar videos falsamente.
- \`eco-bridge.js\` expone \`courseSequence(portal,progreso)\` y reutiliza los datos existentes para no introducir solicitudes de red ni hacer más lento el acceso.
- \`aula-eco.html\` y \`evaluacion-eco.html\` aplican la misma verificación de secuencia sobre el portal obtenido por sus consultas actuales, evitando que una URL directa salte el bloqueo visual. No se modificaron las evaluaciones ni el Apps Script.
- Pruebas automatizadas locales: inicio, examen anterior pendiente, video completado con examen pendiente, apertura progresiva presencial, materiales de solo lectura y apertura por URL. **Pendiente comprobación real en Safari y servidor**, y si se requiere seguridad no eludible mediante peticiones manuales a la API deberá incorporarse también la validación secuencial en el backend de Apps Script.
- Reversión: \`eco-bridge.js\` a blob \`cd54e41a7c4a547e4e07c163ceb79ed8c666a02d\` (versión anterior \`79dd58463c8a89f58841097b1b64717c319fb647\` si se desea retroceder hasta v0.2.7); \`induccion.html\` a \`86e468b6be4eca2e5ab8af9c052613da71544656\`; \`aula-eco.html\` a \`45a586d1f52eee96d110c0418d050ebbb4e32027\`; \`evaluacion-eco.html\` a \`e6837fa8f1f08e5f0edbdf5be0f2056f63e23b25\`; \`sw.js\` a \`61fcb8ff1fcfb86bb94ce1b57421543be439a7dd\`.


## v0.3.3 — aula optimizada para iPad, sin reacomodo al cargar YouTube (1 diciembre 2026)
- **Motivo:** capturas del iPad mostraban un reproductor negro de avatar con micrófono superpuesto; segundos después la interfaz lo sustituía por YouTube y movía el micrófono, provocando un salto visual.
- **Cambio HTML:** la raíz del aula arranca con clase \`unieco-lesson-mode\`, el reproductor HTML de avatar comienza oculto, el marco 16:9 de YouTube existe desde el primer render y muestra «Preparando video…» hasta que la API comunica \`onReady\`. El micrófono se ubica desde el HTML en \`lessonCallSlot\`, de modo que no se traslada en el primer \`showLessonView()\`. El texto de progreso tiene altura reservada.
- **Cambio CSS:** en iPad horizontal (ancho >= 940 px, orientación horizontal) el video ocupa aproximadamente 62% y la conversación 38%. En iPad vertical y pantallas angostas se apilan. Se eliminó la dependencia de hover/puntero fino para seleccionar el diseño, relevante cuando hay trackpad conectado. El contador \`--:--\` y mensajes duplicados del modo avatar se ocultan durante la reproducción de YouTube; siguen disponibles al cambiar de modo. Cabecera y márgenes compactados.
- **Errores:** si falla YouTube, el espacio del video se mantiene y el mensaje de error aparece en el mismo recuadro, sin mover los controles.
- **Sin cambios:** sesión del alumno, progreso y bloqueo de adelantar, API de YouTube, respuesta de instructor, micrófono, exámenes, administración y Google Apps Script. Se mantiene el mismo archivo de aula (no se crea otro).
- **QA:** se verificaron sintaxis del módulo JS, existencia única del micrófono y sus contenedores, su posición inicial fuera del video, diseño vertical/horizontal, preservación de llamadas de progreso/instructor y versión de PWA v033. **Pendiente** validación visual y funcional real en Safari iPad horizontal/vertical y reproductor YouTube.
- **Rollback:** restaurar \`aula-eco.html\` a blob \`31a983379a49ae24ea9e537b30725c907f267cc9\` y \`sw.js\` a blob \`4ca7f78373fbafb5cd2e9a622b054e6c1ab86391\`.


## V0.7.12 — evaluaciones presenciales sin orden obligatorio (5 diciembre 2026)
- **Presencial:** `courseSequence()` permite acceder a todos los temas con evaluación desde el inicio, independientemente del estado de los demás. Se conservan la detección de evaluaciones enviadas y la prevención de intentos repetidos.
- **En línea:** mantiene sin cambios la progresión secuencial y los requisitos de video/evaluación anteriores.
- Archivos modificados: `eco-bridge.js` y `sw.js` (renueva caché estática a `unieco-static-v0712`). No se modifican Apps Script, la base de datos, el aula audiovisual ni las evaluaciones.
- Pruebas locales: acceso presencial completo, bloqueo inicial en línea, desbloqueo del siguiente tema, persistencia de completados, acceso directo al examen y mantenimiento del bloqueo de reintentos. **Pendiente prueba de navegador real.**
- Reversión: restaurar `eco-bridge.js` al blob `ec931cc3114feef5d1a7bf5f075a45c7a9aefe46` y `sw.js` al blob `1285f10e006b9e67d7d56d815cc711f01d354162`.
