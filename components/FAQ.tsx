import FaqList from "./FaqList";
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

export default function FAQ({ t }: Props) {
  return (
    <section id="preguntas" className="border-y-3 border-fg bg-surface py-section" aria-labelledby="faq-title">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHead section="preguntas" label={t.label} title={t.title} titleId="faq-title" />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <FaqList items={buildFaqs(t)} />
        </div>
      </div>
    </section>
  );
}
