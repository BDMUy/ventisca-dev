import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/config";

// Las demos no se bloquean acá a propósito: llevan noindex (app/demos/layout.tsx y
// cada HTML de /demos-html), y un buscador solo puede leerlo si le dejan abrirlas.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
