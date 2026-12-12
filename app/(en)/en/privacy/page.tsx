import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";
import { privacyPath } from "@/lib/i18n";
import { languageAlternates } from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What data I receive when you contact me through ventisca.dev and what I use it for.",
  alternates: languageAlternates(privacyPath, "en"),
};

export default function Page() {
  return <PrivacyPage locale="en" />;
}
