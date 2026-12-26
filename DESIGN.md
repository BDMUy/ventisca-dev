---
name: Ventisca
description: Sitio de Ventisca, estudio de desarrollo web a medida de Bruno Martinez.
colors:
  tormenta: "#1b232e"
  tormenta-surface: "#262e38"
  tormenta-surface-2: "#353d47"
  nieve: "#f4f9fc"
  niebla: "#a3a9af"
  teal: "#2bb5a8"
  teal-deep: "#1d9a98"
  teal-text-light: "#197979"
  cyan: "#18aee5"
  link-dark: "#3dbbe9"
  link-light: "#1273a4"
  hielo: "#b8e4f3"
  border-dark: "#7f858d"
  bg-light: "#eef2f6"
  surface-light: "#ffffff"
  surface-2-light: "#d9f0f8"
  muted-light: "#636a72"
  footer: "#141a22"
typography:
  display:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontWeight: 700
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lg:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.25rem"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.08em"
  control:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
rounded:
  square: "0"
  field: "4px"
  capture: "8px"
  phone: "16px"
spacing:
  gutter: "1.25rem / 2rem / 3rem"
  section: "4rem / 6rem / 8rem"
  container: "75rem"
components:
  button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.tormenta}"
    rounded: "{rounded.square}"
  button-secondary:
    textColor: "{colors.nieve}"
    rounded: "{rounded.square}"
  card:
    backgroundColor: "{colors.tormenta-surface}"
    rounded: "{rounded.square}"
  badge-solid:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.tormenta}"
  field:
    rounded: "{rounded.field}"
---

# Design System: Ventisca

## Overview

**Creative North Star: "Webs que se mueven."**

Ventisca es el estudio de desarrollo web a medida de Bruno Martinez. La identidad sale del manual de marca de Ventisca (fuera de este repositorio): neobrutalismo frío, tormenta y nieve, acentos teal y cyan, bordes gruesos y sombras duras sin desenfoque. El viento aparece en el movimiento (entradas que llegan desde un costado con la curva "viento") y en un único degradé de marca por pantalla, nunca como ilustración literal.

Los tokens viven en `brand/tokens.css` (variables `--vt-*` como canales RGB) y `brand/ventisca-theme.css` (tema de Tailwind v4, variantes `dark`/`light`, sombras duras, escala tipográfica y animación `gust-in`). Los componentes compartidos de la landing están en `app/site.css`. La composición de la landing vive en `.impeccable/surface-brief.md`.

**Key Characteristics:**

- Modo oscuro (tormenta) como principal; claro como alternativa elegida por el visitante.
- Montserrat para títulos, Archivo para lectura, JetBrains Mono para etiquetas y numeración.
- Bordes de 2–3px en color de texto y sombras duras desplazadas (4, 8 y 14px; 12px al levantar una tarjeta).
- Esquinas rectas; radios solo en campos y en la notebook y el teléfono que enmarcan las capturas.
- Capturas reales de proyectos y demos navegables de negocios ficticios.

## Colors

Los componentes usan los roles semánticos (`bg`, `surface`, `surface-2`, `fg`, `fg-muted`, `primary`, `accent`, `accent-text`, `link`, `border`, `ring`, `shadow`, `highlight`) a través de Tailwind (`bg-surface`, `text-fg-muted`, `border-fg`…). No fijar hex en componentes que cambian de tema.

- **Tormenta** (`#1b232e`): fondo oscuro, texto del modo claro y texto sobre teal. También es el `theme-color` oscuro.
- **Nieve** (`#f4f9fc`): texto principal en oscuro.
- **Teal** (`#2bb5a8`): acción primaria, sombra dura en oscuro, subrayados de estado y la insignia sólida. En claro, el texto de acento baja a `#197979` para contraste.
- **Cyan** (`#18aee5`): sombra de acento del botón primario y extremo del degradé.
- **Link/ring** (`#3dbbe9` en oscuro, `#1273a4` en claro): enlaces y anillo de foco.
- **Hielo** (`#b8e4f3`): selección de texto.
- **Degradé de marca** (`#1d9a98 → #18aee5`): solo logo, línea inferior del hero y subrayado del titular. Uno por pantalla.

