import type { Metadata } from "next";
import "./demos.css";
import RootShell, { baseMetadata, baseViewport } from "@/components/RootShell";

// robots se declara ACÁ Y SOLO ACÁ. Las demos no deben indexarse: competirían
// en buscadores y podrían confundirse con negocios reales. Si una página hija
// volviera a declarar `robots`, pisaría este valor (Next mergea por segmento,
// gana el último que lo define). app/robots.ts no las bloquea: si lo hiciera, los
// buscadores no podrían leer este noindex.
export const metadata: Metadata = {
  ...baseMetadata,
  title: {
    default: "Demo · Ventisca",
    template: "%s · Demo de Ventisca",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export const viewport = baseViewport;

// Layout raíz propio: las demos están en español y no cargan el CSS del sitio.
export default function DemosLayout({ children }: LayoutProps<"/demos">) {
  return <RootShell lang="es">{children}</RootShell>;
}
