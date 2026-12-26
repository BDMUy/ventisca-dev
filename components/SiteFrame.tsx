import Navbar from "./Navbar";
import Footer from "./Footer";
import FlowLines from "./FlowLines";
import JsonLd from "./JsonLd";
import MobileStickyCTA from "./MobileStickyCTA";
import PortfolioMotion from "./PortfolioMotion";
import { dictionaries } from "@/content";
import { otherLocale, type Locale } from "@/lib/i18n";
import type { SectionId } from "@/lib/sections";

type Props = {
  locale: Locale;
  // Esta página en cada idioma, para el selector.
  paths: Record<Locale, string>;
  graph: object[];
  // Solo en las páginas internas (ver Navbar).
  parentSection?: SectionId;
  children: React.ReactNode;
};

// Lo que rodea a la portada, los servicios y el caso: menú, pie, fondo y movimiento.
// Adentro espera una sección #inicio con un botón .hero-cta y otra #contacto.
export default function SiteFrame({ locale, paths, graph, parentSection, children }: Props) {
  const t = dictionaries[locale];
  const alternatePath = paths[otherLocale(locale)];
  return (
    <>
      <JsonLd graph={graph} />
      <a
        href="#contenido"
        className="fixed top-3 left-3 z-50 border-2 border-fg bg-primary px-4 py-3 font-display font-extrabold text-primary-fg [clip-path:inset(50%)] focus-visible:[clip-path:none]"
      >
        {t.skipLink}
      </a>
      <FlowLines />
      <Navbar locale={locale} t={t.nav} theme={t.theme} contactCta={t.nav.contact} alternatePath={alternatePath} parentSection={parentSection} />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer t={t.footer} locale={locale} contactCta={t.nav.contact} alternatePath={alternatePath} isHome={!parentSection} />
      <MobileStickyCTA label={t.contactCta} />
      <PortfolioMotion />
    </>
  );
}
