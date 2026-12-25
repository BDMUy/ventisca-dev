"use client";

import { useEffect } from "react";

// Entradas "viento": solo se anima lo que empieza debajo de la pantalla, una sola
// vez, con 70 ms de escalonado entre hermanos. Lo que espera su entrada queda
// oculto con data-reveal-pending (site.css) desde el principio: así no asoma,
// desaparece y vuelve a entrar. Sin JavaScript no se oculta nada.
// data-reveal elige la variante:
//   ""     → llega desde la izquierda (-32 px → 0).
//   "mask" → titulares: un barrido de izquierda a derecha.
//   "card" → llega y después la sombra dura "se estampa".
// Además mueve las líneas de fondo con el cursor y hace magnéticos los [data-magnetic].
// Las líneas solo se mueven mientras el hero está en pantalla: al bajar quedan quietas.
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const PENDING = "data-reveal-pending";

function reveal(element: Element, order: number) {
  const variant = element.getAttribute("data-reveal");
  const delay = order * 70;

  if (variant === "mask") {
    return element.animate(
      [
        { clipPath: "inset(-0.2em 100% -0.3em 0)", transform: "translateX(-24px)" },
        { clipPath: "inset(-0.2em 0% -0.3em 0)", transform: "translateX(0)" },
      ],
      { duration: 800, delay, easing: EASE, fill: "backwards" }
    );
  }

  if (variant === "card") {
    const shadow = getComputedStyle(element).boxShadow;
    if (shadow && shadow !== "none") {
      const flat = shadow.replace(/-?\d*\.?\d+px/g, "0px");
      return element.animate(
        [
          { opacity: 0, transform: "translateX(-32px)", boxShadow: flat, offset: 0 },
          { opacity: 1, transform: "translateX(0)", boxShadow: flat, offset: 0.55 },
          { opacity: 1, transform: "translateX(0)", boxShadow: shadow, offset: 1 },
        ],
        { duration: 900, delay, easing: EASE, fill: "backwards" }
      );
    }
  }

  return element.animate(
    [
      { opacity: 0, transform: "translateX(-32px)" },
      { opacity: 1, transform: "translateX(0)" },
    ],
    { duration: 700, delay, easing: EASE, fill: "backwards" }
  );
}

export default function PortfolioMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    const animations = new Map<Element, Animation>();
    const cleanups: (() => void)[] = [];
    let observer: IntersectionObserver | undefined;

    const stop = () => {
      observer?.disconnect();
      document.querySelectorAll(`[${PENDING}]`).forEach((element) => element.removeAttribute(PENDING));
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      cleanups.splice(0).forEach((cleanup) => cleanup());
    };

    const startReveals = () => {
      if (!window.IntersectionObserver || !Element.prototype.animate) return;
      // El margen de arriba no tiene fin: al saltar con un enlace del menú, lo que
      // quedó más arriba también se da por visto y no aparece vacío al volver.
      observer = new IntersectionObserver(
        (entries) => {
          let order = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const element = entry.target;
            observer?.unobserve(element);
            element.removeAttribute(PENDING);
            if (entry.boundingClientRect.bottom <= 0) return;
            const animation = reveal(element, order++);
            animations.set(element, animation);
            animation.onfinish = () => animations.delete(element);
          });
        },
        { rootMargin: "1000000px 0px -8% 0px" }
      );

      document.querySelectorAll("[data-reveal]").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.setAttribute(PENDING, "");
        observer?.observe(element);
      });
    };

    // Deriva de las líneas solo con el hero a la vista. Fuera de él se pausa y se
    // atenúa con data-flow="rest" (ver site.css): la página deja de redibujarse en
    // cada cuadro mientras se lee.
    let flowResting = false;
    const startFlowRest = () => {
      const flow = document.querySelector<HTMLElement>(".flow-lines");
      const hero = document.getElementById("inicio");
      if (!flow || !hero || !window.IntersectionObserver) return;
      const heroObserver = new IntersectionObserver(([entry]) => {
        flowResting = !entry.isIntersecting;
        flow.dataset.flow = flowResting ? "rest" : "hero";
      });
      heroObserver.observe(hero);
      cleanups.push(() => {
        heroObserver.disconnect();
        flowResting = false;
        delete flow.dataset.flow;
      });
    };

    // Parallax de las líneas de fondo: --px/--py entre -1 y 1 según el cursor.
    const startFlowParallax = () => {
      const flow = document.querySelector<HTMLElement>(".flow-lines");
      if (!flow) return;
      let frame = 0;
      let x = 0;
      let y = 0;
      const apply = () => {
        frame = 0;
        flow.style.setProperty("--px", x.toFixed(3));
        flow.style.setProperty("--py", y.toFixed(3));
      };
      const move = (event: PointerEvent) => {
        if (flowResting) return;
        x = (event.clientX / window.innerWidth) * 2 - 1;
        y = (event.clientY / window.innerHeight) * 2 - 1;
        if (!frame) frame = requestAnimationFrame(apply);
      };
      window.addEventListener("pointermove", move, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("pointermove", move);
        cancelAnimationFrame(frame);
        flow.style.removeProperty("--px");
        flow.style.removeProperty("--py");
      });
    };

    // CTA magnético: sigue al puntero hasta 6 px y vuelve al salir.
    const startMagnetic = () => {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((button) => {
        const move = (event: PointerEvent) => {
          const rect = button.getBoundingClientRect();
          const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          button.style.setProperty("--mx", `${(dx * 6).toFixed(1)}px`);
          button.style.setProperty("--my", `${(dy * 6).toFixed(1)}px`);
        };
        const leave = () => {
          button.style.removeProperty("--mx");
          button.style.removeProperty("--my");
        };
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          button.removeEventListener("pointermove", move);
          button.removeEventListener("pointerleave", leave);
          leave();
        });
      });
    };

    const start = () => {
      stop();
      if (reduced.matches) return;
      startReveals();
      startFlowRest();
      if (finePointer.matches) {
        startFlowParallax();
        startMagnetic();
      }
    };

    const revealFocused = (event: FocusEvent) => {
      animations.forEach((animation, element) => {
        if (event.target instanceof Node && element.contains(event.target)) {
          animation.cancel();
          animations.delete(element);
        }
      });
    };

    start();
    reduced.addEventListener("change", start);
    finePointer.addEventListener("change", start);
    document.addEventListener("focusin", revealFocused);
    return () => {
      stop();
      reduced.removeEventListener("change", start);
      finePointer.removeEventListener("change", start);
      document.removeEventListener("focusin", revealFocused);
    };
  }, []);

  return null;
}
