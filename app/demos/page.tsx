import { redirect } from "next/navigation";

// No hay índice de demos a propósito: una grilla de ejemplos con su propia
// página es exactamente el catálogo de plantillas que PRODUCT.md descarta.
// Se entra por la sección de la landing o por el enlace directo a cada una.
export default function DemosIndex() {
  redirect("/#demos");
}
