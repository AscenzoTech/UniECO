# UniECO — integración Mentori V0.4.0 (rama de pruebas)
- Base: main 9cf0009f5d6c7db275ca1a64a61319d477ce0b2c. No fusionar/publicar hasta validar en navegador y Apps Script.
- Nuevo adaptador Mentori separado de UNE: sesión y backend independientes.
- Se reutiliza evaluacion-eco.html y el diseño de UniECO; temario Mentori muestra todos los módulos, incluso bloqueados. Inducción conserva su propio motor y política de un intento.
- El servidor Mentori aplica 90%, retroalimentación, pertenencia al expediente e idempotencia. No hay banco de preguntas, nóminas ni respuestas correctas en el repositorio.
- Requiere Code.gs V0.4.0 (proporcionado aparte al propietario) en implementación de pruebas. Conservar el portal anterior como alternativa.
- Pruebas de aceptación: login de mentí vigente con y sin exámenes, identidad, módulos bloqueados, no acceso por URL directa a examen ajeno, respuesta aprobada/reprobada, retroalimentación, reintento, doble envío, teléfono Safari/Android y regresión de Inducción.
- Siguiente etapa: relacionar cada video con plantilla y módulo verificados; no bloquear exámenes existentes por ausencia de video. El aula audiovisual común aún no se modifica. ECO-Realtime debe aceptar y verificar explícitamente sesiones Mentori, contexto de módulo y presupuesto; no reutilizar credenciales de Inducción. No activar avatar hasta comprobar micrófono y autorización en ambas rutas.
- Autenticación actual por nómina es débil; antes de uso institucional reforzar identidad y revisar transporte POST/JSONP. No almacenar datos personales en caché estática.
