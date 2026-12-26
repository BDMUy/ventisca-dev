import type { Locale } from "@/lib/i18n";
import { pagePaths, type PageId } from "@/lib/pages";

// Proyectos de la sección "Proyectos reales". Pensado para alguien que no es
// técnico: solo pantallas públicas (sin paneles de administración) y textos
// sobre lo que gana el negocio, no sobre cómo está hecho.
// La primera pantalla de cada proyecto es la que se abre por defecto.
// Las capturas salen de scripts/process_project_screens.py; la del celular,
// del sitio publicado a 390 px.

type Localized<T = string> = Record<Locale, T>;

type ScreenSource = { src: string; caption: Localized; alt: Localized };

type ProjectSource = {
  id: string;
  // "propio" se rotula como Proyecto propio; nunca presentarlo como trabajo de cliente.
  kind: "cliente" | "propio";
  // Solo para clientes: no presentar como publicado algo que todavía está en construcción.
  status?: "publicado" | "en-construccion";
  title: string;
  category: Localized;
  summary: Localized;
  benefits: Localized<string[]>;
  screens: ScreenSource[];
  // Captura real en celular. Sin ella, el mockup muestra solo la computadora.
  mobile?: { src: string; alt: Localized };
  liveUrl?: string;
  // Página propia con el caso completo (lib/pages.ts).
  casePage?: PageId;
  // Solo testimonios reales, con nombre y permiso del cliente. Vacío = no se muestra.
  testimonial?: { quote: Localized; author: string; role?: Localized };
};

export type ProjectScreen = { src: string; caption: string; alt: string };
export type Project = {
  id: string;
  kind: ProjectSource["kind"];
  status?: ProjectSource["status"];
  title: string;
  category: string;
  summary: string;
  benefits: string[];
  screens: ProjectScreen[];
  mobile?: { src: string; alt: string };
  liveUrl?: string;
  casePath?: string;
  testimonial?: { quote: string; author: string; role?: string };
};

export const betaStrollerUrl = "https://betastroller.com";

