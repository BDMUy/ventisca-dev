import ServicePage from "@/components/ServicePage";
import { internalMetadata } from "@/lib/site-metadata";

export const metadata = internalMetadata("es", "sistema");

export default function Page() {
  return <ServicePage locale="es" service="sistema" />;
}
