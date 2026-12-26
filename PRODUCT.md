# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Emprendimientos, pymes y startups, sobre todo en Uruguay: restaurantes, clínicas, estudios, comercios, alquileres, academias. Llegan desde Instagram, Google o el boca a boca, casi siempre desde el celular, evaluando si contratar a alguien para su web. No son técnicos: necesitan entender rápido qué se les ofrece y confiar antes de escribir.

También equipos y empresas que evalúan a Bruno para una colaboración o contratación profesional. Pueden explorar los mismos proyectos y elegir esa intención en el contacto.

## Product Purpose

Sitio de **Ventisca**, el estudio de desarrollo web a medida de **Bruno Martinez** (antes Mate Code). Un mismo sitio reúne servicios, proceso, proyectos, demos, perfil y contacto. El sitio existe para convertir una visita en una consulta por WhatsApp: demostrar criterio y oficio, explicar la oferta (webs, tiendas, reservas, sistemas a medida) y bajar dudas. El éxito se mide en consultas calificadas iniciadas desde el sitio.

## Positioning

Lo que un estudio web vecino no podría copiar con honestidad:

- **El sitio es la prueba.** La calidad del propio portfolio y las capturas reales de proyectos entregados son la demostración. Nada de mockups genéricos ni imágenes de stock.
- **Entregables claros.** El cliente recibe accesos administrativos al dominio, alojamiento, base de datos y servicios conectados. El mantenimiento es opcional y el código fuente se cotiza aparte; se distinguen estas entregas desde la propuesta.
- **Rango completo.** Una sola persona cubre desde una web institucional simple hasta sistemas a medida con usuarios, paneles y datos en tiempo real — sin derivar el trabajo complejo a terceros.

## Operating Context

- El primer contacto y la conversión ocurren por **WhatsApp**; el sitio es el paso previo que califica la consulta.
- La mayoría de las visitas llega desde el **celular**, vía Instagram, Google o boca a boca.
- Evaluación típica: un dueño no técnico compara opciones en pocos minutos antes de decidir si escribe.
- Idioma: español casi neutro con toque rioplatense (es-UY) e inglés en `/en`.
- Entrega: proyecto publicado y funcionando; mantenimiento mensual opcional.

## Capabilities and Constraints

Oferta: cuatro líneas de capacidad. Los textos viven en `content/es.ts` y `content/en.ts` y la interfaz las muestra en `components/Services.tsx` como «Tiendas y reservas online», «Webs institucionales», «Sistemas a medida» y «Páginas para campañas», cada una con un enlace a una prueba real o demo. Las tres primeras tienen además su propia página (`content/pages/`, rutas en `lib/pages.ts`), con qué incluye, para quién conviene y para quién alcanza con otra cosa, y sus preguntas:

- **Vendé o reservá online** (e-commerce): catálogo, reservas por fecha, pagos (Stripe, PayPal, Mercado Pago), panel de administración, comprobantes.
- **Mostrá confianza** (web corporativa/institucional): sitio responsive, SEO básico, carga rápida en mobile, contacto por WhatsApp.
- **Automatizá procesos** (portal a medida): login y roles, base de datos en tiempo real, paneles de gestión, integraciones con APIs.
- **Convertí una oferta en consultas** (landing): copy orientado a conversión, secciones de prueba y beneficios, CTA a WhatsApp, medición preparada.

Stack técnico habitual: Next.js, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Stripe/PayPal, Node.js.

Hechos y límites:

- Ventisca es **una persona**, Bruno Martinez. El contenido se escribe en primera persona singular, sin presentar un equipo inexistente.
- El código fuente y la documentación técnica son un adicional cotizable, no parte del entregable base.

## Brand Commitments

- **Nombre:** Ventisca. Tagline: "Desarrollo web a medida". Lema: "Webs que se mueven." Base: Montevideo, Uruguay.
- **Fuente de verdad:** el manual de marca y los tokens web de Ventisca (fuera de este repositorio). Los tokens copiados viven en `brand/`.
- **Logo real** en `public/logo-ventisca.svg` (oscuro), `public/logo-ventisca-claro.svg`, `public/isotipo-ventisca.svg` y `public/simbolo-min-ventisca.svg`, más favicons e íconos del manifest. No se redibuja.
- **Voz:** directa, cercana y en primera persona. El español es casi neutro, con un toque rioplatense leve ("Contame tu idea"), para que se entienda en toda Latinoamérica y España; hay versión en inglés en `/en`. Clara para no técnicos, sin jerga ni promesas infladas.
- La dirección visual (neobrutalismo frío, tormenta/nieve/teal, Montserrat + Archivo + JetBrains Mono) vive en `DESIGN.md`. La composición de la landing vive en `.impeccable/surface-brief.md`.

