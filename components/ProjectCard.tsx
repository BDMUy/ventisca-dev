"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { Project } from "@/data/projects";
import type { Dictionary } from "@/content";
import { getGallerySwipe, type GalleryPointer } from "@/lib/gallery-gesture";
import { fill } from "@/lib/i18n";
import Testimonial from "./Testimonial";

const iconProps = { "aria-hidden": true, strokeWidth: 2, absoluteStrokeWidth: true } as const;
const navButton =
  "grid size-11 flex-none place-items-center border-2 border-fg bg-surface text-fg shadow-hard-sm transition-[transform,box-shadow] duration-120 ease-viento active:translate-x-1 active:translate-y-1 active:shadow-hard-pressed [&_svg]:size-5";

export function projectStage(project: Project, t: Dictionary["projects"]) {
  if (project.kind === "propio") return t.own;
  return project.status === "publicado" ? t.published : t.building;
}

// Ficha de un proyecto: las pantallas reales dentro de una notebook (y del
// celular, si hay captura móvil) y, al costado, lo que gana el negocio.
export default function ProjectCard({ project, t }: { project: Project; t: Dictionary["projects"] }) {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  // Cuando se ve la primera pantalla se piden las demás, así cambiar es inmediato.
  const [preload, setPreload] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dragStart = useRef<GalleryPointer | null>(null);
  const suppressImageClick = useRef(false);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const screen = project.screens[active];
  const total = project.screens.length;
  const usable = total > 0 && !failed[active];
  const counter = `${String(active + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const vars = { title: project.title, caption: screen?.caption ?? "" };

  const goTo = useCallback((direction: -1 | 1) => setActive((current) => (current + direction + total) % total), [total]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusables = () =>
      lightboxRef.current ? Array.from(lightboxRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])')) : [];

    (focusables()[0] ?? lightboxRef.current)?.focus();

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
        return;
      }
      if (event.key === "ArrowLeft" && total > 1) goTo(-1);
      if (event.key === "ArrowRight" && total > 1) goTo(1);
      if (event.key === "Tab") {
        const items = focusables();
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const current = document.activeElement;
        if (event.shiftKey && (current === first || !lightboxRef.current?.contains(current))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && current === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [goTo, lightboxOpen, total]);

  const cancelDrag = () => {
    dragStart.current = null;
    suppressImageClick.current = true;
  };

  const handleDragStart = (event: PointerEvent<HTMLElement>) => {
    if (!event.isPrimary) {
      cancelDrag();
      return;
    }
    suppressImageClick.current = false;
    dragStart.current = null;
    if (event.button !== 0 || (window.visualViewport?.scale ?? 1) > 1) return;
    if (!(event.target instanceof Element) || !event.target.closest(".project-image-button, .project-lightbox-image")) return;
    dragStart.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  };

  const handleDragEnd = (event: PointerEvent<HTMLElement>) => {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;
    dragStart.current = null;
    const end = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    suppressImageClick.current = Math.hypot(start.x - end.x, start.y - end.y) > 12;
    const direction = getGallerySwipe(start, end);
    if (direction && total > 1 && (window.visualViewport?.scale ?? 1) <= 1) goTo(direction);
  };

  return (
    <article className="border-3 border-fg bg-bg p-5 sm:p-7 lg:p-10" id={`ficha-${project.id}`} aria-labelledby={`project-title-${project.id}`}>
      <header className="grid gap-5 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap gap-2">
            <span className={project.status === "publicado" ? "badge badge-solid" : "badge"}>{projectStage(project, t)}</span>
            <span className="badge">{project.category}</span>
          </div>
          <h3 id={`project-title-${project.id}`} className="mt-5 text-h3">
            {project.title}
          </h3>
          <p className="mt-3 max-w-prose text-body-lg text-fg-muted">{project.summary}</p>
        </div>
        {project.liveUrl ? (
          <div className="lg:col-span-4 lg:justify-self-end">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              {t.live}
              <ArrowUpRight {...iconProps} />
              <span className="sr-only">{t.newTab}</span>
            </a>
          </div>
        ) : (
          project.status === "en-construccion" && (
            <p className="font-mono text-caption uppercase tracking-[0.12em] text-fg-muted lg:col-span-4 lg:justify-self-end">{t.buildingNote}</p>
          )
        )}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 lg:col-span-8">
          {/* Escena de dispositivos: notebook con la pantalla elegida y, si hay, el celular encima. */}
          <div
            className={`relative ${project.mobile ? "pr-[16%] pb-[6%]" : ""}`}
            onPointerDown={handleDragStart}
            onPointerUp={handleDragEnd}
            onPointerCancel={cancelDrag}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") cancelDrag();
            }}
          >
            <div className="rounded-t-[1rem] border-3 border-fg bg-tormenta-950 p-[2%] pb-[2.6%]">
              {usable ? (
                <button
                  type="button"
                  className="project-image-button group relative block aspect-video w-full cursor-zoom-in touch-pan-y overflow-hidden rounded-[0.35rem] bg-bg"
                  onClick={(event) => {
                    if (event.detail > 0 && suppressImageClick.current) {
                      suppressImageClick.current = false;
                      return;
                    }
                    setLightboxOpen(true);
                  }}
                  aria-label={fill(t.enlarge, vars)}
                >
                  {project.screens.map((item, index) => {
                    const current = index === active;
                    if (!current && !preload) return null;
                    return (
                      <span key={item.src} className={current ? "absolute inset-0 motion-safe:animate-gust-in" : "invisible absolute inset-0"}>
                        <Image
                          src={item.src}
                          alt={current ? item.alt : ""}
                          fill
                          draggable={false}
                          loading={preload && !current ? "eager" : "lazy"}
                          sizes="(max-width: 1024px) 90vw, 50vw"
                          className="object-cover object-top"
                          onLoad={() => setPreload(true)}
                          onError={() => setFailed((prev) => ({ ...prev, [index]: true }))}
                        />
                      </span>
                    );
                  })}
                  <span className="absolute top-3 right-3 hidden items-center gap-2 border-2 border-fg bg-surface px-3 py-1.5 text-small font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex">
                    <Maximize2 className="size-4" {...iconProps} />
                    {t.full}
                  </span>
                </button>
              ) : (
                <div className="grid aspect-video place-items-center rounded-[0.35rem] bg-bg p-8 text-center">
                  <p className="max-w-[40ch] text-fg-muted">{project.summary}</p>
                </div>
              )}
            </div>
            {/* Base de la notebook. */}
            <div className="relative -mx-[3%] h-3 rounded-b-[0.9rem] border-3 border-t-0 border-fg bg-surface-2 sm:h-4" aria-hidden="true">
              <span className="absolute top-0 left-1/2 h-1.5 w-[14%] -translate-x-1/2 rounded-b-md bg-border-subtle" />
            </div>

            {project.mobile && (
              <div className="absolute right-0 bottom-0 w-[24%] rounded-[1.1rem] border-3 border-fg bg-tormenta-950 p-[1.2%] sm:rounded-[1.5rem]">
                <div className="relative aspect-[9/19] overflow-hidden rounded-[0.8rem] bg-bg sm:rounded-[1.1rem]">
                  <Image src={project.mobile.src} alt={project.mobile.alt} fill sizes="(max-width: 1024px) 24vw, 12rem" className="object-cover object-top" />
                </div>
              </div>
            )}
          </div>

          {total > 1 && (
            <div className="mt-7 flex items-center gap-3">
              <button type="button" className={navButton} onClick={() => goTo(-1)} aria-label={fill(t.prev, vars)}>
                <ChevronLeft {...iconProps} />
              </button>
              <div className="flex min-w-0 flex-1 snap-x gap-2 overflow-x-auto py-1" role="group" aria-label={fill(t.screens, vars)}>
                {project.screens.map((item, index) => {
                  const current = index === active;
                  return (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-pressed={current}
                      aria-label={fill(t.showScreen, { title: project.title, caption: item.caption })}
                      className={`min-h-11 flex-none snap-start border-2 px-3.5 text-small font-semibold whitespace-nowrap transition-colors duration-200 ${
                        current ? "border-fg bg-primary text-primary-fg" : "border-border-subtle text-fg-muted hover:border-fg hover:text-fg"
                      }`}
                    >
                      {item.caption}
                    </button>
                  );
                })}
              </div>
              <button type="button" className={navButton} onClick={() => goTo(1)} aria-label={fill(t.next, vars)}>
                <ChevronRight {...iconProps} />
              </button>
              <p className="sr-only" aria-live="polite" aria-atomic="true">
                {fill(t.screenOf, { n: active + 1, total })}
                {screen?.caption}
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <h4 className="kicker">{project.kind === "propio" ? t.ownBenefits : t.benefits}</h4>
          <ul className="mt-5 space-y-5">
            {project.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3">
                <span className="mt-0.5 grid size-7 flex-none place-items-center border-2 border-fg bg-primary text-primary-fg" aria-hidden="true">
                  <Check className="size-4" strokeWidth={3} absoluteStrokeWidth />
                </span>
                <span className="text-body-lg leading-snug">{benefit}</span>
              </li>
            ))}
          </ul>
          {project.testimonial && <Testimonial testimonial={project.testimonial} className="mt-10" />}
        </div>
      </div>

      {lightboxOpen &&
        usable &&
        createPortal(
          <div
            className="fixed inset-0 z-50 grid grid-cols-1 place-items-center bg-tormenta-950/95 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={fill(t.dialog, vars)}
            onClick={(event) => {
              if (event.detail === 0 || !suppressImageClick.current) setLightboxOpen(false);
            }}
            onPointerDown={handleDragStart}
            onPointerUp={handleDragEnd}
            onPointerCancel={cancelDrag}
          >
            <div className="flex max-h-full w-full max-w-[90rem] flex-col gap-4" ref={lightboxRef} onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center justify-between gap-4 text-hielo-50">
                <p className="min-w-0 truncate font-display font-bold">
                  {project.title} · {screen.caption} <span className="font-mono text-small font-medium text-tormenta-300">{counter}</span>
                </p>
                <button type="button" className={navButton} onClick={() => setLightboxOpen(false)} aria-label={t.close}>
                  <X {...iconProps} />
                </button>
              </div>
              {/* En pantallas chicas la captura no se achica al ancho: se ve grande y se
                  recorre con el dedo (también se puede acercar con dos). */}
              <div key={screen.src} className="overflow-x-auto overscroll-x-contain border-3 border-hielo-50 bg-surface sm:overflow-visible sm:border-0 sm:bg-transparent">
                <Image
                  draggable={false}
                  src={screen.src}
                  alt={screen.alt}
                  width={1600}
                  height={900}
                  className="project-lightbox-image h-[60dvh] w-auto max-w-none sm:mx-auto sm:h-auto sm:w-[min(100%,calc(78dvh*16/9))] sm:touch-pan-y sm:touch-pinch-zoom sm:border-3 sm:border-hielo-50"
                  sizes="(max-width: 639px) 110vh, 95vw"
                />
              </div>
              {total > 1 && (
                <div className="flex items-center justify-center gap-4">
                  <button type="button" className={navButton} onClick={() => goTo(-1)} aria-label={fill(t.prev, vars)}>
                    <ChevronLeft {...iconProps} />
                  </button>
                  <p className="text-center text-small text-tormenta-300">
                    <span className="sm:hidden">{t.pan}</span>
                    <span className="max-sm:hidden">{t.swipe}</span>
                  </p>
                  <button type="button" className={navButton} onClick={() => goTo(1)} aria-label={fill(t.next, vars)}>
                    <ChevronRight {...iconProps} />
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </article>
  );
}
