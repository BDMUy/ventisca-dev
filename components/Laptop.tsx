// Notebook dibujada con CSS para enmarcar capturas: pantalla y base.
export default function Laptop({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="rounded-t-[1rem] border-3 border-fg bg-tormenta-950 p-[2%] pb-[2.6%]">{children}</div>
      <div className="relative -mx-[3%] h-3 rounded-b-[0.9rem] border-3 border-t-0 border-fg bg-surface-2 sm:h-4" aria-hidden="true">
        <span className="absolute top-0 left-1/2 h-1.5 w-[14%] -translate-x-1/2 rounded-b-md bg-border-subtle" />
      </div>
    </>
  );
}
