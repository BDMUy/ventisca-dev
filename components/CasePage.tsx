import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Contact from "./Contact";
import Laptop from "./Laptop";
import PageHead, { Facts } from "./PageHead";
import SiteFrame from "./SiteFrame";
import { dictionaries } from "@/content";
import { pagesCopy } from "@/content/pages";
import { betaStrollerUrl, getProjects } from "@/data/projects";
import type { Locale } from "@/lib/i18n";
import { pagePaths } from "@/lib/pages";
import { caseGraph } from "@/lib/structured-data";

const iconProps = { "aria-hidden": true, strokeWidth: 2, absoluteStrokeWidth: true } as const;
const images = "/images/beta-stroller";
// Una captura por paso, en el orden de content/pages: solo pantallas públicas.
const stepImages = ["catalogo", "fechas", "precios", "reserva"];

export default function CasePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const { case: copy, labels } = pagesCopy[locale];
  const projects = getProjects(locale);
  const home = projects.find((project) => project.id === "beta-stroller")?.screens[0];

  const live = (
    <a href={betaStrollerUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" data-track-project>
      {labels.live}
      <ArrowUpRight {...iconProps} />
      <span className="sr-only">{labels.newTab}</span>
    </a>
  );

  return (
    <SiteFrame locale={locale} paths={pagePaths["beta-stroller"]} graph={caseGraph(locale, betaStrollerUrl)} parentSection="proyectos">
      <PageHead locale={locale} name={copy.name} title={copy.title} lead={copy.lead} secondary={live}>
        {home && (
          <Laptop>
            <Image src={home.src} alt={home.alt} width={1600} height={900} loading="eager" sizes="(max-width: 1024px) 90vw, 31rem" className="block h-auto w-full rounded-[0.35rem]" />
          </Laptop>
        )}
      </PageHead>

      <div className="container-site pt-12 lg:pt-16">
        <Facts items={copy.facts} className="grid gap-6 sm:grid-cols-3 sm:gap-8" />
      </div>

      <section id="reserva" className="py-section" aria-labelledby="steps-title">
        <div className="container-site">
          <h2 id="steps-title" className="text-h2" data-reveal="mask">
            {copy.stepsTitle}
          </h2>
          {/* Numerados porque son los pasos reales de una reserva, en orden. */}
          <ol className="mt-12 space-y-16 lg:space-y-24">
            {copy.steps.map((step, index) => (
              <li key={step.title} className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-14">
                <div className={index % 2 ? "lg:order-2 lg:col-span-4" : "lg:col-span-4"} data-reveal>
                  <span className="font-mono text-h4 font-bold text-accent-text" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3 className="mt-2 text-h4">{step.title}</h3>
                  <p className="mt-3 text-body-lg text-fg-muted">{step.text}</p>
                </div>
                <div className="border-3 border-fg lg:col-span-8" data-reveal>
                  <Image
                    src={`${images}/${stepImages[index]}.webp`}
                    alt={step.alt}
                    width={1600}
                    height={900}
                    sizes="(max-width: 1024px) 90vw, 48rem"
                    className="block h-auto w-full"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="panel" className="border-y-3 border-fg bg-surface py-section" aria-labelledby="behind-title">
        <div className="container-site grid items-center gap-10 md:grid-cols-12 lg:gap-14">
          <div className="md:col-span-7 lg:col-span-8" data-reveal>
            <h2 id="behind-title" className="text-h2">
              {copy.behind.title}
            </h2>
            <p className="mt-5 max-w-prose text-body-lg text-fg-muted">{copy.behind.text}</p>
            <p className="mt-10 font-display text-h5">{copy.behind.question}</p>
            <a href={pagePaths.tienda[locale]} className="btn-ghost mt-3">
              {copy.behind.link}
              <ArrowRight {...iconProps} />
            </a>
          </div>
          <div className="mx-auto w-full max-w-56 rounded-[1.75rem] border-3 border-fg bg-tormenta-950 p-2 md:col-span-5 lg:col-span-4" data-reveal>
            <Image
              src={`${images}/movil-producto.webp`}
              alt={copy.behind.phoneAlt}
              width={600}
              height={1298}
              sizes="14rem"
              className="block h-auto w-full rounded-[1.25rem]"
            />
          </div>
        </div>
      </section>

      <Contact t={t.contact} locale={locale} projects={projects} preset="tienda" />
    </SiteFrame>
  );
}
