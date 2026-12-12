import { getWhatsAppLink } from "@/data/config";

// Única parte de una demo que habla con la voz de Ventisca, y el único camino
// a WhatsApp en toda la feature.
//
// target="_top" en los dos enlaces: la demo se muestra dentro de un <iframe> en
// la landing, y sin esto el sitio se abriría adentro del recuadro.
// Sin toggle de tema: los HTML de las demos no tienen modo oscuro.
export default function DemoChrome({ businessKind }: { businessKind: string }) {
  return (
    <div className="vt-bar">
      <div className="vt-bar-inner">
        <span className="vt-bar-mark">
          {/* <img> plano y no next/image: las demos no cargan el runtime de imágenes. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/simbolo-min-ventisca.svg" alt="" width={28} height={28} aria-hidden="true" />
          <span className="vt-bar-text">
            <strong>
              <span className="vt-long">Demo de Ventisca</span>
              <span className="vt-short">Demo</span>
            </strong>
            <span className="vt-bar-sub">{businessKind}</span>
          </span>
        </span>
        <span className="vt-bar-links">
          {/* <a> y no <Link> a propósito: una navegación client-side montaría
              el sitio sin recargar el documento, dejando el CSS de la demo
              vivo encima — y si la demo está dentro del iframe de la landing,
              el sitio se abriría adentro del recuadro. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/#demos" target="_top">
            <span className="vt-long">Volver a Ventisca</span>
            <span className="vt-short">
              <span aria-hidden="true">← </span>Volver
            </span>
          </a>
          <a
            className="vt-bar-cta"
            href={getWhatsAppLink("Hola Bruno, vi una de las demos de Ventisca y quiero una web así para mi negocio.")}
            target="_top"
            rel="noopener"
          >
            Quiero una web así <span aria-hidden="true">↗</span>
          </a>
        </span>
      </div>
    </div>
  );
}
