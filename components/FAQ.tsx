import FaqList from "./FaqList";
import SectionHead from "./SectionHead";
import type { Dictionary } from "@/content";
import { getPrices } from "@/data/config";
import { fill, type Locale } from "@/lib/i18n";

export default function FAQ({ t, locale }: { t: Dictionary["faq"]; locale: Locale }) {
  const prices = getPrices(locale);
  return (
    <section id="preguntas" className="border-y-3 border-fg bg-surface py-section" aria-labelledby="faq-title">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHead section="preguntas" label={t.label} title={t.title} titleId="faq-title" />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <FaqList items={t.items.map(({ question, answer }) => ({ question, answer: fill(answer, prices) }))} />
        </div>
      </div>
    </section>
  );
}
