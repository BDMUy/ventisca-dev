"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function MobileStickyCTA({ label }: { label: string }) {
  const [contactVisible, setContactVisible] = useState(false);
  const [heroCtaPassed, setHeroCtaPassed] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contacto");
    const heroCta = document.querySelector("#inicio .hero-cta");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === contact) setContactVisible(entry.isIntersecting);
        if (entry.target === heroCta) {
          setHeroCtaPassed(!entry.isIntersecting && entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0));
        }
      });
    });
    if (contact) observer.observe(contact);
    if (heroCta) observer.observe(heroCta);

    // Con el teclado del celular abierto, el botón taparía el campo.
    const onFocus = (event: FocusEvent) => setTyping(event.target instanceof HTMLElement && event.target.matches("input, textarea, select"));
    const onBlur = () => setTyping(false);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onBlur);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onBlur);
    };
  }, []);

  if (contactVisible || !heroCtaPassed || typing) return null;
  return (
    <div className="fixed inset-x-4 bottom-4 z-30 lg:hidden motion-safe:animate-gust-in">
      <a href="#contacto" className="btn btn-primary w-full">
        {label}
        <ArrowRight aria-hidden="true" strokeWidth={2} absoluteStrokeWidth />
      </a>
    </div>
  );
}
