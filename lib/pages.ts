import type { Locale } from "./i18n";

// Páginas propias además de la portada: tres servicios y un caso real. Cada una
// responde a una búsqueda distinta con contenido propio. No sumar variantes por
// ciudad o por palabra clave: Google las trata como páginas en masa.
export const servicePages = ["tienda", "institucional", "sistema"] as const;
export type ServicePageId = (typeof servicePages)[number];
export type PageId = ServicePageId | "beta-stroller";

export const pagePaths: Record<PageId, Record<Locale, string>> = {
  tienda: { es: "/tiendas-y-reservas-online", en: "/en/online-stores-and-bookings" },
  institucional: { es: "/paginas-web-institucionales", en: "/en/business-websites" },
  sistema: { es: "/sistemas-a-medida", en: "/en/custom-systems" },
  "beta-stroller": { es: "/proyectos/beta-stroller", en: "/en/projects/beta-stroller" },
};
