import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { homePath } from "@/lib/i18n";
import { languageAlternates } from "@/lib/site-metadata";

// Canonical y hreflang solo en la landing: en un layout los heredarían otras páginas.
export const metadata: Metadata = {
  alternates: languageAlternates(homePath, "es"),
};

export default function HomePage() {
  return <Landing locale="es" />;
}
