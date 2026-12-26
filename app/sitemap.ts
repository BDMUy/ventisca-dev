import type { MetadataRoute } from "next";
import { homePath, locales, privacyPath, type Locale } from "@/lib/i18n";
import { pagePaths } from "@/lib/pages";
import { absoluteUrl } from "@/lib/site-metadata";

// Todas las páginas indexables en los dos idiomas; las demos llevan noindex y no van.
// Sin lastModified: la fecha del build cambiaría sin que cambie el contenido. Sin
// priority ni changeFrequency: Google los ignora.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Record<Locale, string>[] = [homePath, ...Object.values(pagePaths), privacyPath];
  return pages.flatMap((paths) =>
    locales.map((locale) => ({
      url: absoluteUrl(paths[locale]),
      alternates: { languages: { es: absoluteUrl(paths.es), en: absoluteUrl(paths.en), "x-default": absoluteUrl(paths.es) } },
    }))
  );
}
