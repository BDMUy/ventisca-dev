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
  businessName: string;
  businessKind: string;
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
    businessName: "Brasa 27",
    businessKind: "Parrilla a leña · negocio ficticio",
    src: "/demos-html/gastronomia.html",
  },
  {
    variant: "embed-options",
    slug: "turnos",
    rubro: "Landing de reservas",
    businessName: "Clínica Dental Albor y Filo Sur",
    businessKind: "Landing de reservas · negocios ficticios",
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
    businessName: "Andén Viajes",
    businessKind: "Agencia de viajes · negocio ficticio",
    src: "/demos-html/viajes.html",
  },
  {
    variant: "embed",
    slug: "panel",
    rubro: "Sistema a medida",
    businessName: "Tolva",
    businessKind: "Distribuidora de café de especialidad · negocio ficticio",
    src: "/demos-html/panel.html",
  },
];

export function getDemo(slug: string): Demo | undefined {
  return demos.find((demo) => demo.slug === slug);
}
