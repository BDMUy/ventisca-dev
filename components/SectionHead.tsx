export default function SectionHead({
  number,
  label,
  title,
  titleId,
  children,
}: {
  number: string;
  label: string;
  title: React.ReactNode;
  titleId: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className={children ? "lg:col-span-7" : "lg:col-span-12"}>
        <p className="kicker" data-reveal>
          <span aria-hidden="true">{number} · </span>
          {label}
        </p>
        <h2 id={titleId} className="mt-4 text-h2" data-reveal="mask">
          {title}
        </h2>
      </div>
      {children && <div className="max-w-prose text-body-lg text-fg-muted lg:col-span-5" data-reveal>{children}</div>}
    </div>
  );
}
