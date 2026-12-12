# Ventisca

Sitio de Ventisca ([ventisca.dev](https://ventisca.dev)), estudio de desarrollo web a medida de Bruno Martinez. La landing reúne servicios, perfil, proceso, proyectos reales, demos navegables, preguntas y contacto, en español (`/`) e inglés (`/en`). Next.js 16.2.4, React 19, TypeScript y Tailwind CSS 4.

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
| `/privacidad` y `/en/privacy` | Qué datos recibe el formulario y para qué |
| `/demos` | Redirección a `/#demos` |
| `/demos/gastronomia` | Brasa 27: carta y reserva de mesa simulada |
| `/demos/turnos` | Landing de reservas en dos rubros (Clínica Dental Albor y Filo Sur) con selector; `#clinica` o `#barberia` abren cada una |
| `/demos/viajes` | Andén Viajes: salidas, paquetes, carrito, checkout y backoffice simulados |
| `/demos/panel` | Tolva: panel de gestión de un tostador de café con datos de ejemplo |

Las demos son HTML propios en `public/demos-html/`, mostrados en un iframe bajo la barra de Ventisca. Son negocios ficticios: usan estado local y no reservan, cobran ni envían datos. `/demos/*` y `/demos-html/` llevan `noindex` y están excluidos en robots. Las demos están solo en español.

Los enlaces `/#proyecto-<id>` (por ejemplo `/#proyecto-beta-stroller`) abren el proyecto correspondiente.

## Dónde editar

- `content/es.ts` y `content/en.ts`: todos los textos de la landing, por idioma.
- `data/config.ts`: identidad, tecnologías, contacto (el número de WhatsApp vive solo en `whatsappNumber`) y precios "desde" (`null` no se publica).
- `data/projects.ts` y `public/images/`: proyectos y capturas reales. Solo pantallas públicas, nunca paneles de administración de clientes.
- `components/Landing.tsx`: orden de las secciones; `components/`: cada sección.
- `app/(site)`, `app/(en)` y `app/demos`: tres layouts raíz (español, inglés y demos). `app/global-not-found.tsx` es el 404 común.
- `app/(site)/actions.ts` y `lib/contact-form.ts`: envío del formulario por email.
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
```

## Derechos

© Bruno Martinez / Ventisca. Todos los derechos reservados. El código se publica para que se pueda ver; no se otorga permiso para copiar, modificar ni reutilizar el diseño, los textos, las imágenes, los logos ni las demos sin autorización escrita. Las capturas de proyectos pertenecen a sus clientes y se muestran con su conocimiento.
