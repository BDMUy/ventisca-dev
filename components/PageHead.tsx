import { ArrowRight } from "lucide-react";
import { pagesCopy } from "@/content/pages";
import { dictionaries } from "@/content";
import { homePath, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  name: string;
  title: string;
  lead: string;
  // Enlace secundario, al lado del botón de contacto.
  secondary: React.ReactNode;
  // Columna derecha: datos del servicio o captura del caso.
  children: React.ReactNode;
};

// Encabezado de las páginas internas: ruta, titular, bajada y contacto.
export default function PageHead({ locale, name, title, lead, secondary, children }: Props) {
  const { labels } = pagesCopy[locale];
  return (
    <section id="inicio" className="relative" aria-labelledby="page-title">
      <div className="container-site grid gap-12 pt-10 pb-16 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-14 lg:pb-24">
        <div className="min-w-0 lg:col-span-7">
          <nav aria-label={labels.breadcrumb}>
            {/* Siempre en una línea: si salta a dos mientras carga la tipografía, empuja el titular. */}
            <ol className="kicker flex items-center gap-x-3">
              <li>
                {/* <a> como en el resto del sitio: la portada arranca sus animaciones al cargar. */}
                <a href={homePath[locale]} className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4 hover:decoration-3">
                  {labels.home}
                </a>
              </li>
              <li className="flex min-w-0 items-center gap-x-3">
                <span aria-hidden="true">/</span>
                <span className="truncate" aria-current="page">
                  {name}
                </span>
              </li>
            </ol>
          </nav>
          <h1 id="page-title" className="mt-4 text-h1">
            {title}
          </h1>
          <p className="hero-in-lcp mt-6 max-w-[56ch] text-body-lg text-fg-muted">{lead}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#contacto" className="btn btn-primary hero-cta" data-magnetic>
              {dictionaries[locale].contactCta}
              <ArrowRight aria-hidden="true" strokeWidth={2} absoluteStrokeWidth />
            </a>
            {secondary}
          </div>
        </div>
        <div className="min-w-0 lg:col-span-5">{children}</div>
      </div>
      <div className="h-1 bg-grad-marca" aria-hidden="true" />
    </section>
  );
}

export function Facts({ items, className }: { items: { label: string; value: string }[]; className: string }) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.label}>
          <dt className="font-mono text-label font-bold text-fg-muted">{item.label}</dt>
          <dd className="mt-1.5 font-display text-h6 leading-snug">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