Nunca texto blanco sobre teal o cyan: sobre esos fondos el texto es tormenta. El pie es siempre oscuro (`#141a22`) en ambos temas.

### Tema

El tema por defecto es oscuro. `components/RootShell.tsx` inyecta un script (`lib/theme.ts`) que, si `localStorage["vt-theme"] === "light"`, agrega la clase `light` y `data-theme="light"` a `<html>` antes de pintar y actualiza `theme-color` a `#eef2f6`. No se sigue la preferencia del sistema. `lib/theme.ts` y `components/ThemeToggle.tsx` aplican el cambio con un único fundido de View Transitions (200ms), sincronizan entre pestañas y desactivan transiciones durante el cambio (`.theme-switching`). Las demos siguen leyendo `data-theme`.

## Typography

- **Display / h1–h6:** Montserrat 800 y 700 (`text-display`, `text-h1`…`text-h6`). Titulares en caja mixta, cortos, con punto final cuando son frase ("Webs que se mueven.").
- **Body:** Archivo 400; `text-body-lg` (1.25rem) para bajadas. Textos largos limitados a ~65ch.
- **Label:** JetBrains Mono 500, mayúsculas espaciadas, para kickers numerados ("02 · Servicios"), contadores e insignias. Se carga sin precarga: en la primera pantalla solo la usa el kicker.
- **Controles:** Archivo 600 a 0.9375rem.

### Numeración

Los números dicen algo en tres lugares y en ninguno más: las secciones (01–08, iguales en el rótulo y en el menú móvil), los cuatro pasos de Proceso y el contador del visor ("2 / 5"). Las tarjetas de servicios, los datos de Sobre mí, las pruebas del hero y el selector de proyectos no llevan número. En el caso Beta Stroller se numeran los cuatro pasos de una reserva, porque son una secuencia real. El orden y el número salen de `lib/sections.ts`: la landing, el menú y el pie leen esa lista, así que mover una sección es cambiar una línea. Un rótulo sin número (`Kicker`) solo encabeza una lista dentro de una sección ("Qué gana el negocio", "Tecnologías").

## Layout

Contenedor `max-w-site` (75rem) con gutter 1.25rem / 2rem / 3rem (móvil, ≥768px, ≥1024px) y separación de secciones 4rem / 6rem / 8rem. `SectionHead` compone número, título y bajada opcional en una grilla de 12 columnas (título en 7 cuando hay bajada). Las bandas alternas (Proyectos y Proceso) usan `bg-surface` con bordes de 3px arriba y abajo; las tarjetas que van encima usan `bg-bg` para separarse. El orden es Hero, Servicios, Proyectos, Sobre mí, Proceso, Demos, Preguntas y Contacto: la prueba va antes que la presentación. `[id]` lleva `scroll-margin-top: 6rem` para la cabecera fija.

### Páginas internas

Servicios y caso comparten marco con la landing (`SiteFrame`) y encabezado (`PageHead`): ruta "Inicio / nombre" con el estilo del kicker, titular `text-h1`, bajada, botón de contacto y, a la derecha, datos (servicios) o captura (caso). No llevan números de sección: no hay un orden que seguir. El menú marca la sección de la landing a la que pertenecen. "Qué incluye" es una lista con filetes, no tarjetas: la sombra dura sigue reservada a lo que se puede tocar. La comparación "conviene / alcanza con" es una caja partida al medio, con el mismo peso para las dos opciones.

### Imágenes al compartir

1200×630 en `public/og/`, generadas por `scripts/og-images.mjs`: tormenta con líneas de flujo, logo (con el rótulo traducido en inglés), titular, etiqueta en JetBrains Mono, `ventisca.dev` en caja con sombra dura y barra de degradé al pie. Las de servicios, caso y demos suman la captura en un marco que sale por la derecha.

