import { sectionNumber, type SectionId } from "@/lib/sections";

// Con `section`, el rótulo lleva su número: solo en la portada, donde las secciones siguen un orden.
export function Kicker({ section, label, ...props }: { section?: SectionId; label: string } & React.ComponentProps<"p">) {
  return (
    <p className="kicker" {...props}>
      {section && <span aria-hidden="true">{sectionNumber(section)} · </span>}
      {label}
    </p>
  );
}

export default function SectionHead({
  section,
  label,
  title,
  titleId,
  children,
}: {
  section: SectionId;
  label: string;
  title: React.ReactNode;
  titleId: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className={children ? "lg:col-span-7" : "lg:col-span-12"}>
        <Kicker section={section} label={label} data-reveal />
        <h2 id={titleId} className="mt-4 text-h2" data-reveal="mask">
          {title}
        </h2>
      </div>
      {children && <div className="max-w-prose text-body-lg text-fg-muted lg:col-span-5" data-reveal>{children}</div>}
    </div>
  );
}
