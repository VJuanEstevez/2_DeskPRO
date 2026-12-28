# DeskPRO

Dashboard de productividad desarrollado con JavaScript vanilla y Vite.

## Demo

- Demo en vivo: <https://vjuanestevez.github.io/2_DeskPRO/>
- Desarrollo local: <http://localhost:5174/> al ejecutar `pnpm dev`.

## Features

- Panel modular con once aplicaciones: calendario, Pomodoro, clima, tareas, bloc de notas, reproductor, favoritos, contraseñas, tipografía, color y generador de textos.
- Widgets en vivo dentro de cada tarjeta del panel, con accesos directos a cada aplicación.
- Panel configurable de 2 × 2 a 4 × 4, con selección, ocultación y reordenación de aplicaciones.
- Calendario mensual con eventos por día, hora opcional y navegación por teclado.
- Pomodoro con fases de foco y descanso, alarma sonora, contador de sesiones y tiempo restante en el título de la pestaña.
- Clima con geolocalización o ciudad por defecto, resumen actual, previsión de siete días y consulta rápida de varias ciudades mediante Open-Meteo.
- Lista de tareas con filtros, bloc de notas con búsqueda y autoguardado, y favoritos con monogramas locales generados a partir del dominio (sin servicios de terceros).
- Reproductor de YouTube con cola, controles de reproducción y búsqueda de títulos mediante oEmbed.
- Generador de contraseñas con Web Crypto, longitud configurable, conjuntos de caracteres, exclusión de caracteres ambiguos y estimación de entropía.
- Laboratorio de tipografía con parejas de fuentes, tamaños, interlineado y exportación de variables CSS.
- Laboratorio de color con armonías, escala de neutros y comprobación de contraste WCAG AA.
- Generador de textos por temáticas con copia al portapapeles.
- Tema claro, oscuro o según el sistema, saludo personalizado, reloj y fecha.
- Aplicación web instalable (PWA) con manifest, iconos y service worker.
- Persistencia local mediante `localStorage`.

## Tech Stack

- HTML5 semántico.
- CSS nativo con nesting, variables CSS y medidas `rem`.
- JavaScript vanilla mediante módulos ESM.
- Vite como servidor de desarrollo y empaquetador.
- `localStorage` para la configuración y los datos de las aplicaciones.
- Web Crypto API para la generación segura de contraseñas.
- Open-Meteo para el clima.
- YouTube IFrame Player API y oEmbed para el reproductor.
- PWA: manifest, service worker y almacenamiento en caché.
- pnpm, oxlint, stylelint y oxfmt para el flujo de trabajo.

## Architecture

La aplicación es una SPA con rutas por hash y un registro central de aplicaciones.

```
src/
├─ index.html              Shell, ajustes y sprite de iconos SVG
├─ main.js                 Punto de entrada y registro del service worker
├─ modules/
│  ├─ registry.js          Catálogo de aplicaciones disponibles
│  ├─ router.js            Router por hash y montaje de vistas
│  ├─ dashboard.js         Panel con tarjetas y widgets en vivo
│  ├─ settings.js          Preferencias, tema y orden de aplicaciones
│  ├─ widgets.js           Versiones resumidas de cada aplicación
│  ├─ store.js             Persistencia namespaced en localStorage
│  ├─ apps/                Una vista por aplicación
│  ├─ api/                 Clima y YouTube
│  └─ data/                Ciudades, fuentes y temáticas de texto
├─ css/
│  ├─ global.css           Tokens, reset y componentes compartidos
│  ├─ layout.css           Cabecera, navegación y estructura
│  └─ apps/                Estilos específicos de cada aplicación
└─ public/                 Manifest, iconos y service worker
```

Cada aplicación exporta un objeto con `meta` y `render(root)`. El router limpia la vista anterior, monta la nueva y mueve el foco al encabezado. Los datos se guardan bajo el prefijo `deskpro:v1:` y los widgets se suscriben a los cambios para mantenerse sincronizados.

## Accessibility

- HTML semántico, landmarks y un enlace para saltar al contenido principal.
- Diálogos nativos (`<dialog>`) para ajustes y confirmaciones.
- Gestión del foco al cambiar de ruta y al abrir o cerrar diálogos.
- Región `aria-live` para anuncios y toasts.
- Navegación completa por teclado en el calendario y controles de formulario etiquetados.
- Foco visible, contraste WCAG AA y soporte de `prefers-reduced-motion`.
- Iconos SVG decorativos con `aria-hidden` y etiquetas accesibles en los botones.

## Testing

Actualmente no hay una suite de pruebas automatizadas. El control de calidad se apoya en:

```bash
pnpm check   # oxlint + stylelint + comprobación de formato
pnpm fix     # corrige lint y formato
```

La verificación manual cubre el cambio de tema, la persistencia tras recargar, la navegación por teclado del calendario, el temporizador en segundo plano, la geolocalización y la instalación como PWA.

## Performance

- Empaquetado con Vite y vistas cargadas bajo demanda mediante `import()` dinámico.
- Service worker con precarga del app shell y cachés separadas para recursos locales y externos.
- La API y el iframe de YouTube solo se cargan al pulsar reproducir (póster ligero), usando el dominio `youtube-nocookie.com`.
- El temporizador del Pomodoro se calcula con marcas de tiempo para no desincronizarse en pestañas en segundo plano.
- Consultas de clima con caché en memoria y descarte de respuestas obsoletas.
- Widgets que se destruyen y se vuelven a montar al cambiar la configuración, evitando listeners duplicados.
- La preferencia de tema se aplica antes del primer pintado para evitar parpadeos.

## Installation

Requiere Node.js y pnpm. La versión de pnpm está fijada en `package.json`.

```bash
pnpm install
pnpm dev
```

La app se sirve en <http://localhost:5174/>.

```bash
pnpm build     # genera dist/
pnpm deploy    # compila y publica dist/ en GitHub Pages
```

## Future improvements

- Sincronización opcional entre dispositivos.
- Notificaciones del navegador para eventos y fases del Pomodoro.
- Reordenación de aplicaciones mediante arrastrar y soltar.
- Exportación e importación de todos los datos del dashboard.
- Caché offline de la previsión meteorológica.
- Pruebas unitarias para el store, el router y el generador de contraseñas.
