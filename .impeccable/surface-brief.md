# Ventisca · landing y demos

Expresión del sistema Ventisca documentado en `DESIGN.md`, siguiendo la estructura del manual de marca. Implementada en `app/(site)/page.tsx`, sus componentes y `app/site.css`.

## Recorrido de la landing

1. **Hero (01)**: rótulo "Desarrollo web a medida · Montevideo, Uruguay" y lema "Webs que se mueven." en el mismo `h1`, bajada, "Contame tu idea" y "Ver proyectos". Al costado, tres pruebas cortas (años programando, trato directo, la web queda a nombre del negocio). Línea de degradé de marca al pie.
2. **Servicios (02)**: cuatro tarjetas (tiendas y reservas, webs institucionales, sistemas a medida, páginas para campañas), cada una con plazo, enlace a su página (menos campañas, que no tiene) y a una prueba; franja punteada de mantenimiento opcional.
3. **Proyectos (03)**: banda de superficie. "Proyectos reales, en computadora y celular." Uno publicado (Beta Stroller), dos en construcción (Somos Mente y Alma, GR Rehab) y uno propio (Frasco). Tarjetas seleccionables con ese estado y enlaces hash; galería en notebook y teléfono, y visor. Beta Stroller solo con pantallas públicas.
4. **Sobre mí (04)**: "Soy Bruno. Programo y publico tu web.", retrato, cuatro datos y tecnologías.
5. **Proceso (05)**: banda de superficie con cuatro pasos numerados y qué recibe el negocio al terminar (accesos, mantenimiento, código).
6. **Demos (06)**: cuatro demos de negocios ficticios en dos columnas, con insignia DEMO y captura.
7. **Preguntas (07)**: nueve dudas en acordeón nativo.
8. **Contacto (08)**: "Contame tu idea." Intención proyecto/colaboración, cinco tipos de proyecto, descripción opcional conservada al alternar; WhatsApp con mensaje preparado y formulario por email.

El orden y los números salen de `lib/sections.ts`.

## Páginas internas

- **Servicio** (`ServicePage`): encabezado con plazo, cobros o contacto y entrega; banda con la prueba (proyecto publicado o demo rotulada); qué incluye; conviene a medida o alcanza con otra cosa; preguntas del servicio; contacto con el tipo de proyecto ya elegido.
- **Caso** (`CasePage`): encabezado con la portada del sitio, datos, la reserva en cuatro pasos con su captura, lo que no se ve (el panel, sin mostrarlo) y contacto.

Pie siempre oscuro con logo, columnas y CTA final. CTA móvil fijo cuando el CTA del hero sale de pantalla.

## Demos y tareas implementadas

| Demo | Tarea local | Límite explícito |
| --- | --- | --- |
| Brasa 27 | Recorrer la carta, elegir corte y punto, y completar la reserva de mesa paso a paso | HTML propio en iframe; no envía ni guarda la reserva |
| Clínica Dental Albor / Filo Sur | Elegir rubro con el selector y reservar en tres pasos: servicio, profesional y horario, y datos | HTML propio en iframe; WhatsApp, Instagram y mapa sólo avisan; no envía ni guarda la reserva |
| Andén Viajes | Recorrer salidas, paquetes, carrito, checkout, cuenta y backoffice | HTML propio en iframe; precios de ejemplo, no cobra |
| Tolva | Recorrer ventas, pedidos, stock, clientes y mensajes del panel | HTML propio en iframe; cifras de ejemplo, no guarda ni envía correos |

Las demos conservan CSS y arquitecturas propios; solo la barra superior lleva la estética Ventisca. Estado local, sin backend y sin indexación.

## Evidencia de revisión

Las capturas de revisión van en `.impeccable/review/`, que no se sube al repositorio.
