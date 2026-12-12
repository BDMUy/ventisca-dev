// Layout raíz del sitio en inglés (/en). Mismo CSS que el sitio en español.
import "../site.css";
import RootShell, { baseViewport } from "@/components/RootShell";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata("en");
export const viewport = baseViewport;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
