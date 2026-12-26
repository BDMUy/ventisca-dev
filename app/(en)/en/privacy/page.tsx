import PrivacyPage from "@/components/PrivacyPage";
import { privacyMetadata } from "@/lib/site-metadata";

export const metadata = privacyMetadata("en", "Privacy", "What data I receive when you contact me through ventisca.dev and what I use it for.");

export default function Page() {
  return <PrivacyPage locale="en" />;
}
