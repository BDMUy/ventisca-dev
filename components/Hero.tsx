import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/content";

// Cada palabra sube desde abajo de su propia máscara; el texto del h1 queda intacto.
function Word({ i, children }: { i: number; children: string }) {
  return (
    <span className="hero-word" style={{ "--i": i } as React.CSSProperties}>
      <span>{children}</span>
    </span>
  );
}

const delay = (ms: number) => ({ "--d": ms }) as React.CSSProperties;

// Hero solo tipográfico: sin ilustración, el titular y las pruebas hacen el trabajo.
export default function Hero({ t, contactCta }: { t: Dictionary["hero"]; contactCta: string }) {
  const [w0, w1, w2, w3] = t.words;
  return (
    <section id="inicio" className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="container-site grid items-end gap-12 pt-16 pb-20 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-28">
        <div className="lg:col-span-8">
          {/* El rótulo va dentro del h1: el lema solo no dice qué se ofrece ni dónde. */}
          <h1 id="hero-title">
            <span className="kicker hero-in block">
              <span aria-hidden="true">01 · </span>
              {t.kicker} <span className="max-sm:mt-1.5 max-sm:block">
                <span className="max-sm:hidden">· </span>
                {t.place}
              </span>
            </span>{" "}
            <span className="mt-6 block text-display">
              <Word i={0}>{w0}</Word> <Word i={1}>{w1}</Word>{" "}
              <span className="hero-underline">
                <Word i={2}>{w2}</Word> <Word i={3}>{w3}</Word>
              </span>
            </span>
          </h1>
          <p className="hero-in-lcp mt-8 max-w-[44ch] text-body-lg text-fg-muted">{t.lead}</p>
          <div className="hero-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" style={delay(400)}>
            <a href="#contacto" className="btn btn-primary hero-cta" data-magnetic>
              {contactCta}
              <ArrowRight aria-hidden="true" strokeWidth={2} absoluteStrokeWidth />
            </a>
            <a href="#proyectos" className="btn-ghost">
              {t.secondary}
            </a>
          </div>
        </div>
        <ul className="hero-in grid gap-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1" style={delay(260)}>
          {t.proofs.map((proof) => (
            <li key={proof} className="flex items-center gap-4 border-3 border-fg bg-surface px-5 py-4">
              <span className="size-2.5 flex-none bg-accent-text" aria-hidden="true" />
              <span className="font-display font-bold leading-snug">{proof}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-1 bg-grad-marca" aria-hidden="true" />
    </section>
  );
}
