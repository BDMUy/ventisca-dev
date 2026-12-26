"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Dictionary } from "@/content";
import { homePath, htmlLang, otherLocale, type Locale } from "@/lib/i18n";
import { menuSections, sectionNumber, type SectionId } from "@/lib/sections";
import ThemeToggle from "./ThemeToggle";

type Props = {
  locale: Locale;
  t: Dictionary["nav"];
  theme: Dictionary["theme"];
  contactCta: string;
  // Esta misma página en el otro idioma.
  alternatePath: string;
  // En las páginas internas: la sección de la portada a la que pertenecen. Los
  // enlaces del menú vuelven a la portada y esa sección queda marcada.
  parentSection?: SectionId;
};

export default function Navbar({ locale, t, theme, contactCta, alternatePath, parentSection }: Props) {
  const NAV_LINKS = menuSections.map((section) => ({ section, label: t.links[section] }));
  const target = otherLocale(locale);
  const home = parentSection ? homePath[locale] : "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(parentSection ?? "inicio");
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (parentSection) return;
    const sectionIds = ["inicio", "contacto", ...menuSections];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [parentSection]);

  const close = () => setMenuOpen(false);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b-3 border-fg">
      {/* El desenfoque va en una capa aparte: en el header volvería al menú fijo relativo a él. */}
      <div className="absolute inset-0 -z-10 bg-bg/90 backdrop-blur-sm" aria-hidden="true" />
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 lg:h-[5.25rem]">
        <a href={home || "#inicio"} className="flex-none" aria-label={t.home} onClick={close}>
          {/* El logo va siempre como SVG con las letras a curvas. */}
          {/* En mobile el logo es el elemento LCP: prioridad alta para la versión del tema por defecto. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="h-8 w-auto light:hidden max-[359px]:h-6 sm:h-10" src="/logo-ventisca.svg" alt="" width={463} height={100} fetchPriority="high" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hidden h-8 w-auto light:block max-[359px]:h-6 sm:h-10" src="/logo-ventisca-claro.svg" alt="" width={463} height={100} fetchPriority="low" />
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label={t.main}>
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.section;
              return (
                <a
                  key={link.section}
                  href={`${home}#${link.section}`}
                  className={`py-2 text-[0.9375rem] font-semibold whitespace-nowrap underline-offset-[10px] transition-colors duration-200 hover:text-fg ${
                    active ? "text-fg underline decoration-accent-text decoration-3" : "text-fg-muted"
                  }`}
                  aria-current={active ? "location" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
            <a href="#contacto" className="btn btn-primary btn-sm ml-2" aria-current={activeSection === "contacto" ? "location" : undefined}>
              {contactCta}
            </a>
          </nav>

          {/* <a> y no <Link>: cada idioma tiene su propio layout raíz y recarga el documento. */}
          <a
            href={alternatePath}
            hrefLang={htmlLang[target]}
            lang={htmlLang[target]}
            className="theme-toggle font-mono text-label font-bold"
            aria-label={`${t.switchLabel} · ${t.switchAria}`}
            title={t.switchAria}
          >
            {t.switchLabel}
          </a>
          <ThemeToggle t={theme} />

          <button
            ref={menuButtonRef}
            className="theme-toggle lg:hidden"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X aria-hidden="true" strokeWidth={2} absoluteStrokeWidth /> : <Menu aria-hidden="true" strokeWidth={2} absoluteStrokeWidth />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="fixed inset-x-0 top-[calc(4.5rem+3px)] bottom-0 overflow-y-auto bg-tormenta-950 light:bg-bg lg:hidden"
          aria-label={t.mobile}
        >
          <ol className="container-site flex flex-col py-6">
            {NAV_LINKS.map((link, index) => (
              <li key={link.section} className="border-b-2 border-border-subtle motion-safe:animate-gust-in" style={{ animationDelay: `${index * 60}ms` }}>
                <a
                  href={`${home}#${link.section}`}
                  onClick={close}
                  className="flex min-h-16 items-baseline gap-4 py-3 font-display text-h4"
                  aria-current={activeSection === link.section ? "location" : undefined}
                >
                  <span className="font-mono text-label text-accent-text" aria-hidden="true">
                    {sectionNumber(link.section)}
                  </span>
                  <span className={activeSection === link.section ? "underline decoration-accent-text decoration-3 underline-offset-8" : ""}>{link.label}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="container-site pb-10">
            <a href="#contacto" className="btn btn-primary w-full" onClick={close}>
              {contactCta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
