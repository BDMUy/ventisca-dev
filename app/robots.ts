import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/config";

// Segundo candado sobre el noindex de app/demos/layout.tsx: las demos son
// ejemplos con negocios ficticios y no deben aparecer en buscadores.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/demos/", "/demos-html/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
