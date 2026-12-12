export type ServiceCategory = "ecommerce" | "corporate" | "portal" | "landing";


// Máximo cuatro demos, sin página índice. Se amplía el límite de tres porque
// la cuarta es una aplicación, no otro sitio de marketing: cubre la línea
// portal, que no tenía demo. Los negocios son ficticios y se rotulan en barra,
// pie y landing. Sin reseñas atribuidas a personas reales. La marca Ventisca no
// aparece dentro del negocio salvo un crédito discreto "Sitio hecho por
// Ventisca" en el pie, enlazado a ventisca.dev con target="_top". Los precios y
// datos de muestra se rotulan como ejemplo. El único camino a WhatsApp es DemoChrome: en los HTML embebidos los
// enlaces a WhatsApp, correo, Instagram o mapas sólo muestran un aviso.

type DemoBase = {
  rubro: string;
  tabLabel: string;
  serviceLine: ServiceCategory;
  serviceLabel: string;
  businessName: string;
  businessKind: string;
  fakeHost: string;
  previewTitle: string;
  landingSummary: string;
  shows: string[];
  footerNote: string;
};
// HTML autónomo servido desde /public y mostrado en un iframe bajo la barra de
// Ventisca. Tiene su propio estilo claro y su propio enrutado por hash.
export type EmbedDemoData = DemoBase & {
  variant: "embed";
  slug: "gastronomia" | "viajes" | "panel";
  src: string;
};
// Una misma plantilla aplicada a varios rubros: un selector bajo la barra
// cambia el HTML del iframe. La opción elegida vive en el hash de la URL.
export type DemoOption = {
  id: string;
  label: string;
  businessName: string;
  businessKind: string;
  src: string;
};
export type EmbedOptionsDemoData = DemoBase & {
  variant: "embed-options";
  slug: "turnos";
  options: DemoOption[];
};
export type Demo = EmbedDemoData | EmbedOptionsDemoData;
export type DemoSlug = Demo["slug"];

export const demos: Demo[] = [
  {
    variant: "embed",
    slug: "gastronomia",
    rubro: "Gastronomía",
    tabLabel: "Gastronomía",
    serviceLine: "corporate",
    serviceLabel: "Web institucional + reservas",
    businessName: "Brasa 27",
    businessKind: "Parrilla a leña · negocio ficticio",
    fakeHost: "brasa27.ejemplo",
    previewTitle: "Demo de gastronomía: negocio ficticio",
    landingSummary:
      "Brasa 27: parrilla a leña, carta de temporada y reserva de mesa online.",
    shows: ["Carta por cortes", "Punto de cocción", "Reserva de mesa"],
    footerNote:
      "Brasa 27 es una marca ficticia. Carta, horarios y reservas son de muestra; nada se envía.",
    src: "/demos-html/gastronomia.html",
  },
  {
    variant: "embed-options",
    slug: "turnos",
    rubro: "Landing de reservas",
    tabLabel: "Turnos",
    serviceLine: "landing",
    serviceLabel: "Landing de reservas",
    businessName: "Clínica Dental Albor y Filo Sur",
    businessKind: "Landing de reservas · negocios ficticios",
    fakeHost: "turnos.ejemplo",
    previewTitle: "Demo de landing de reservas: negocios ficticios",
    landingSummary:
      "Dos negocios de barrio con identidad propia y una reserva online clara, desde la primera consulta hasta el último turno.",
    shows: ["Reserva en pasos", "Profesional y horario", "Precios a la vista"],
    footerNote:
      "Clínica Dental Albor y Filo Sur son marcas ficticias. Datos, horarios, valoraciones y reservas son de muestra.",
    options: [
      {
        id: "clinica",
        label: "Clínica dental",
        businessName: "Clínica Dental Albor",
        businessKind: "Clínica dental · negocio ficticio",
        src: "/demos-html/turnos-clinica.html",
      },
      {
        id: "barberia",
        label: "Barbería",
        businessName: "Filo Sur",
        businessKind: "Barbería · negocio ficticio",
        src: "/demos-html/turnos-barberia.html",
      },
    ],
  },
  {
    variant: "embed",
    slug: "viajes",
    rubro: "Turismo",
    tabLabel: "Viajes",
    serviceLine: "ecommerce",
    serviceLabel: "Reservas y pagos online",
    businessName: "Andén Viajes",
    businessKind: "Agencia de viajes · negocio ficticio",
    fakeHost: "anden.ejemplo",
    previewTitle: "Demo de agencia de viajes: negocio ficticio",
    landingSummary:
      "Andén Viajes reúne salidas, alojamientos y traslados en un mismo itinerario, con asesoría de principio a fin.",
    shows: ["Tablero de salidas", "Carrito y checkout", "Backoffice"],
    footerNote:
      "Andén Viajes es una marca ficticia. Tarifas, horarios y reservas son de muestra; nada se cobra.",
    src: "/demos-html/viajes.html",
  },
  {
    variant: "embed",
    slug: "panel",
    rubro: "Sistema a medida",
    tabLabel: "Panel",
    serviceLine: "portal",
    serviceLabel: "Panel de gestión",
    businessName: "Tolva",
    businessKind: "Distribuidora de café de especialidad · negocio ficticio",
    fakeHost: "panel.tolvacafe.ejemplo",
    previewTitle: "Demo de panel de gestión: negocio ficticio",
    landingSummary:
      "Tolva tuesta café de especialidad y lo vende por kilo a cafeterías y en bolsa por su tienda online: pedidos mayoristas, stock, clientes y cobros en un solo panel.",
    shows: ["Ventas y pedidos", "Stock e inventario", "Clientes y mensajes"],
    footerNote:
      "Tolva es una marca ficticia. Los datos y operaciones son de muestra; nada se guarda ni se envía.",
    src: "/demos-html/panel.html",
  },
];

export function getDemo(slug: string): Demo | undefined {
  return demos.find((demo) => demo.slug === slug);
}
