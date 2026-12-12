import type { Project } from "@/data/projects";

type Props = { testimonial: NonNullable<Project["testimonial"]>; project?: string; className?: string };

// Solo testimonios reales, cargados en data/projects.ts con permiso del cliente.
export default function Testimonial({ testimonial, project, className = "" }: Props) {
  return (
    <figure className={`border-l-3 border-accent-text pl-5 ${className}`}>
      <blockquote className="font-display text-h6 leading-snug">“{testimonial.quote}”</blockquote>
      <figcaption className="mt-3 text-small text-fg-muted">
        <strong className="font-semibold text-fg">{testimonial.author}</strong>
        {[testimonial.role, project].filter(Boolean).map((part) => ` · ${part}`)}
      </figcaption>
    </figure>
  );
}
