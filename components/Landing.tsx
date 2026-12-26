import SiteFrame from "./SiteFrame";
import Hero from "./Hero";
import Services from "./Services";
import About from "./About";
import Process from "./Process";
import Projects from "./Projects";
import Demos from "./Demos";
import FAQ from "./FAQ";
import Contact from "./Contact";
import { dictionaries } from "@/content";
import { getProjects } from "@/data/projects";
import { homePath, type Locale } from "@/lib/i18n";
import { homeGraph } from "@/lib/structured-data";

export default function Landing({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const projects = getProjects(locale);

  return (
    <SiteFrame locale={locale} paths={homePath} graph={homeGraph(locale)}>
      <Hero t={t.hero} contactCta={t.contactCta} />
      {/* Mismo orden que lib/sections.ts. */}
      <Services t={t.services} locale={locale} />
      <Projects t={t.projects} projects={projects} />
      <About t={t.about} />
      <Process t={t.process} />
      <Demos t={t.demos} />
      <FAQ t={t.faq} locale={locale} />
      <Contact t={t.contact} locale={locale} projects={projects} />
    </SiteFrame>
  );
}