## Elevation & Depth

La profundidad es dura: `shadow-hard-sm` (4px), `shadow-hard` (8px), `shadow-hard-lg` (14px), `shadow-hard-accent` (cyan) y `shadow-hard-pressed` (2px) — siempre sin desenfoque. Los elementos con radio grande (notebook y teléfono) no llevan sombra dura. El overlay del visor y el menú móvil cubren la pantalla en lugar de flotar.

### Textura

Única textura del sitio: **líneas de flujo** tipo isobaras (`components/FlowLines.tsx`, server component sin JS). Las curvas se calculan en `lib/flow-lines.ts` y se sirven una sola vez desde `/lineas.svg`; el HTML solo las referencia con `<use>`. Doce trazos de 1px en `fg/16%` más una capa de fondo punteada en `fg/15%` (oculta bajo 640px), en una capa fija detrás de todo. Solo se ven sobre `bg`: las bandas de superficie, las tarjetas y el pie las tapan, y el ritmo sale de esa alternancia. Derivan hacia la derecha (110s y 170s por tile) mientras el hero está en pantalla, se asientan del 100% al 65% de opacidad durante el primer viewport de scroll y responden al cursor con dos capas de parallax (±12px / ±5px). Son abstractas: nunca como ilustración, nunca sobre tarjetas, nunca más visibles que esto.

### Motion

`ease-viento` (`cubic-bezier(0.22,1,0.36,1)`), 120 / 200 / 320 / 600ms. Con `prefers-reduced-motion` todo queda quieto y visible (las duraciones van a 0 y no hay parallax).

- **Hero (CSS puro, anda sin JS):** cada palabra del titular sube desde su propia máscara (70ms entre palabras), el subrayado teal se dibuja de izquierda a derecha y el resto entra con `hero-in` escalonado. Todo termina antes de 1s.
- **Entradas bajo el pliegue** (`PortfolioMotion`, WAAPI, una vez, 70ms entre hermanos; el contenido arriba del pliegue nunca se oculta). Lo que espera su entrada lleva `data-reveal-pending` y queda oculto desde el principio, para que no asome y vuelva a entrar; sin JavaScript, al imprimir o con el foco adentro, se ve: `data-reveal` llega desde -32px; `data-reveal="mask"` (h2 de `SectionHead`) es un barrido de izquierda a derecha; `data-reveal="card"` llega y después la sombra dura "se estampa". Recibir foco cancela la entrada.
- **Scroll:** la línea de Proceso se llena y cada paso se enciende (teal + sombra cian) cuando la línea lo alcanza (`ProcessTrack`); en una columna, cuando cruza el 70% de la pantalla. Parallax leve con `animation-timeline` (mejora progresiva): las imágenes de demos y el retrato se desplazan dentro de su marco.
- **Microinteracciones:** `.card-lift` (sube 4px y la sombra pasa a 12px; al presionar baja como tecla) en las demos; íconos y flechas reaccionan al hover. `[data-magnetic]` en los CTA principales sigue al puntero hasta 6px (propiedad `translate`, solo puntero fino).

## Shapes

Todo es recto salvo los campos (4px) y la notebook y el teléfono que enmarcan las capturas. Bordes de 3px en tarjetas, cabecera y bandas; 2px en botones, insignias y campos.

## Components

### Buttons and links

- `.btn-primary`: fondo teal, texto tormenta, borde de 2px y sombra cyan. Al hover sube 2px y crece la sombra; al presionar baja y la sombra se reduce. Es la única acción primaria por bloque: "Contame tu idea" (`contactCta` del diccionario) o "Escribime por WhatsApp".
- `.btn-secondary`: contorno de 2px sobre transparente ("Ver sitio en vivo", "Ver la demo").
- `.btn-ghost` y `.text-link`: acciones secundarias con subrayado.
- Foco visible: contorno de 3px `ring` con 3px de separación en todos los controles.

### Cards, badges and pills

