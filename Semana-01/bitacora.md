Bitácora Personal de Desarrollo — LEXAUDIT

Semana 1 (Semana-01)

Hoy, mirando hacia atrás el arranque de LEXAUDIT, me doy cuenta de que la prioridad de esta primera semana no era tener un producto terminado ni pulido hasta el último detalle, sino construir un esqueleto coherente donde convivieran la idea, la interfaz y la instrucción del asistente.

Inventario y estructura que dejé armada

Raíz de la semana: Semana-01/README.md

Carpeta del producto: Semana-01/lexaudit-chat/

index.html (estructura/interfaz base del chat)

styles.css (hoja de estilos de la primera versión)

Prompt_LEXAUDIT (especificación o prompt inicial del asistente)

assets/lexaudit-logo.png (identidad visual base)

Qué hice y cómo lo trabajé

Arranqué definiendo el contenedor del proyecto bajo lexaudit-chat/ para que todo lo ejecutable o visible del chat viviera junto, mientras dejaba README.md un nivel arriba como carta de presentación de la semana. En paralelo, asumí que un asistente orientado a revisión/auditoría legal necesita tanto una cara reconocible (lexaudit-logo.png en assets/) como un contrato claro de comportamiento (Prompt_LEXAUDIT), no solo un HTML suelto.

Decisiones, trade-offs y por qué

Separar README.md de lexaudit-chat/: Quería evitar que quien abriera la entrega se perdiera entre marcado y estilos antes de entender qué resuelve el prototipo. El trade-off fue tener un salto extra de carpetas al navegar el paquete, pero a cambio la lectura inicial quedó limpia y ordenada.

Sacar Prompt_LEXAUDIT a un archivo propio: Meter instrucciones largas dentro del HTML o mezclarlas con notas del repositorio suele volver opaco qué está pidiendo realmente el modelo. Dejarlo aparte me dio un punto único para iterar reglas, tono y criterios sin ensuciar la maquetación.

Crear assets/lexaudit-logo.png desde el día uno: Preferí anclar la identidad visual temprano en vez de usar un marcador de posición temporal, para que la maqueta ya se sintiera como producto real y no como un borrador descartable. Además, centralizar el recurso en assets/ dejaba listo el terreno para reutilizarlo o reemplazarlo sin tocar la estructura principal.

No abrir todavía una carpeta o documento de auditoría formal: En esta fase me importaba más validar el arranque, la separación de responsabilidades y la composición base que burocratizar el cierre con documentos extra.

Cierre de la Semana 1

Cerré el primer corte con una base modular y fácil de entender: documentación por fuera, aplicación por dentro, prompt aislado e identidad visual definida.