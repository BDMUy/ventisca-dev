import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { demos } from "@/data/demos";
import SectionHead from "./SectionHead";
import type { Dictionary } from "@/content";



export default function Demos({ t, number }: { t: Dictionary["demos"]; number: string }) {
  return (
    <section id="demos" className="py-section" aria-labelledby="demos-title">
      <div className="container-site">
        <SectionHead number={number} label={t.label} title={t.title} titleId="demos-title">
          <p>{t.intro}</p>
          {t.note && <p className="mt-3 text-small">{t.note}</p>}
        </SectionHead>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:gap-10">
          {demos.map((demo) => (
            <li key={demo.slug}>
              <a
                href={`/demos/${demo.slug}`}
                className="card-lift group flex h-full flex-col border-3 border-fg bg-surface p-5 shadow-hard sm:p-6"
                data-reveal="card"
              >
                <span className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-solid">{t.badge}</span>
                  <span className="kicker">{t.items[demo.slug].kind}</span>
                </span>
                <span className="relative mt-5 block aspect-[16/10] overflow-hidden rounded-md border-2 border-fg" aria-hidden="true">
                  <Image src={`/images/demos/${demo.slug}.webp`} alt="" fill sizes="(max-width: 640px) 90vw, 45vw" className="object-cover object-top" />
                </span>
                <strong className="mt-6 font-display text-h4">{demo.businessName}</strong>
                <span className="mt-2 flex-1 text-fg-muted">{t.items[demo.slug].text}</span>
                <span className="btn-ghost mt-5 self-start">
                  {t.cta}
                  <ArrowRight className="transition-transform duration-200 ease-viento group-hover:translate-x-1" aria-hidden="true" strokeWidth={2} absoluteStrokeWidth />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
