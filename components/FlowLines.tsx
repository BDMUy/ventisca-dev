import { HEIGHT, TILE } from "@/lib/flow-lines";

// Textura de fondo: líneas de flujo tipo isobaras. Los trazos están en
// /lineas.svg (lib/flow-lines.ts); acá solo se colocan dos tiles seguidos.
function Layer({ id }: { id: "far" | "near" }) {
  return (
    <div className={`flow-layer flow-${id}`}>
      <svg viewBox={`0 0 ${TILE * 2} ${HEIGHT}`} preserveAspectRatio="none" focusable="false">
        <use href={`/lineas.svg#${id}`} />
        <use href={`/lineas.svg#${id}`} x={TILE} />
      </svg>
    </div>
  );
}

export default function FlowLines() {
  return (
    <div className="flow-lines" aria-hidden="true">
      <Layer id="far" />
      <Layer id="near" />
    </div>
  );
}
