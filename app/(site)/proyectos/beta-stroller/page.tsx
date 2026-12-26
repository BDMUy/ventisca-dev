import CasePage from "@/components/CasePage";
import { internalMetadata } from "@/lib/site-metadata";

export const metadata = internalMetadata("es", "beta-stroller");

export default function Page() {
  return <CasePage locale="es" />;
}
