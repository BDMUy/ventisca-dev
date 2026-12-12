import type { Metadata } from "next";
import { baseMetadata } from "@/components/RootShell";
import { dictionaries } from "@/content";
import { siteConfig } from "@/data/config";
import { homePath, ogLocale, type Locale } from "./i18n";

// Metadata de los layouts raíz del sitio, por idioma.
export function siteMetadata(locale: Locale): Metadata {
  const { meta } = dictionaries[locale];
  return {
    ...baseMetadata,
    title: { default: meta.title, template: "%s · Ventisca" },
    description: meta.description,
    keywords: meta.keywords,
    openGraph: {
      title: meta.ogTitle,
      description: meta.ogDescription,
      type: "website",
      locale: ogLocale[locale],
      siteName: "Ventisca",
      url: `${siteConfig.url}${homePath[locale] === "/" ? "" : homePath[locale]}`,
    },
    // La imagen sale de app/opengraph-image.png; X la toma de og:image.
    twitter: { card: "summary_large_image", title: meta.ogTitle, description: meta.ogDescription },
  };
}

// hreflang entre las dos versiones de una misma página.
export function languageAlternates(paths: Record<Locale, string>, current: Locale): Metadata["alternates"] {
  return {
    canonical: paths[current],
    languages: { es: paths.es, en: paths.en, "x-default": paths.es },
  };
}
