"use client";

import { useEffect, useRef, useState } from "react";

type Step = { title: string; text: string };

// La línea de pasos se llena al bajar y cada paso se "enciende" cuando la línea lo
// alcanza (en una columna, cuando el paso cruza el 70 % de la pantalla). El primer
// render es el estado apagado, idéntico al de siempre: sin JavaScript no se atenúa nada.
export default function ProcessTrack({ steps }: { steps: Step[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    let frame = 0;

    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      let count = 0;
      if (wide.matches) {
        const progress = Math.min(1, Math.max(0, (vh * 0.8 - ol.getBoundingClientRect().top) / (vh * 0.45)));
        ol.style.setProperty("--progress", progress.toFixed(3));
        if (progress > 0) {
          count = steps.filter((_, index) => progress >= (index / (steps.length - 1)) * 0.98).length;
        }
      } else {
        ol.style.setProperty("--progress", "0");
        ol.querySelectorAll(":scope > li").forEach((item) => {
          if (item.getBoundingClientRect().top < vh * 0.7) count += 1;
        });
      }
      setActive(count);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [steps]);

  return (
    <ol ref={list} className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      <span className="absolute top-7 right-0 left-0 hidden h-[3px] bg-border-subtle lg:block" aria-hidden="true" />
      <span
        className="absolute top-7 right-0 left-0 hidden h-[3px] origin-left bg-primary transition-transform duration-120 ease-viento motion-reduce:transition-none lg:block"
        style={{ transform: "scaleX(var(--progress, 0))" }}
        aria-hidden="true"
      />
      {steps.map((step, index) => {
        const on = index < active;
        return (
          <li key={step.title} className="relative" data-reveal>
            <span
              className={`relative grid size-14 place-items-center border-3 border-fg font-mono text-[1.0625rem] font-bold transition-[background-color,color,box-shadow,translate] duration-320 ease-viento motion-reduce:transition-none ${
                on ? "-translate-x-1 -translate-y-1 bg-primary text-primary-fg shadow-hard-accent" : "bg-bg text-accent-text shadow-hard-sm"
              }`}
              aria-hidden="true"
            >
              0{index + 1}
            </span>
            <h3 className="mt-6 text-h4">{step.title}</h3>
            <p className="mt-3 max-w-[30ch] text-fg-muted">{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
