// Layout raíz del sitio en español. Los estilos del sitio viven acá y no en un
// layout común a propósito: las demos de /demos/* NO deben heredar Tailwind ni
// la base del sitio. Ver app/demos/demos.css.
import "../site.css";
import RootShell, { baseViewport } from "@/components/RootShell";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata("es");
export const viewport = baseViewport;

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <RootShell lang="es">{children}</RootShell>;
}
