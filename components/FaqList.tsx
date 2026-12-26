import { Plus } from "lucide-react";

// <details> nativo: abre sin JavaScript, el buscador del navegador encuentra las
// respuestas y el atributo name deja una sola abierta. La animación está en site.css.
export default function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return items.map((faq) => (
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
  ));
}
