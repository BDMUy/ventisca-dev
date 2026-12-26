import ServicePage from "@/components/ServicePage";
import { internalMetadata } from "@/lib/site-metadata";

export const metadata = internalMetadata("es", "institucional");

export default function Page() {
  return <ServicePage locale="es" service="institucional" />;
}