## Evidence on Hand

Estado del negocio: **pre-lanzamiento.** Contacto en `data/config.ts`:

- WhatsApp: `+598 94 166 334`, facilitado por el propietario como `094166334`. Se cambia solo en `whatsappNumber` de `data/config.ts`.
- Dominio: `ventisca.dev`
- Email `hola@ventisca.dev` e Instagram `@ventisca.dev`: se muestran solo cuando estén activos (campos vacíos en `data/config.ts` no se renderizan). Formulario de contacto por email con Resend además de WhatsApp.

El recorrido principal lleva a `#contacto`: selección de intención («Tengo un proyecto» o «Colaboración o equipo») y descripción opcional. La intención de proyecto ofrece cinco tipos de necesidad del manual; colaboración oculta esos tipos. La ayuda y el mensaje se adaptan a la intención sin borrar lo escrito. El enlace abre WhatsApp con el mensaje preparado; el visitante lo revisa y lo envía. Como alternativa, un formulario por email (Server Action + Resend) envía la misma consulta con nombre y email; no se guarda en ninguna base de datos. Acepta hasta cinco envíos cada diez minutos por conexión; si algo falla, la persona ve el motivo y conserva lo escrito.

Proyectos mostrados (`data/projects.ts`, capturas en `public/images/`):

- **Beta Stroller** — trabajo de cliente real, en producción (`betastroller.com`). Plataforma de alquiler con reservas por fecha, pagos y factura automática. Solo se muestran pantallas públicas; el panel admin no se publica. Tiene caso propio en `/proyectos/beta-stroller`, que cuenta la reserva paso a paso con lo que se ve en el sitio, sin métricas.
- **Somos Mente y Alma** y **GR Rehab** — trabajos de cliente **en construcción**, no publicados. Se rotulan así y no llevan enlace externo.
- **Frasco de Películas** — proyecto propio, no de cliente. Portal con autenticación, perfiles, listas y datos en tiempo real; se muestra como prueba técnica.

No inventar testimonios, métricas de resultados, cantidad de clientes ni casos adicionales. Los beneficios de cada proyecto describen capacidad, no números verificados.

Los destacados se exploran como tarjetas seleccionables, con insignia cliente/propio. Los enlaces `#proyecto-<id>` abren el caso correspondiente. Perfil («Soy Bruno. Programo y publico tu web.»), proceso y condiciones de entrega tienen secciones propias; la FAQ visible responde precio, plazos, dominio, requisitos, distancia, cobros online, propiedad, Google y mantenimiento.

Demos navegables (`data/demos.ts`, rutas `/demos/[slug]`), separadas de los proyectos:

Las cuatro demos son HTML autónomos, mostrados en un iframe bajo la barra de Ventisca y sin modo oscuro: la parrilla (inicio, carta, reservar, el fuego, contacto), la landing de reservas (una sola página con reserva en tres pasos), la agencia (salidas, paquetes, vuelos, alojamientos, carrito, checkout, cuenta y backoffice) y el panel del tostador de café (ventas, pedidos, mostrador, stock, compras, clientes, mensajes, promociones, envíos, reportes, equipo y ajustes). La landing de reservas es una misma plantilla en dos rubros, clínica dental y barbería, que se eligen con un selector bajo la barra.

Las interacciones son locales: gastronomía recorre la carta por cortes y simula una reserva de mesa paso a paso, sin enviarla ni guardarla; la landing de reservas lleva de servicio a profesional, horario y datos, y confirma una reserva de ejemplo; viajes simula carrito, checkout, cuenta y backoffice con datos y precios de ejemplo; el panel recorre ventas, pedidos, stock, clientes y mensajes de un tostador y distribuidor de café con cifras de ejemplo, y sus enlaces de correo sólo avisan que es una demo, igual que los de WhatsApp, Instagram y mapas de las landings. No se envían reservas, cobran pagos ni guardan datos en un backend.

