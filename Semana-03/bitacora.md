Bitácora — Semana 3 (Semana-03)

En la tercera semana el salto de LEXAUDIT fue de maqueta estática y prompt aislado a una aplicación web estructurada en torno a habeas data y la Ley 1581 de 2012 en Colombia. Dejé atrás la idea de depender solo de un archivo HTML suelto para armar una base con rutas, endpoints de servidor, selección de modelos y pruebas automatizadas, sin perder el rastro de lo que construí al inicio.
Qué contiene

    Raíz de la semana: Semana-03/README.md

    Carpeta del proyecto: Semana-03/lexaudit/

        src/routes/ (chat principal y ruta del prototipo original)

        src/lib/ai/ (transporte y configuración de modelos IA)

        src/components/ (interfaz y componentes reutilizables)

        src/legacy/ (versión HTML/CSS original sin JavaScript)

        docs/ (AUDITORIA.md, Prompt_LEXAUDIT.md y documentación interna)

        public/ (recursos públicos)

        package.json (dependencias y scripts con Vite, ESLint, Vitest y Prettier)

Qué se hizo

Migré el enfoque conversacional de LEXAUDIT hacia un flujo conectado a Lovable AI con endpoints dedicados (/api/chat y /api/models), conservé el prototipo original en /prototipo respaldado por src/legacy/, incorporé avisos fijos de privacidad y limitación jurídica, y configuré el proyecto para trabajar con Node.js 20+ (npm o Bun), pruebas con Vitest, lint con ESLint y formato con Prettier.
Decisiones y por qué

    Mover la integración con Lovable AI al servidor y exponer /api/chat y /api/models: Quería evitar que LOVABLE_API_KEY quedara expuesta en el navegador y centralizar el catálogo de modelos permitidos en un punto controlado antes de responder al cliente.

    Conservar la versión HTML/CSS original en src/legacy/ y montarla en /prototipo: Decidí no borrar el prototipo inicial para mantener una referencia visual directa de dónde nació el proyecto y poder mostrar el contraste entre la maqueta estática y la experiencia con IA.

    Separar src/routes/, src/lib/ai/ y src/components/: Busqué desacoplar el enrutamiento, el transporte/configuración de modelos y la UI reutilizable, de modo que cambiar un modelo o ajustar un componente no obligara a reescribir toda la aplicación.

    Consolidar AUDITORIA.md y Prompt_LEXAUDIT.md dentro de lexaudit/docs/: Preferí mantener la auditoría técnica y el prompt maestro pegados al código de esta semana para que la documentación evolucionara junto con la implementación.

    Incluir ESLint, Vitest y Prettier desde package.json: Al sumar rutas y lógica de modelos, necesitaba un piso mínimo de verificación automática (pruebas de rutas y configuración, análisis estático y estilo uniforme) en vez de validar todo a ojo.

    Reforzar avisos permanentes de privacidad, no vinculación jurídica y alcance educativo: Como el tema toca datos sensibles, derechos ARCO y reclamos bajo la Ley 1581 de 2012, quise dejar explícito desde el producto y el README que no es asesoría vinculante ni acredita cumplimiento integral.