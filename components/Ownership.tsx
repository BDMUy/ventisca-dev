import { KeyRound, Code2, Wrench } from "lucide-react";

const icons = [KeyRound, Wrench, Code2];

export default function Ownership({ title, items }: { title: string; items: { title: string; text: string }[] }) {
  return (
    <section id="entrega" className="mt-20" aria-labelledby="ownership-title">
      <h3 id="ownership-title" className="text-h4">
        {title}
      </h3>
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((item, index) => {
          const Icon = icons[index] ?? KeyRound;
          return (
            <li key={item.title} className="border-3 border-fg bg-surface p-6" data-reveal="card">
              <Icon className="size-6 text-accent-text" aria-hidden="true" strokeWidth={2} absoluteStrokeWidth />
              <h4 className="mt-5 text-h6">{item.title}</h4>
              <p className="mt-2 text-fg-muted">{item.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