- **Brasa 27** (gastronomía, parrilla a leña), **Clínica Dental Albor** y **Filo Sur** (landing de reservas: clínica dental y barbería), **Andén Viajes** (turismo) y **Tolva** (panel de gestión de un tostador de café de especialidad). Las cinco marcas son **ficticias** y se rotulan como tales en cada demo; horarios, puntuaciones, perfiles, direcciones y enlaces de contacto son de muestra.
- No contradicen "nada de mockups genéricos": no son capturas de sitios falsos sino sitios reales, construidos y navegables. Lo que demuestran es el **rango completo** — hoy afirmado en texto y sin prueba, porque los cuatro proyectos mostrados no cubren todos los rubros.
- Las demos usan fotos propias o de bancos libres servidas desde el sitio, para sentirse como negocios reales (ver PW-007); la transparencia va en la barra y el pie de cada demo.
- Sin precios, sin planes y sin CTA hacia Ventisca dentro del contenido: el único camino a WhatsApp es la barra de Ventisca. Máximo cuatro y sin página índice. Se amplía el límite porque la cuarta es una **aplicación, no otro sitio de marketing**, y cubre la línea de servicio `portal`, que no tenía demo. Sus cifras, pedidos y clientes son de ejemplo.
- Las fechas de Andén Viajes y Tolva se calculan desde el día de la visita (`FECHAS` y `DAY` en cada HTML): no hay salidas vencidas ni un «hoy» fijo. No volver a escribir fechas a mano.
- No se indexan (`noindex` en el layout de `/demos` y en cada HTML; `app/robots.ts` no las bloquea, porque un buscador solo lee el `noindex` si puede abrir la página): no deben competir en buscadores ni confundirse con negocios reales. `/demos` redirige a `/#demos`.

## Precios

Se publican como estimados "desde", en dólares (`estimates` en `data/config.ts`): página para campaña, web institucional, tienda simple con links de pago y mantenimiento por mes. Un sistema a medida se cotiza según el alcance. Siempre acompañados de qué cubren, qué va aparte (dominio, alojamiento, código fuente) y de que el precio final sale de una cotización cerrada.

## Búsqueda y medición

- Cada página responde a una búsqueda distinta con contenido propio. No sumar páginas por ciudad ni variantes de la misma palabra: Google las trata como páginas en masa.
- Los datos estructurados dicen solo lo que también se lee en la página. Sin `FAQPage` (Google retiró ese resultado en mayo de 2026), sin reseñas y sin puntajes.
- Nadie garantiza un puesto en Google, y los textos lo dicen.
- Se mide qué trae consultas: tipo de proyecto, página y origen de la visita, sin cookies ni datos personales. El origen queda en `sessionStorage` hasta cerrar la pestaña y viaja con el formulario; Privacidad lo explica.
- Los enlaces que se compartan en redes, tarjetas o anuncios llevan `?utm_source=…&utm_medium=…` para poder compararlos.

## Product Principles

- **El oficio se muestra, no se afirma.** La prueba es el propio sitio y las capturas reales; el contenido prioriza demostrar sobre prometer.
- **Un CTA, una acción.** Cada tramo del sitio empuja a una consulta por WhatsApp; sin objetivos que compitan.
- **Claridad para no técnicos.** El visitante entiende la oferta en minutos, desde el celular, sin jerga.
- **Honestidad de alcance.** Una persona con rango completo: se dice lo que es (freelance, proyectos propios etiquetados, código como adicional) sin inflarlo.
- **Carácter con moderación.** El neobrutalismo y el viento dan identidad; nunca tapan la evidencia ni la claridad.

## Accessibility & Inclusion

Español (es-UY) e inglés (`/en`). Objetivo WCAG AA: texto cuerpo ≥4.5:1, títulos grandes ≥3:1. Foco visible, controles nativos y diseño mobile-first. Oscuro por defecto, con toggle a claro guardado en `vt-theme`. Hay alternativas CSS y lógica para `prefers-reduced-motion`. Falta verificar con lector de pantalla real, zoom al 200% y alto contraste de Windows.
