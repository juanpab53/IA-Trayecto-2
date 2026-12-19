# Semana 03 - LEXAUDIT

LEXAUDIT es un prototipo de asistente jurídico sobre protección de datos personales en Colombia, enfocado en habeas data y la Ley 1581 de 2012. El proyecto combina una experiencia conversacional con Lovable AI y conserva el prototipo original, construido con HTML y CSS sin JavaScript.

## Contenido del proyecto

```text
Semana-03/
├── README.md
└── lexaudit/
    ├── src/
    │   ├── routes/          # Chat principal y prototipo original
    │   ├── lib/ai/          # Transporte y configuración de modelos IA
    │   ├── components/      # Interfaz y componentes reutilizables
    │   └── legacy/          # Versión HTML/CSS original
    ├── docs/                # Auditoría y prompt maestro
    ├── public/              # Recursos públicos
    └── package.json
```

## Características

- Conversación sobre derechos ARCO, autorización, datos sensibles y reclamos.
- Integración con Lovable AI desde el servidor; las credenciales no se exponen al navegador.
- Avisos permanentes de privacidad y limitaciones jurídicas.
- Selección entre los modelos disponibles en la puerta de enlace configurada.
- Ruta `/prototipo` con la demostración original basada en HTML y CSS.
- Pruebas automatizadas para rutas y configuración de modelos.

## Requisitos

- Node.js 20 o superior.
- npm o Bun.
- Una clave `LOVABLE_API_KEY` disponible en las variables de entorno del proyecto.

## Instalación y ejecución

Desde la raíz de la semana:

```bash
cd lexaudit
npm install
npm run dev
```

La aplicación estará disponible en la dirección que muestre Vite, normalmente `http://localhost:5173`.

También puede ejecutarse con Bun:

```bash
cd lexaudit
bun install
bun run dev
```

## Scripts disponibles

```bash
npm run dev       # Servidor de desarrollo
npm run build     # Compilación de producción
npm run preview   # Vista previa de la compilación
npm run lint      # Análisis estático con ESLint
npm run test      # Ejecución de pruebas con Vitest
npm run format    # Formateo con Prettier
```

## Rutas principales

- `/`: asistente conversacional conectado a Lovable AI.
- `/prototipo`: versión original estática en HTML y CSS.
- `/api/chat`: endpoint servidor que procesa las conversaciones.
- `/api/models`: catálogo de modelos permitidos.

## Seguridad y privacidad

No introduzca datos personales, sensibles, secretos o información confidencial en las consultas. Las respuestas son orientativas, pueden contener errores y no sustituyen el concepto de un abogado.

La aplicación no debe presentar las respuestas de la IA como asesoría jurídica vinculante. Antes de publicar una versión funcional deben revisarse el alojamiento, los registros, los proveedores, el tratamiento de datos y los mecanismos de derechos del titular.

## Documentación

- [Auditoría técnica](lexaudit/docs/AUDITORIA.md)
- [Prompt maestro](lexaudit/docs/Prompt_LEXAUDIT.md)
- [Documentación interna](lexaudit/README.md)

## Aviso legal

Este repositorio corresponde a un ejercicio educativo y un prototipo frontend. No acredita cumplimiento integral de la Ley 1581 de 2012 ni certifica que una aplicación real proteja adecuadamente datos personales.