`.card` es superficie + borde de 3px + `shadow-hard`. `.badge` es mono en mayúsculas con borde; `.badge-solid` en teal identifica DEMO y estados destacados. `.tag` (recta, mono, borde de 2px y sombra dura de 3px) lista el stack y las integraciones en "Sobre mí".

### Projects and galleries

Selector de proyectos como tarjetas con `aria-pressed` y enlaces hash `#proyecto-<id>`. Cada proyecto muestra su estado ("Publicado" en teal sólido, "En construcción" o "Proyecto propio" con contorno; `projectStageLabel` en `data/projects.ts`) y el enlace "Ver sitio en vivo" aparece solo si está publicado. La galería va dentro de una notebook dibujada con CSS, con el teléfono al costado cuando hay captura de celular, flechas, gesto horizontal y pestañas con el nombre de cada pantalla. Las demás pantallas se cargan después de la primera, para que cambiar no muestre un hueco. En el visor, el celular muestra la captura más alta que ancha la pantalla y se desplaza hacia los costados; en computadora entra completa. Beta Stroller muestra solo pantallas públicas.

### Inputs and fields

`.field` con borde de 2px, radio 4px y foco con ring. Un campo con error lleva borde y mensaje en `error` con ícono, y recibe el foco al enviar. La intención de contacto usa radios nativos dentro de tarjetas `.choice` que se marcan con `:has(:checked)`. En celular los campos usan 16px.

### Navigation

Cabecera fija con borde inferior de 3px y desenfoque en una capa de fondo separada (para que el menú móvil fijo se ubique respecto a la ventana). Logo `logo-ventisca.svg` en oscuro y `logo-ventisca-claro.svg` en claro. Enlaces Servicios, Proyectos, Sobre mí, Proceso, Demos, Preguntas y botón "Contacto" (sin cortes de línea; separación menor bajo 1280px); la sección activa lleva subrayado teal de 3px y `aria-current`. Menú móvil a pantalla completa con el número de cada sección (02–08), con bloqueo de scroll y cierre con Escape. El CTA móvil fijo aparece cuando el CTA del hero sale de pantalla y se oculta en contacto o al escribir.

### Preguntas

Acordeón nativo (`<details name="faq">`): se abre de a una, funciona sin JavaScript y el buscador del navegador encuentra el texto cerrado.

### Demo chrome

La barra `.vt-bar` de `components/demos/DemoChrome.tsx` identifica "Demo de Ventisca", el rubro del negocio ficticio, vuelve al sitio y ofrece "Quiero una web así" hacia WhatsApp. Es tormenta con borde teal de 3px en ambos temas. Cada negocio ficticio conserva sus variables `--d-*`, tipografía y radios en `app/demos/demos.css`; la estética Ventisca no entra al contenido de las demos. Los estilos de la landing (`app/site.css`) se cargan solo desde los layouts de `app/(site)`, `app/(en)` y `app/global-not-found.tsx`.

## Do's and Don'ts

### Do:

- **Do** usar los roles `--vt-*` y las utilidades del tema en lugar de hex sueltos.
- **Do** mantener una sola acción primaria teal por bloque y texto tormenta sobre teal/cyan.
- **Do** usar capturas reales y rotular negocios ficticios, proyectos propios y trabajo de cliente.
- **Do** mostrar foco y estados de selección con algo más que color (subrayado, `aria-pressed`, texto).

### Don't:

- **Don't** usar sombras con desenfoque, glassmorphism decorativo o radios grandes en tarjetas.
- **Don't** poner más de un degradé de marca por pantalla ni usarlo como fondo de bloques.
- **Don't** dibujar copos, ráfagas o ilustraciones literales de viento. Las líneas de flujo de fondo son la única excepción abstracta.
- **Don't** agregar movimiento permanente fuera de las líneas de fondo ni animaciones que no respeten `prefers-reduced-motion`.
- **Don't** mostrar el panel admin de Beta Stroller ni datos reales en mockups.
- **Don't** inventar testimonios, métricas o un equipo detrás de Bruno.
