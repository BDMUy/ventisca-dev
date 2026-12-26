import PrivacyPage from "@/components/PrivacyPage";
import { privacyMetadata } from "@/lib/site-metadata";

export const metadata = privacyMetadata("es", "Privacidad", "Qué datos recibo cuando me escriben desde ventisca.dev y para qué los uso.");

export default function Page() {
  return <PrivacyPage locale="es" />;
}
