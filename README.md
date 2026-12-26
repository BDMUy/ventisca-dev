# Ventisca

Sitio de Ventisca ([ventisca.dev](https://ventisca.dev)), estudio de desarrollo web a medida de Bruno Martinez. La landing reúne servicios, proyectos reales, perfil, proceso, demos navegables, preguntas y contacto, en español (`/`) e inglés (`/en`). Next.js 16, React 19, TypeScript y Tailwind CSS 4.

## Desarrollo

Usar Node.js 22.18 o posterior: los tests importan TypeScript directamente mediante el soporte nativo de Node. Instalar dependencias con el lockfile y ejecutar:

```sh
npm ci
npm run dev
```

Abrir [localhost:3000](http://localhost:3000). Para una ejecución de producción local:

```sh
npm run build
npm start
```

El build descarga Montserrat, Archivo y JetBrains Mono mediante `next/font/google`; requiere acceso a Google Fonts.

El formulario por email necesita las variables de [.env.example](.env.example) (Resend). Sin ellas el formulario responde con un error y ofrece WhatsApp; el resto del sitio funciona igual.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` y `/en` | Landing en español e inglés |
| `/tiendas-y-reservas-online`, `/paginas-web-institucionales`, `/sistemas-a-medida` | Una página por servicio (en inglés: `/en/online-stores-and-bookings`, `/en/business-websites`, `/en/custom-systems`) |
| `/proyectos/beta-stroller` y `/en/projects/beta-stroller` | Caso real completo |
| `/privacidad` y `/en/privacy` | Qué datos recibe el formulario y para qué |
| `/demos` | Redirección a `/#demos` |
| `/demos/gastronomia` | Brasa 27: carta y reserva de mesa simulada |
| `/demos/turnos` | Landing de reservas en dos rubros (Clínica Dental Albor y Filo Sur) con selector; `#clinica` o `#barberia` abren cada una |
| `/demos/viajes` | Andén Viajes: salidas, paquetes, carrito, checkout y backoffice simulados |
| `/demos/panel` | Tolva: panel de gestión de un tostador de café con datos de ejemplo |

Las demos son HTML propios en `public/demos-html/`, mostrados en un iframe bajo la barra de Ventisca. Son negocios ficticios: usan estado local y no reservan, cobran ni envían datos. `/demos/*` y `/demos-html/` llevan `noindex`; robots no los bloquea para que los buscadores puedan leerlo. Las demos están solo en español.

Los enlaces `/#proyecto-<id>` (por ejemplo `/#proyecto-beta-stroller`) abren el proyecto correspondiente.

## Dónde editar

- `content/es.ts` y `content/en.ts`: todos los textos de la landing, por idioma.
- `content/pages/`: textos de las páginas de servicios y del caso; `lib/pages.ts`: sus direcciones en cada idioma (las leen el menú, el pie, el sitemap y las pruebas).
- `lib/site-metadata.ts` y `lib/structured-data.ts`: título, descripción, canonical, hreflang, datos para compartir y JSON-LD de cada página.
- `public/og/`: imágenes al compartir. Se generan con `node scripts/og-images.mjs` a partir de los textos y las capturas; correrlo si cambia un título `share`, el lema o una captura.
- `lib/attribution.ts` y `components/ConversionTracking.tsx`: de qué sitio o campaña (`utm_source`, `utm_medium`, `utm_campaign`) llega cada consulta.
- `data/config.ts`: identidad, tecnologías, contacto (el número de WhatsApp vive solo en `whatsappNumber`) y precios estimados (`estimates`; los textos los usan como `{tienda}`).
- `data/projects.ts` y `public/images/`: proyectos y capturas reales. Solo pantallas públicas, nunca paneles de administración de clientes.
- `lib/sections.ts`: orden y número de las secciones (landing, menú y pie); `components/`: cada sección.
- `app/(site)`, `app/(en)` y `app/demos`: tres layouts raíz (español, inglés y demos). `app/global-not-found.tsx` es el 404 común.
- `app/(site)/actions.ts`, `lib/contact-form.ts` y `lib/rate-limit.ts`: envío del formulario por email, validación y límite de envíos.
- `data/demos.ts` y `components/demos/`: barra y marco de las demos.
- `brand/`: tokens de Ventisca copiados del manual de marca.
- `DESIGN.md`: sistema visual; `PRODUCT.md`: hechos del negocio y límites del producto.

Antes de modificar convenciones de Next.js, consultar la guía aplicable en `node_modules/next/dist/docs/`, como exige `AGENTS.md`.

## Verificación

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

`test:e2e` corre Playwright sobre el build de producción, con el Chrome ya instalado y Resend simulado (no envía correos): formulario, medición, accesibilidad en ambos temas, títulos y datos para buscadores de todas las páginas, enlaces internos, orden de secciones, visor y demos. `.github/workflows/ci.yml` corre todo lo anterior en cada push a `main` y en cada pull request.

## Derechos

© Bruno Martinez / Ventisca. Todos los derechos reservados. El código se publica para que se pueda ver; no se otorga permiso para copiar, modificar ni reutilizar el diseño, los textos, las imágenes, los logos ni las demos sin autorización escrita. Las capturas de proyectos pertenecen a sus clientes y se muestran con su conocimiento.
