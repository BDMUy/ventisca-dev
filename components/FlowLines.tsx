// Textura de fondo: líneas de flujo tipo isobaras. Se generan en el servidor, sin
// JavaScript en el cliente. Cada línea suma senos cuyos períodos dividen el ancho
// del tile, así dos tiles seguidos empalman sin costura y la deriva puede repetirse.
const TILE = 1440;
const HEIGHT = 900;
const STEP = 40;

type Wave = { k: number; amplitude: number; phase: number; phaseStep: number };

// Cada trazo cubre un solo tile; el segundo se repite con <use> para no duplicar
// los datos en el HTML ni en el payload de React.
function linePath(y: number, index: number, waves: Wave[]) {
  const points: [number, number][] = [];
  for (let x = -STEP; x <= TILE + STEP; x += STEP) {
    let offset = 0;
    for (const wave of waves) {
      offset += wave.amplitude * Math.sin((2 * Math.PI * wave.k * x) / TILE + wave.phase + index * wave.phaseStep);
    }
    points.push([x, y + offset]);
  }

  // Catmull-Rom → Bézier cúbica para que las curvas queden suaves.
  // Enteros: a escala 1:1 la diferencia con un decimal no se ve y el HTML pesa menos.
  const round = (value: number) => Math.round(value);
  let d = `M${round(points[1][0])} ${round(points[1][1])}`;
  for (let i = 1; i < points.length - 2; i++) {
    const [p0, p1, p2, p3] = [points[i - 1], points[i], points[i + 1], points[i + 2]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${round(c1[0])} ${round(c1[1])} ${round(c2[0])} ${round(c2[1])} ${round(p2[0])} ${round(p2[1])}`;
  }
  return d;
}

function layer(count: number, offset: number, waves: Wave[]) {
  const spacing = HEIGHT / count;
  return Array.from({ length: count }, (_, index) => linePath(offset + spacing * (index + 0.5), index, waves));
}

const NEAR = layer(12, 0, [
  { k: 1, amplitude: 58, phase: 0.4, phaseStep: 0.34 },
  { k: 2, amplitude: 22, phase: 1.9, phaseStep: 0.5 },
  { k: 3, amplitude: 8, phase: 0.2, phaseStep: 0.9 },
]);

const FAR = layer(7, 30, [
  { k: 2, amplitude: 46, phase: 2.6, phaseStep: 0.42 },
  { k: 1, amplitude: 30, phase: 0.9, phaseStep: 0.28 },
]);

function Layer({ paths, className }: { paths: string[]; className: string }) {
  const id = `${className}-tile`;
  return (
    <div className={`flow-layer ${className}`}>
      <svg viewBox={`0 0 ${TILE * 2} ${HEIGHT}`} preserveAspectRatio="none" focusable="false">
        <g id={id}>
          {paths.map((d, index) => (
            <path key={index} d={d} />
          ))}
        </g>
        <use href={`#${id}`} x={TILE} />
      </svg>
    </div>
  );
}

export default function FlowLines() {
  return (
    <div className="flow-lines" aria-hidden="true">
      <Layer paths={FAR} className="flow-far" />
      <Layer paths={NEAR} className="flow-near" />
    </div>
  );
}
