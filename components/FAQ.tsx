import { Plus } from "lucide-react";
import SectionHead from "./SectionHead";
import { fill } from "@/lib/i18n";
import type { Dictionary } from "@/content";
import { formatPriceFrom, pricing } from "@/data/config";

type Props = { t: Dictionary["faq"] };

function buildFaqs(t: Dictionary["faq"]) {
  const priceGuide = (["campana", "institucional", "tienda", "sistema"] as const)
    .filter((key) => pricing[key])
    .map((key) => `${t.priceLabels[key]}, ${formatPriceFrom(pricing[key], t.priceFrom)}`);
  const priceAnswer = (priceGuide.length ? fill(t.priceIntro, { list: priceGuide.join("; ") }) : t.priceNone) + t.priceClose;
  return [{ question: t.priceQuestion, answer: priceAnswer }, ...t.items];
}

// <details> nativo: abre sin JavaScript, el buscador del navegador encuentra las
// respuestas y el atributo name deja una sola abierta. La animación está en site.css.
export default function FAQ({ t }: Props) {
  return (
    <section id="preguntas" className="border-y-3 border-fg bg-surface py-section" aria-labelledby="faq-title">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHead section="preguntas" label={t.label} title={t.title} titleId="faq-title" />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          {buildFaqs(t).map((faq) => (
            <details key={faq.question} name="faq" className="faq group border-3 border-fg bg-bg" data-reveal>
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 px-5 py-4">
                <h3 className="text-h6">{faq.question}</h3>
                <Plus
                  className="size-6 flex-none text-accent-text transition-transform duration-320 ease-viento group-open:rotate-45"
                  aria-hidden="true"
                  strokeWidth={2}
                  absoluteStrokeWidth
                />
              </summary>
              <p className="px-5 pb-6 text-fg-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
