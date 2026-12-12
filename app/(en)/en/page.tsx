import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { homePath } from "@/lib/i18n";
import { languageAlternates } from "@/lib/site-metadata";

export const metadata: Metadata = {
  alternates: languageAlternates(homePath, "en"),
};

export default function EnglishHomePage() {
  return <Landing locale="en" />;
}
