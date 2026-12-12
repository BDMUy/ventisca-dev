"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHead from "./SectionHead";
import { fill } from "@/lib/i18n";
import type { Dictionary } from "@/content";
import { formatPriceFrom, pricing } from "@/data/config";

type Props = { t: Dictionary["faq"]; number: string };

function buildFaqs(t: Dictionary["faq"]) {
  const priceGuide = (["campana", "institucional", "tienda", "sistema"] as const)
    .filter((key) => pricing[key])
    .map((key) => `${t.priceLabels[key]}, ${formatPriceFrom(pricing[key], t.priceFrom)}`);
  const priceAnswer = (priceGuide.length ? fill(t.priceIntro, { list: priceGuide.join("; ") }) : t.priceNone) + t.priceClose;
  return [{ question: t.priceQuestion, answer: priceAnswer }, ...t.items];
}

export default function FAQ({ t, number }: Props) {
  const [openIndex, setOpenIndex] = useState(-1);
  const faqs = buildFaqs(t);

  return (
    <section id="preguntas" className="border-y-3 border-fg bg-surface py-section" aria-labelledby="faq-title">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHead number={number} label={t.label} title={t.title} titleId="faq-title" />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;
            return (
              <div key={faq.question} className={`border-3 border-fg bg-bg transition-shadow duration-200 ${isOpen ? "shadow-hard" : ""}`}>
                <h3>
                  <button
                    type="button"
                    className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-h6"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <Plus
                      className={`size-6 flex-none text-accent-text transition-transform duration-320 ease-viento ${isOpen ? "rotate-45" : ""}`}
                      aria-hidden="true"
                      strokeWidth={2}
                      absoluteStrokeWidth
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  className={`grid transition-[grid-template-rows] duration-320 ease-viento ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  inert={!isOpen}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 text-fg-muted">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
