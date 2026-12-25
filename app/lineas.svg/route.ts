import { flowLinesSvg } from "@/lib/flow-lines";

// Las curvas del fondo en un archivo aparte, generado en el build: dentro de la
// página se repetían en el HTML y en los datos de React de cada ruta.
export const dynamic = "force-static";

export function GET() {
  return new Response(flowLinesSvg(), { headers: { "Content-Type": "image/svg+xml" } });
}
