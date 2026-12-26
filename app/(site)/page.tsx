import Landing from "@/components/Landing";
import { homeMetadata } from "@/lib/site-metadata";

// Canonical, hreflang y datos para compartir van en cada página: en un layout los heredarían las demás.
export const metadata = homeMetadata("es");

export default function HomePage() {
  return <Landing locale="es" />;
}
