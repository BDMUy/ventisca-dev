import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/config";
import { homePath, privacyPath } from "@/lib/i18n";

// Landing y privacidad en los dos idiomas; las demos llevan noindex y no van.
// Sin lastModified: la fecha del build cambiaría sin que cambie el contenido.
const url = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;
const languages = (paths: typeof homePath) => ({ es: url(paths.es), en: url(paths.en) });

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...(["es", "en"] as const).map((locale) => ({
      url: url(homePath[locale]),
      changeFrequency: "monthly" as const,
      priority: locale === "es" ? 1 : 0.9,
      alternates: { languages: languages(homePath) },
    })),
    ...(["es", "en"] as const).map((locale) => ({
      url: url(privacyPath[locale]),
      changeFrequency: "yearly" as const,
      priority: 0.2,
      alternates: { languages: languages(privacyPath) },
    })),
  ];
}
