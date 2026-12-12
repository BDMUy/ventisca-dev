import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";
import { privacyPath } from "@/lib/i18n";
import { languageAlternates } from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "Qué datos recibo cuando me escriben desde ventisca.dev y para qué los uso.",
  alternates: languageAlternates(privacyPath, "es"),
};

export default function Page() {
  return <PrivacyPage locale="es" />;
}
