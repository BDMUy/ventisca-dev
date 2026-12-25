import Navbar from "./Navbar";
import Hero from "./Hero";
import Services from "./Services";
import About from "./About";
import Process from "./Process";
import Projects from "./Projects";
import Demos from "./Demos";
import FAQ from "./FAQ";
import Contact from "./Contact";
import Footer from "./Footer";
import MobileStickyCTA from "./MobileStickyCTA";
import PortfolioMotion from "./PortfolioMotion";
import FlowLines from "./FlowLines";
import { dictionaries } from "@/content";
import { getProjects } from "@/data/projects";
import { profileLinks, siteConfig } from "@/data/config";
import { homePath, type Locale } from "@/lib/i18n";
import ogImage from "@/app/(site)/opengraph-image.png";

export default function Landing({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const projects = getProjects(locale);
  const pageUrl = `${siteConfig.url}${locale === "es" ? "" : homePath[locale]}`;

  // Datos estructurados: solo hechos de data/config.ts, sin reseñas ni puntajes.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#ventisca`,
        name: siteConfig.name,
        slogan: t.meta.ogTitle,
        description: t.meta.description,
        url: pageUrl,
        inLanguage: locale,
        ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
        telephone: siteConfig.contact.whatsapp.replace(/\s/g, ""),
        logo: `${siteConfig.url}/icon-512.png`,
        image: `${siteConfig.url}${ogImage.src}`,
        ...(profileLinks.length ? { sameAs: profileLinks.map((profile) => profile.href) } : {}),
        address: { "@type": "PostalAddress", addressLocality: "Montevideo", addressCountry: "UY" },
        areaServed: [
          { "@type": "Country", name: "Uruguay" },
          { "@type": "Country", name: "Argentina" },
          { "@type": "Country", name: "Spain" },
          { "@type": "Place", name: "Latin America" },
        ],
        availableLanguage: ["es", "en"],
        founder: { "@id": `${siteConfig.url}/#bruno` },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#bruno`,
        name: siteConfig.personName,
        jobTitle: locale === "es" ? "Desarrollador web" : "Web developer",
        worksFor: { "@id": `${siteConfig.url}/#ventisca` },
        knowsAbout: siteConfig.stack,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a
        href="#contenido"
        className="fixed top-3 left-3 z-50 border-2 border-fg bg-primary px-4 py-3 font-display font-extrabold text-primary-fg [clip-path:inset(50%)] focus-visible:[clip-path:none]"
      >
        {t.skipLink}
      </a>
      <FlowLines />
      <Navbar locale={locale} t={t.nav} theme={t.theme} contactCta={t.nav.contact} />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero t={t.hero} contactCta={t.contactCta} />
        {/* Mismo orden que lib/sections.ts. */}
        <Services t={t.services} />
        <Projects t={t.projects} projects={projects} />
        <About t={t.about} />
        <Process t={t.process} />
        <Demos t={t.demos} />
        <FAQ t={t.faq} />
        <Contact t={t.contact} locale={locale} projects={projects} />
      </main>
      <Footer t={t.footer} locale={locale} contactCta={t.nav.contact} />
      <MobileStickyCTA label={t.contactCta} />
      <PortfolioMotion />
    </>
  );
}
