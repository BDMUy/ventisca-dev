// Textos de las páginas de servicios y del caso Beta Stroller. Mismo tono que
// content/es.ts. Solo hechos: lo que se ve en el sitio del cliente, lo que hacen
// las demos y las condiciones que ya figuran en la portada.
const es = {
  labels: {
    home: "Inicio",
    breadcrumb: "Ruta de la página",
    includes: "Qué incluye",
    questions: "Preguntas sobre este servicio.",
    seeCase: "Ver el caso completo",
    seeDemo: "Recorrer la demo",
    live: "Ver sitio en vivo",
    newTab: "(se abre en otra pestaña)",
    published: "Publicado",
    demo: "Demo · negocio ficticio",
  },
  services: {
    tienda: {
      meta: {
        title: "Tiendas online y reservas a medida",
        description:
          "Tiendas y reservas online a medida: catálogo, calendario, pago y panel propio. Primera versión en unos 30 días y cotización cerrada antes de empezar.",
        share: "Tiendas online y reservas con pago.",
      },
      name: "Tiendas y reservas online",
      title: "Tiendas online y reservas con pago, a medida.",
      lead: "Una web donde tus clientes eligen, pagan y reciben su confirmación sin escribirte. La diseño y la programo según cómo vende tu negocio: por producto, por día, por noche o por turno.",
      facts: [
        { label: "Plazo", value: "Primera versión en unos 30 días, publicada en 4 a 6 semanas desde que recibo el contenido" },
        { label: "Precio estimado", value: "Una tienda simple con links de pago, desde {tienda}" },
        { label: "Cobros", value: "Mercado Pago, Stripe o PayPal" },
        { label: "Al terminar", value: "Dominio, alojamiento y accesos a nombre de tu negocio" },
      ],
      includes: [
        { title: "Catálogo que se recorre fácil", text: "Productos o servicios con fotos, precios, variantes y stock, pensados primero para el celular." },
        { title: "Calendario con lugares reales", text: "Quien reserva ve solo las fechas u horarios libres, y el precio se recalcula según días, noches o cantidad." },
        { title: "Pago online", text: "Con Mercado Pago, Stripe o PayPal, según el país y la moneda en que cobra tu negocio." },
        { title: "Un panel para manejarla", text: "Stock, precios, cupones y reservas en un solo lugar, con una guía breve de uso." },
        { title: "Pedidos completos", text: "Cada compra o reserva llega con todos los datos y, si hace falta, con su factura lista." },
        { title: "Más de un idioma", text: "Si vendés a turistas o a otro país, la tienda y el panel pueden estar en español y en inglés." },
      ],
      proof: {
        title: "Beta Stroller alquila por noche, con calendario y pago.",
        text: "Las familias que viajan a Orlando eligen un cochecito, marcan el día de entrega y el de devolución y ven el total antes de reservar. El calendario separa lo libre de lo agotado.",
        alt: "Calendario de Beta Stroller con días disponibles, días agotados y el total de la estadía",
      },
      fit: {
        title: "¿A medida o en una plataforma como Tiendanube o Shopify?",
        custom: {
          title: "Conviene a medida si…",
          items: [
            "Vendés por fecha, noche o turno, y no solo por unidad.",
            "El precio sigue reglas propias: temporada, cantidad, zona de entrega.",
            "La tienda tiene que conectarse con un sistema que ya usás.",
          ],
        },
        ready: {
          title: "Alcanza con una plataforma si…",
          items: [
            "Vendés productos estándar, con precio fijo y envío común.",
            "Necesitás estar vendiendo esta misma semana.",
            "Preferís pagar una cuota mensual y adaptarte a una plantilla.",
          ],
        },
      },
      faqs: [
        {
          question: "¿Cuánto cuesta una tienda online a medida?",
          answer:
            "Como estimado, desde {tienda} una tienda simple: links de pago de Mercado Pago, un gestor para actualizar el contenido por tu cuenta y 3 meses de mantenimiento. El calendario de reservas, el stock, los cupones y las integraciones suman según el proyecto. Con una descripción breve preparo alcance, plazos y una cotización cerrada antes de empezar. El dominio, el alojamiento y la comisión del medio de pago van aparte.",
        },
        {
          question: "¿Puedo cambiar precios y stock por mi cuenta?",
          answer:
            "Sí. Una tienda simple lleva un gestor para actualizar el contenido; si maneja stock, cupones o reservas, lleva un panel completo. En los dos casos se entrega con una guía de uso. Para no ocuparse de eso existe el mantenimiento mensual, que es opcional.",
        },
        {
          question: "¿Puede tener ventas y reservas a la vez?",
          answer: "Sí. Beta Stroller, por ejemplo, alquila cochecitos por noche y suma accesorios en el mismo pedido.",
        },
        {
          question: "Ya tengo una tienda. ¿Se puede pasar a una nueva?",
          answer:
            "Reviso qué hay contratado, qué datos se pueden traer (productos, clientes, pedidos) y si conviene migrar o seguir con lo actual. Lo que se migra queda escrito en la propuesta.",
        },
      ],
    },
    institucional: {
      meta: {
        title: "Páginas web institucionales a medida",
        description:
          "Páginas web para presentar tu negocio, aparecer en Google y recibir consultas por WhatsApp. Diseño propio, listas en 2 a 4 semanas y con cotización cerrada.",
        share: "Una página web que trae consultas.",
      },
      name: "Webs institucionales",
      title: "Una página web que explica tu negocio y trae consultas.",
      lead: "Presenta qué hacés, dónde estás y cómo contactarte. La diseño y la programo a medida para que quien te encuentra en Google o en Instagram entienda rápido qué ofrecés y te escriba.",
      facts: [
        { label: "Plazo", value: "De 2 a 4 semanas desde que recibo el contenido" },
        { label: "Precio estimado", value: "Desde {institucional}, con 2 meses de mantenimiento" },
        { label: "Contacto", value: "WhatsApp, formulario por email y mapa" },
        { label: "Al terminar", value: "Dominio, alojamiento y accesos a nombre de tu negocio" },
      ],
      includes: [
        { title: "Diseño propio, no una plantilla", text: "La página de inicio se aprueba antes de programar, con dos rondas de revisión." },
        { title: "Un recorrido claro", text: "Qué hacés, para quién, dónde y cómo contactarte, en ese orden y sin vueltas." },
        { title: "Rápida en el celular", text: "Se diseña primero para el teléfono y se mide cuánto tarda en cargar." },
        { title: "Contacto a un toque", text: "WhatsApp, teléfono, mapa y horarios a la vista, sin buscarlos." },
        { title: "Preparada para buscadores", text: "Títulos, descripciones, datos del negocio y mapa del sitio, para que Google entienda qué ofrecés y dónde." },
        { title: "Reservas, si hacen falta", text: "Un restaurante o un consultorio puede sumar reserva de mesa o de turno en la misma web." },
      ],
      proof: {
        title: "Brasa 27, una parrilla con carta y reserva de mesa.",
        text: "El negocio es ficticio y la web se puede recorrer entera: la carta por cortes, el punto de cocción, la reserva paso a paso y cómo llegar.",
        alt: "Inicio de la demo de Brasa 27, una parrilla a leña ficticia",
      },
      fit: {
        title: "¿Hace falta una web o alcanza con Instagram?",
        custom: {
          title: "Conviene una web si…",
          items: [
            "Te buscan en Google y no aparecés con una página tuya.",
            "Respondés siempre lo mismo: precios, horarios, cómo llegar.",
            "Querés que la información quede en un lugar que es de tu negocio.",
          ],
        },
        ready: {
          title: "Alcanza con las redes si…",
          items: [
            "Trabajás por recomendación y no necesitás más consultas.",
            "Todavía estás probando qué ofrecer.",
            "Con un perfil al día ya te encuentran y te escriben.",
          ],
        },
      },
      faqs: [
        {
          question: "¿Cuánto cuesta una web institucional?",
          answer:
            "Como estimado, desde {institucional}, con 2 meses de mantenimiento incluidos. El precio final depende de cuántas secciones tenga, de si lleva reservas o más de un idioma y del material que ya exista. Con una descripción breve preparo alcance, plazos y una cotización cerrada antes de empezar. El dominio y el alojamiento van aparte.",
        },
        {
          question: "¿Cuánto tarda en aparecer en Google?",
          answer:
            "Google tiene que descubrir la página y leerla, y eso puede llevar de días a semanas. La entrego lista para eso: rápida, con títulos claros y mapa del sitio. El puesto en los resultados depende también de la competencia y nadie lo puede garantizar.",
        },
        {
          question: "¿Se pueden cambiar los textos y las fotos después?",
          answer:
            "Sí. Según el proyecto, la web lleva un panel para editarla o los cambios entran en el mantenimiento mensual, que es opcional. Cuál conviene se define en la propuesta.",
        },
      ],
    },
    sistema: {
      meta: {
        title: "Sistemas a medida para negocios",
        description:
          "Pedidos, stock, turnos y clientes en un sistema web hecho para tu negocio. Primera versión en unos 30 días, después crece por etapas. Cotización cerrada.",
        share: "Sistemas a medida para ordenar el negocio.",
      },
      name: "Sistemas a medida",
      title: "Un sistema a medida para dejar de perseguir planillas.",
      lead: "Una aplicación web privada donde tu equipo carga y consulta lo que hoy está repartido entre planillas, cuadernos y chats: pedidos, stock, turnos, clientes. Se usa desde el navegador, con un usuario para cada persona.",
      facts: [
        { label: "Plazo", value: "Primera versión en unos 30 días, después crece por etapas" },
        { label: "Precio", value: "Según el alcance de la primera etapa" },
        { label: "Se conecta con", value: "Medios de pago, sistemas de gestión y otros servicios por API" },
        { label: "Al terminar", value: "Base de datos, alojamiento y accesos a nombre de tu negocio" },
      ],
      includes: [
        { title: "Usuarios y permisos", text: "Cada persona entra con su cuenta y ve lo que le corresponde." },
        { title: "Lo urgente, primero", text: "Un panel de inicio con pedidos en curso, stock bajo y cobros pendientes." },
        { title: "Todos ven lo mismo", text: "Lo que carga una persona les aparece a las demás, en la computadora o en el celular." },
        { title: "Integraciones", text: "Con medios de pago, con sistemas de gestión como SAP o NetSuite y con otros servicios por API." },
        { title: "Reportes por período", text: "Ventas, movimientos o turnos, listos para revisar y descargar." },
        { title: "Etapas cortas", text: "Se empieza por lo que más tiempo ahorra y se suma el resto cuando la primera parte ya está en uso." },
      ],
      proof: {
        title: "Tolva, el panel de una distribuidora de café.",
        text: "La empresa es ficticia y el sistema se puede usar: ventas, pedidos mayoristas, mostrador, stock, compras, clientes y reportes, con datos de ejemplo.",
        alt: "Panel de la demo de Tolva con ventas del día, pedidos en curso y stock bajo",
      },
      fit: {
        title: "¿Un sistema a medida o un programa ya hecho?",
        custom: {
          title: "Conviene a medida si…",
          items: [
            "Tu forma de trabajar no entra en los programas que probaste.",
            "El mismo dato se carga dos o tres veces en lugares distintos.",
            "Tiene que conectarse con algo que ya usás.",
          ],
        },
        ready: {
          title: "Alcanza con uno ya hecho si…",
          items: [
            "Lo que necesitás es estándar: facturar, llevar la contabilidad, agendar turnos simples.",
            "Son pocas personas y una planilla compartida se mantiene al día.",
            "Hay que empezar a usarlo mañana.",
          ],
        },
      },
      faqs: [
        {
          question: "¿Cuánto cuesta un sistema a medida?",
          answer:
            "Depende de cuántas pantallas, usuarios e integraciones necesite la primera etapa. Con una descripción breve preparo alcance, plazos y una cotización cerrada antes de empezar.",
        },
        {
          question: "¿Se pueden pasar los datos de las planillas actuales?",
          answer:
            "En general, sí. Reviso las planillas o lo que exporte el sistema anterior, y en la propuesta queda escrito qué datos se pasan y cuáles conviene ordenar antes.",
        },
        {
          question: "¿Qué experiencia hay detrás?",
          answer:
            "Programo profesionalmente desde 2015. Hice software para bancos de Uruguay, Argentina y el resto de Latinoamérica, y consultoría en sistemas de gestión para empresas de Latinoamérica y Estados Unidos. Desde 2025 trabajo por mi cuenta con Ventisca.",
        },
        {
          question: "¿Y si más adelante lo sigue otro equipo?",
          answer:
            "El alojamiento, la base de datos y los accesos quedan a nombre de tu negocio. El código fuente y la documentación técnica para otro equipo se cotizan por separado.",
        },
      ],
    },
  },
  case: {
    meta: {
      title: "Beta Stroller, reservas y pago online",
      description:
        "La web que hice para Beta Stroller, alquiler de cochecitos en Orlando: calendario de disponibilidad, precio por noches, pago online y panel bilingüe.",
      share: "Beta Stroller: alquiler con calendario y pago.",
    },
    name: "Beta Stroller",
    title: "Reservar un cochecito sin mandar un mensaje.",
    lead: "Beta Stroller alquila cochecitos a familias que visitan los parques de Orlando y los entrega en el hotel. Construí su web completa: catálogo, calendario, reserva, pago y el panel con el que se maneja el negocio.",
    facts: [
      { label: "Cliente", value: "Beta Stroller, Orlando, Estados Unidos" },
      { label: "Trabajo", value: "Tienda con reservas, pago online y panel" },
      { label: "Idiomas", value: "Inglés y español" },
    ],
    stepsTitle: "Así se hace una reserva.",
    steps: [
      {
        title: "Elegir el modelo",
        text: "Los cochecitos, simples y dobles, están con foto y precio. Más abajo una tabla los compara, para elegir sin tener que preguntar.",
        alt: "Catálogo de cochecitos de Beta Stroller",
      },
      {
        title: "Marcar entrega y devolución",
        text: "El calendario distingue los días disponibles, los agotados y los que bloqueó el negocio. Se eligen día y hora, de 1 a 14 noches, y el total aparece al costado.",
        alt: "Calendario de Beta Stroller con entrega el 16 y devolución el 20 de noviembre",
      },
      {
        title: "Saber cuánto cuesta",
        text: "El precio sale de la cantidad de noches: cuanto más larga la estadía, menos cuesta cada una. La tabla completa está publicada, así nadie tiene que pedir un presupuesto.",
        alt: "Tabla de precios de Beta Stroller según la cantidad de noches",
      },
      {
        title: "Completar los datos una sola vez",
        text: "Alojamiento, lugar de entrega y accesorios se cargan al lado del resumen del pedido. Al negocio le llega la reserva completa, con la factura lista.",
        alt: "Formulario de reserva de Beta Stroller junto al resumen del pedido",
      },
    ],
    behind: {
      title: "Lo que no se ve.",
      text: "Del otro lado hay un panel en inglés y en español para manejar stock, cupones y reservas. No lo muestro porque tiene datos reales del negocio.",
      question: "¿Tu negocio también vende por fecha, noche o turno?",
      link: "Cómo hago tiendas y reservas",
      phoneAlt: "Ficha de un cochecito de Beta Stroller en el celular",
    },
  },
};

export type PagesCopy = typeof es;
export default es;
