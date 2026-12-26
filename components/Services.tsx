import { ArrowRight, Building2, Clock, LayoutDashboard, Megaphone, Store, Wrench } from "lucide-react";
import SectionHead from "./SectionHead";
import { getPrices } from "@/data/config";
import type { Dictionary } from "@/content";
import { fill, type Locale } from "@/lib/i18n";
import { pagePaths } from "@/lib/pages";

// `href` es la mejor prueba de cada servicio: el proyecto publicado o una demo.
export const services = [
  { key: "tienda", icon: Store, href: "#proyecto-beta-stroller" },
  { key: "institucional", icon: Building2, href: "/demos/gastronomia" },
  { key: "sistema", icon: LayoutDashboard, href: "/demos/panel" },
  { key: "campana", icon: Megaphone, href: "/demos/turnos" },
] as const;

const iconProps = { "aria-hidden": true, strokeWidth: 2, absoluteStrokeWidth: true } as const;

export default function Services({ t, locale }: { t: Dictionary["services"]; locale: Locale }) {
  const prices = getPrices(locale);
  return (
    <section id="servicios" className="py-section" aria-labelledby="services-title">
      <div className="container-site">
        <SectionHead section="servicios" label={t.label} title={t.title} titleId="services-title">
          <p>{t.intro}</p>
        </SectionHead>

        {/* Cada tarjeta comparte las filas de la grilla (subgrid): título, texto, plazo,
            precio y enlaces quedan a la misma altura en las cuatro. La tarjeta entera lleva a la
            página del servicio (o a su demo, si no tiene página) y la prueba va aparte. */}
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {services.map(({ key, icon: Icon, href }) => {
            const item = t.items[key];
            const page = key === "campana" ? null : pagePaths[key][locale];
            const words = (page ? item.more : item.proof).split(" ");
            const lastWord = words.pop();
            return (
              <li key={key} id={`servicio-${key}`} className="card card-lift group relative row-span-6 grid grid-rows-subgrid gap-y-0 p-6" data-reveal="card">
                <Icon className="size-8 text-accent-text transition-transform duration-320 ease-viento group-hover:-rotate-8 group-hover:scale-110" {...iconProps} />
                <h3 className="mt-6 text-h5">{item.title}</h3>
                <p className="mt-3 text-fg-muted">{item.text}</p>
                <p className="mt-5 flex gap-2 text-small">
                  <Clock className="mt-0.5 size-4 flex-none text-accent-text" {...iconProps} />
                  <span>
                    <span className="sr-only">{t.timeLabel}: </span>
                    {item.time}
                  </span>
                </p>
                <p className="mt-5">
                  <span className="block font-mono text-label font-bold text-fg-muted">{t.priceLabel}</span>{" "}
                  <span className="mt-1.5 block font-display text-h6 leading-snug">{fill(item.price, prices)}</span>
                </p>
                <div className="mt-5 flex flex-col items-start gap-1">
                  <a href={page ?? href} className="btn-ghost after:absolute after:inset-0">
                    <span>
                      {words.join(" ")}{" "}
                      <span className="whitespace-nowrap">
                        {lastWord}
                        <ArrowRight className="ml-2 inline-block align-[-0.2em] transition-transform duration-200 ease-viento group-hover:translate-x-1" {...iconProps} />
                      </span>
                    </span>
                  </a>
                  {page && (
                    <a href={href} className="text-link relative inline-flex min-h-11 items-center text-small">
                      {item.proof}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 max-w-[80ch] text-small text-fg-muted">{t.priceNote}</p>

        <div className="mt-10 flex flex-col gap-3 border-2 border-dashed border-border p-5 sm:flex-row sm:items-center sm:gap-5" data-reveal>
          <Wrench className="size-6 flex-none text-accent-text" {...iconProps} />
          <p>
            <strong className="font-display font-bold">{t.maintenanceTitle}</strong> <span className="text-fg-muted">{t.maintenanceText}</span>
            <span className="mt-1 block font-mono text-label font-bold text-fg">{fill(t.maintenancePrice, prices)}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
