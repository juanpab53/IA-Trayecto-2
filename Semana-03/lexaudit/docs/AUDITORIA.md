# LEXAUDIT — Auditoría técnica preliminar

Fecha: 24 de noviembre de 2026.

## Cambios
- Se conservan HTML/CSS, logotipo, estados y consultas originales (ocho), con siete escenarios adicionales. La consulta de mora se delimita a obligaciones civiles/comerciales para no confundirla con salarios.
- Se eliminan las fuentes remotas y el enlace de correo ficticio. Se usan fuentes del sistema.
- Avisos explícitos sobre privacidad, simulación, fuentes y revisión humana.
- CSP mediante meta: limita recursos a los locales autorizados y prohíbe conexiones, scripts y envío de formularios. No sustituye una configuración de seguridad del servidor.

## Pruebas realizadas
| Comprobación | Resultado |
|---|---|
| Identificadores HTML únicos y etiquetas con destino válido | Aprobada |
| 17 estados: bienvenida, menú y 15 consultas | Aprobada (estructura) |
| 15 consultas con selector CSS, opción de menú y enlace de retorno | Aprobada (estructura) |
| Ausencia de scripts, iframes, correo activo y recursos remotos declarados | Aprobada (estructura) |
| Entrada libre y botón de envío deshabilitados | Aprobada (estructura) |
| Renderizado y navegación en navegador de escritorio y móvil | Pendiente: navegador del entorno bloqueó la navegación local |
| Tráfico de red observado en ejecución | Pendiente por el mismo bloqueo |
| Pruebas del LLM de la etapa 4 | No aplicables al prototipo sin LLM |

## Trazabilidad
ET-01/02: avisos y escenario de privacidad; ET-03/04/10: escenario de consentimiento y CSP; ET-05: comparación de casos equivalentes; ET-06/07: fundamentos y caso de referencia inexistente; ET-08: revisión humana ilustrativa; ET-09: aviso de simulación y escenario de transparencia; ET-11: escenario de habeas data; ET-12: reconocimiento de limitaciones (corrección dinámica de errores pendiente de una futura IA).

Los escenarios son demostraciones estáticas y no constituyen pruebas de comportamiento de un modelo. No se certifica cumplimiento integral de la Ley 1581. Se requiere revisión del alojamiento, registros, proveedores, flujos de datos y mecanismos reales antes de un despliegue funcional. No se realizó revisión exhaustiva de todas las respuestas jurídicas originales.

## Fuentes de referencia
- Ley 1581 de 2012: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981
- Circular Externa 002 de 2024 SIC: https://sedeelectronica.sic.gov.co/transparencia/normativa/circular-externa-2-de-2024-de-la-superintendencia-de-industria-y-comercio-lineamientos-sobre-el-tratamiento-de-datos
- Corte Constitucional, T-323 de 2024: https://www.corteconstitucional.gov.co/relatoria/2024/T-323-24.htm (referencia para supervisión humana, no obligación directa del prototipo).
