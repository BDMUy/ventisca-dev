import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import Contact from "./Contact";
import FaqList from "./FaqList";
import Laptop from "./Laptop";
import PageHead, { Facts } from "./PageHead";
import SiteFrame from "./SiteFrame";
import { dictionaries } from "@/content";
import { pagesCopy } from "@/content/pages";
import { getPrices } from "@/data/config";
import { betaStrollerUrl, getProjects } from "@/data/projects";
import { fill, type Locale } from "@/lib/i18n";
import { pagePaths, type ServicePageId } from "@/lib/pages";
import { serviceGraph } from "@/lib/structured-data";

const iconProps = { "aria-hidden": true, strokeWidth: 2, absoluteStrokeWidth: true } as const;

// La prueba de cada servicio: el proyecto publicado o una demo, con su captura.
const proofs: Record<ServicePageId, { image: string; height: number; demo?: string }> = {
  tienda: { image: "/images/beta-stroller/fechas.webp", height: 900 },
  institucional: { image: "/images/demos/gastronomia.webp", height: 960, demo: "/demos/gastronomia" },
  sistema: { image: "/images/demos/panel.webp", height: 960, demo: "/demos/panel" },
};

export default function ServicePage({ locale, service }: { locale: Locale; service: ServicePageId }) {
  const t = dictionaries[locale];
  const { labels, services } = pagesCopy[locale];
  const copy = services[service];
  const proof = proofs[service];
  const projects = getProjects(locale);
  const prices = getPrices(locale);
  const facts = copy.facts.map(({ label, value }) => ({ label, value: fill(value, prices) }));
  const faqs = copy.faqs.map(({ question, answer }) => ({ question, answer: fill(answer, prices) }));
  const proofHref = proof.demo ?? pagePaths["beta-stroller"][locale];
  const proofLabel = proof.demo ? labels.seeDemo : labels.seeCase;

  return (
    <SiteFrame locale={locale} paths={pagePaths[service]} graph={serviceGraph(locale, service)} parentSection="servicios">
      <PageHead
        locale={locale}
        name={copy.name}
        title={copy.title}
        lead={copy.lead}
        secondary={
          <a href="#incluye" className="btn-ghost">
            {labels.includes}
          </a>
        }
      >
        <Facts items={facts} className="space-y-6 border-l-3 border-accent-text pl-6" />
      </PageHead>

      <section id="prueba" className="border-b-3 border-fg bg-surface py-section" aria-labelledby="proof-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7" data-reveal>
            <Laptop>
              <Image
                src={proof.image}
                alt={copy.proof.alt}
                width={1600}
                height={proof.height}
                sizes="(max-width: 1024px) 90vw, 44rem"
                className="block h-auto w-full rounded-[0.35rem]"
              />
            </Laptop>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <span className={proof.demo ? "badge" : "badge badge-solid"}>{proof.demo ? labels.demo : labels.published}</span>
            <h2 id="proof-title" className="mt-5 text-h3">
              {copy.proof.title}
            </h2>
            <p className="mt-4 text-body-lg text-fg-muted">{copy.proof.text}</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              <a href={proofHref} className="btn-ghost">
                {proofLabel}
                <ArrowRight {...iconProps} />
              </a>
              {!proof.demo && (
                <a href={betaStrollerUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" data-track-project>
                  {labels.live}
                  <ArrowUpRight {...iconProps} />
                  <span className="sr-only">{labels.newTab}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="incluye" className="py-section" aria-labelledby="includes-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-14">
          <h2 id="includes-title" className="text-h2 lg:sticky lg:top-28 lg:col-span-4 lg:self-start" data-reveal="mask">
            {labels.includes}.
          </h2>
          <ul className="border-b-2 border-border-subtle lg:col-span-8">
            {copy.includes.map((item) => (
              <li key={item.title} className="grid gap-2 border-t-2 border-border-subtle py-6 sm:grid-cols-[2fr_3fr] sm:gap-8" data-reveal>
                <h3 className="text-h6">{item.title}</h3>
                <p className="text-fg-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="conviene" className="pb-section" aria-labelledby="fit-title">
        <div className="container-site">
          <h2 id="fit-title" className="max-w-[24ch] text-h2" data-reveal="mask">
            {copy.fit.title}
          </h2>
          {/* Lado a lado y con el mismo peso: a quien le alcanza con otra cosa, mejor decírselo. */}
          <div className="mt-10 grid border-3 border-fg bg-bg md:grid-cols-2" data-reveal>
            {([copy.fit.custom, copy.fit.ready] as const).map((option, index) => {
              const Icon = index === 0 ? Check : Minus;
              return (
                <div key={option.title} className={index === 0 ? "bg-surface p-6 sm:p-8" : "border-t-3 border-fg p-6 sm:p-8 md:border-t-0 md:border-l-3"}>
                  <h3 className="text-h5">{option.title}</h3>
                  <ul className="mt-5 space-y-4">
                    {option.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Icon className="mt-1 size-5 flex-none text-accent-text" {...iconProps} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="preguntas" className="border-y-3 border-fg bg-surface py-section" aria-labelledby="faq-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-14">
          <h2 id="faq-title" className="text-h2 lg:col-span-4" data-reveal="mask">
            {labels.questions}
          </h2>
          <div className="space-y-4 lg:col-span-8">
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      <Contact t={t.contact} locale={locale} projects={projects} preset={service} />
    </SiteFrame>
  );
}
