// Idiomas del sitio. El español vive en la raíz ("/") y el inglés en "/en".
// Las demos quedan en español: son negocios ficticios de la región.
export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export const homePath: Record<Locale, string> = { es: "/", en: "/en" };
export const privacyPath: Record<Locale, string> = { es: "/privacidad", en: "/en/privacy" };
export const htmlLang: Record<Locale, string> = { es: "es", en: "en" };
export const ogLocale: Record<Locale, string> = { es: "es_UY", en: "en_US" };

export function otherLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es";
}

// Reemplaza {clave} en un texto del diccionario. Los diccionarios viajan como
// props a componentes de cliente, así que solo tienen strings, sin funciones.
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
