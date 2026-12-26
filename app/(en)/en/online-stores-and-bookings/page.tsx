import ServicePage from "@/components/ServicePage";
import { internalMetadata } from "@/lib/site-metadata";

export const metadata = internalMetadata("en", "tienda");

export default function Page() {
  return <ServicePage locale="en" service="tienda" />;
}