const sources: ProjectSource[] = [
  {
    id: "beta-stroller",
    kind: "cliente",
    status: "publicado",
    title: "Beta Stroller",
    category: { es: "Tienda y reservas", en: "Store and bookings" },
    summary: {
      es: "Alquiler de cochecitos en Orlando: las familias eligen fechas, reservan y pagan online.",
      en: "Stroller rentals in Orlando: families pick their dates, book and pay online.",
    },
    benefits: {
      es: [
        "Las familias reservan y pagan solas, a cualquier hora, sin escribir por mensaje.",
        "Cada reserva llega completa: fechas, lugar de entrega y factura lista.",
        "El dueño maneja stock, cupones y reservas desde un solo lugar, en inglés y en español.",
      ],
      en: [
        "Families book and pay on their own, any time, without sending a message.",
        "Every booking arrives complete: dates, delivery address and a ready invoice.",
        "The owner manages stock, coupons and bookings in one place, in English and Spanish.",
      ],
    },
    screens: [
      {
        src: "/images/beta-stroller/inicio.webp",
        caption: { es: "Inicio", en: "Home" },
        alt: { es: "Inicio de Beta Stroller, alquiler de cochecitos en Orlando", en: "Beta Stroller home page, stroller rentals in Orlando" },
      },
      {
        src: "/images/beta-stroller/catalogo.webp",
        caption: { es: "Catálogo", en: "Catalog" },
        alt: { es: "Catálogo de cochecitos con precio por día", en: "Stroller catalog with daily prices" },
      },
      {
        src: "/images/beta-stroller/fechas.webp",
        caption: { es: "Fechas", en: "Dates" },
        alt: { es: "Calendario para elegir fechas y horarios de entrega", en: "Calendar to pick rental dates and delivery times" },
      },
      {
        src: "/images/beta-stroller/reserva.webp",
        caption: { es: "Reserva", en: "Booking" },
        alt: { es: "Resumen del pedido y datos de la familia", en: "Order summary and customer details" },
      },
      {
        src: "/images/beta-stroller/precios.webp",
        caption: { es: "Precios", en: "Prices" },
        alt: { es: "Tabla de precios según la cantidad de noches", en: "Price table by number of nights" },
      },
    ],
    mobile: {
      src: "/images/beta-stroller/movil-producto.webp",
      alt: { es: "Ficha de un cochecito de Beta Stroller en el celular", en: "A Beta Stroller product page on a phone" },
    },
    liveUrl: betaStrollerUrl,
    casePage: "beta-stroller",
  },
  {
    id: "somos-mente-y-alma",
    kind: "cliente",
    status: "en-construccion",
    title: "Somos Mente y Alma",
    category: { es: "Sesiones y reservas", en: "Sessions and bookings" },
    summary: {
      es: "Sesiones y formaciones online con reserva y pago en el mismo sitio.",
      en: "Online sessions and courses, with booking and payment on the same site.",
    },
    benefits: {
      es: [
        "Cada persona entiende qué sesión le sirve antes de reservar.",
        "Reservas e inscripciones con pago online, sin coordinar por mensaje.",
        "Sesiones, formaciones y precios se actualizan sin depender de un programador.",
      ],
      en: [
        "Visitors understand which session fits them before booking.",
        "Bookings and enrollments with online payment, no messaging back and forth.",
        "Sessions, courses and prices can be updated without a developer.",
      ],
    },
    screens: [
      {
        src: "/images/somos-mente-y-alma/inicio.webp",
        caption: { es: "Inicio", en: "Home" },
        alt: { es: "Inicio de Somos Mente y Alma con acceso a reservas", en: "Somos Mente y Alma home page with a booking button" },
      },
      {
        src: "/images/somos-mente-y-alma/sesiones.webp",
        caption: { es: "Sesiones", en: "Sessions" },
        alt: { es: "Sesiones con descripción, duración y precio", en: "Sessions with description, length and price" },
      },
      {
        src: "/images/somos-mente-y-alma/formaciones.webp",
        caption: { es: "Formaciones", en: "Courses" },
        alt: { es: "Formaciones con clases, modalidad y cuotas", en: "Courses with classes, format and installments" },
      },
      {
        src: "/images/somos-mente-y-alma/sobre-mi.webp",
        caption: { es: "Sobre mí", en: "About" },
        alt: { es: "Presentación de la terapeuta", en: "The therapist's introduction" },
      },
      {
        src: "/images/somos-mente-y-alma/contacto.webp",
        caption: { es: "Contacto", en: "Contact" },
        alt: { es: "Contacto por WhatsApp, email y formulario", en: "Contact via WhatsApp, email and a form" },
      },
    ],
  },
  {
    id: "gr-rehab",
    kind: "cliente",
    status: "en-construccion",
    title: "GR Rehab",
    category: { es: "Consultorio y turnos", en: "Clinic and appointments" },
    summary: {
      es: "Consultorio de rehabilitación: tratamientos claros y turnos reservados online.",
      en: "A physical therapy practice: clear treatments and appointments booked online.",
    },
    benefits: {
      es: [
        "Los pacientes eligen tratamiento, día y hora, y confirman por WhatsApp.",
        "La agenda muestra solo horarios libres: menos idas y vueltas para el consultorio.",
        "Dirección, mapa y contacto a un toque, para llegar sin preguntar.",
      ],
      en: [
        "Patients choose a treatment, day and time, and confirm on WhatsApp.",
        "The calendar only shows open slots, so there's less back and forth.",
        "Address, map and contact one tap away, so nobody has to ask how to get there.",
      ],
    },
    screens: [
      {
        src: "/images/gr-rehab/enfoque.webp",
        caption: { es: "Enfoque", en: "Approach" },
        alt: { es: "Enfoque de trabajo del consultorio", en: "The practice's approach to treatment" },
      },
      {
        src: "/images/gr-rehab/agenda.webp",
        caption: { es: "Reservar turno", en: "Book a visit" },
        alt: { es: "Reserva de turnos con tratamiento, día y hora", en: "Appointment booking by treatment, day and time" },
      },
      {
        src: "/images/gr-rehab/contacto.webp",
        caption: { es: "Contacto", en: "Contact" },
        alt: { es: "Dirección, mapa y contacto del consultorio", en: "The practice's address, map and contact details" },
      },
    ],
    // Sin liveUrl: lo publicado en Netlify es una versión interna, no el sitio público.
  },
  {
    id: "movie-repository",
    kind: "propio",
    title: "Frasco de Películas",
    category: { es: "Aplicación web", en: "Web app" },
    summary: {
      es: "Un frasco compartido para elegir qué película ver en grupo.",
      en: "A shared jar to decide which movie the group watches tonight.",
    },
    benefits: {
      es: [
        "Cada grupo propone películas y el frasco elige por todos.",
        "Queda un historial compartido de lo que vieron y cómo lo puntuaron.",
        "Cuentas de usuario, grupos con invitación y datos que se actualizan al instante.",
      ],
      en: [
        "Each group suggests movies and the jar picks one for everyone.",
        "A shared history of what they watched and how they rated it.",
        "User accounts, invite-only groups and data that updates instantly.",
      ],
    },
    screens: [
      {
        src: "/images/frasco-de-peliculas/grupo.webp",
        caption: { es: "Grupo", en: "Group" },
        alt: { es: "Grupo con integrantes, actividad y frasco compartido", en: "A group with members, activity and a shared jar" },
      },
      {
        src: "/images/frasco-de-peliculas/inicio.webp",
        caption: { es: "Inicio", en: "Home" },
        alt: { es: "Inicio con película destacada y tendencias", en: "Home page with a featured movie and trending titles" },
      },
      {
        src: "/images/frasco-de-peliculas/propuestas.webp",
        caption: { es: "Propuestas", en: "Suggestions" },
        alt: { es: "Películas propuestas dentro del frasco", en: "Movies suggested into the jar" },
      },
      {
        src: "/images/frasco-de-peliculas/sorteo.webp",
        caption: { es: "Sorteo", en: "The pick" },
        alt: { es: "Resultado del sorteo con la película elegida", en: "The movie the jar picked" },
      },
    ],
  },
];

export function getProjects(locale: Locale): Project[] {
  return sources.map((source) => ({
    id: source.id,
    kind: source.kind,
    status: source.status,
    title: source.title,
    category: source.category[locale],
    summary: source.summary[locale],
    benefits: source.benefits[locale],
    screens: source.screens.map((screen) => ({ src: screen.src, caption: screen.caption[locale], alt: screen.alt[locale] })),
    mobile: source.mobile && { src: source.mobile.src, alt: source.mobile.alt[locale] },
    liveUrl: source.liveUrl,
    casePath: source.casePage && pagePaths[source.casePage][locale],
    testimonial: source.testimonial && {
      quote: source.testimonial.quote[locale],
      author: source.testimonial.author,
      role: source.testimonial.role?.[locale],
    },
  }));
}
