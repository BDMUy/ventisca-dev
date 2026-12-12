import { ArrowRight, ArrowUpRight, Building2, Clock, LayoutDashboard, Megaphone, Store, Wrench } from "lucide-react";
import SectionHead from "./SectionHead";
import { formatPriceFrom, pricing } from "@/data/config";
import type { Dictionary } from "@/content";

// Cada servicio apunta a su mejor prueba: el proyecto publicado o una demo.
const services = [
  { key: "tienda", icon: Store, href: "#proyecto-beta-stroller", live: "https://betastroller.com" },
  { key: "institucional", icon: Building2, href: "/demos/gastronomia" },
  { key: "sistema", icon: LayoutDashboard, href: "/demos/panel" },
  { key: "campana", icon: Megaphone, href: "/demos/turnos" },
] as const;

const iconProps = { "aria-hidden": true, strokeWidth: 2, absoluteStrokeWidth: true } as const;

export default function Services({ t, number }: { t: Dictionary["services"]; number: string }) {
  const maintenancePrice = formatPriceFrom(pricing.mantenimiento, t.priceFrom, t.perMonth);
  return (
    <section id="servicios" className="py-section" aria-labelledby="services-title">
      <div className="container-site">
        <SectionHead number={number} label={t.label} title={t.title} titleId="services-title">
          <p>{t.intro}</p>
        </SectionHead>

        {/* Cada tarjeta comparte las filas de la grilla (subgrid): título, texto, plazo y
            enlace quedan a la misma altura en las cuatro. La tarjeta entera lleva a su prueba. */}
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {services.map(({ key, icon: Icon, href, ...service }, index) => {
            const item = t.items[key];
            const price = formatPriceFrom(pricing[key], t.priceFrom);
            const proofWords = item.proof.split(" ");
            const lastWord = proofWords.pop();
            return (
              <li key={key} className="card card-lift group relative row-span-5 grid grid-rows-subgrid gap-y-0 p-6" data-reveal="card">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-label font-bold text-accent-text" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <Icon className="size-7 text-fg transition-transform duration-320 ease-viento group-hover:-rotate-8 group-hover:scale-110" {...iconProps} />
                </div>
                <h3 className="mt-8 text-h5">{item.title}</h3>
                <p className="mt-3 text-fg-muted">{item.text}</p>
                <div className="mt-5">
                  <p className="flex gap-2 text-small">
                    <Clock className="mt-0.5 size-4 flex-none text-accent-text" {...iconProps} />
                    <span>
                      <span className="sr-only">{t.timeLabel}: </span>
                      {item.time}
                    </span>
                  </p>
                  {price && <p className="mt-3 font-mono text-label font-bold text-fg">{price}</p>}
                </div>
                <div className="mt-5 flex flex-col items-start gap-1">
                  <a href={href} className="btn-ghost after:absolute after:inset-0">
                    <span>
                      {proofWords.join(" ")}{" "}
                      <span className="whitespace-nowrap">
                        {lastWord}
                        <ArrowRight className="ml-2 inline-block align-[-0.2em] transition-transform duration-200 ease-viento group-hover:translate-x-1" {...iconProps} />
                      </span>
                    </span>
                  </a>
                  {"live" in service && (
                    <a href={service.live} target="_blank" rel="noopener noreferrer" className="text-link relative inline-flex min-h-11 items-center gap-1.5 text-small">
                      {t.live}
                      <ArrowUpRight className="size-4" {...iconProps} />
                      <span className="sr-only">{t.newTab}</span>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-3 border-2 border-dashed border-border p-5 sm:flex-row sm:items-center sm:gap-5" data-reveal>
          <Wrench className="size-6 flex-none text-accent-text" {...iconProps} />
          <p>
            <strong className="font-display font-bold">{t.maintenanceTitle}</strong> <span className="text-fg-muted">{t.maintenanceText}</span>
            {maintenancePrice && <span className="mt-1 block font-mono text-label font-bold text-fg sm:mt-0 sm:ml-2 sm:inline">{maintenancePrice}.</span>}
          </p>
        </div>
      </div>
    </section>
  );
}
