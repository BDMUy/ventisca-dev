import type { Metadata } from "next";
import { baseMetadata } from "@/components/RootShell";
import { dictionaries } from "@/content";
import { pagesCopy } from "@/content/pages";
import { siteConfig } from "@/data/config";
import { homePath, htmlLang, ogLocale, otherLocale, privacyPath, type Locale } from "./i18n";
import { pagePaths, type PageId } from "./pages";

export const absoluteUrl = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

// Imágenes para compartir: public/og/<nombre>.jpg, 1200×630. Salen de scripts/og-images.mjs.
export const shareImage = (name: string, alt: string) => ({ url: `/og/${name}.jpg`, width: 1200, height: 630, alt });

// Metadata de los layouts raíz del sitio, por idioma.
export function siteMetadata(locale: Locale): Metadata {
  const { meta } = dictionaries[locale];
  return {
    ...baseMetadata,
    title: { default: meta.title, template: "%s · Ventisca" },
    description: meta.description,
    // Permite que los resultados muestren las capturas en grande.
    robots: { "max-image-preview": "large" },
  };
}

type PageMetadata = {
  locale: Locale;
  paths: Record<Locale, string>;
  // Sin título ni descripción quedan los del layout (la portada).
  title?: string;
  description?: string;
  // Lo que se ve al compartir el enlace.
  share: { title: string; description: string; image: string; imageAlt: string };
};

// Todo lo que cambia de una página a otra. openGraph va entero en cada una: Next
// reemplaza el objeto completo, y heredarlo dejaría la dirección de la portada.
export function pageMetadata({ locale, paths, title, description, share }: PageMetadata): Metadata {
  const images = [shareImage(share.image, share.imageAlt)];
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: paths[locale],
      languages: { [htmlLang.es]: paths.es, [htmlLang.en]: paths.en, "x-default": paths.es },
    },
    openGraph: {
      title: share.title,
      description: share.description,
      url: absoluteUrl(paths[locale]),
      type: "website",
      siteName: siteConfig.name,
      locale: ogLocale[locale],
      alternateLocale: ogLocale[otherLocale(locale)],
      images,
    },
    twitter: { card: "summary_large_image", title: share.title, description: share.description, images },
  };
}

export function homeMetadata(locale: Locale) {
  const { ogTitle, ogDescription, shareAlt } = dictionaries[locale].meta;
  return pageMetadata({ locale, paths: homePath, share: { title: ogTitle, description: ogDescription, image: locale, imageAlt: shareAlt } });
}

export function internalMetadata(locale: Locale, page: PageId) {
  const copy = pagesCopy[locale];
  const { title, description, share } = page === "beta-stroller" ? copy.case.meta : copy.services[page].meta;
  return pageMetadata({
    locale,
    paths: pagePaths[page],
    title,
    description,
    share: { title: `${title} · ${siteConfig.name}`, description, image: `${page}-${locale}`, imageAlt: `${siteConfig.name}: ${share}` },
  });
}

export function privacyMetadata(locale: Locale, title: string, description: string) {
  const { shareAlt } = dictionaries[locale].meta;
  return pageMetadata({
    locale,
    paths: privacyPath,
    title,
    description,
    share: { title: `${title} · ${siteConfig.name}`, description, image: locale, imageAlt: shareAlt },
  });
}
