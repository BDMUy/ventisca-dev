"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import type { Dictionary } from "@/content";
import { fill } from "@/lib/i18n";
import ProjectCard, { projectStage } from "./ProjectCard";
import SectionHead from "./SectionHead";

const subscribe = (notify: () => void) => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};
const getHash = () => window.location.hash;
const getServerHash = () => "";

type Props = { t: Dictionary["projects"]; projects: Project[]; number: string };

export default function Projects({ t, projects, number }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
  // Enlaces #proyecto-<id> (por ejemplo desde Servicios) abren ese proyecto.
  const selected = projects.find((project) => hash === `#proyecto-${project.id}`);
  // La elección manual vale mientras no cambie el hash: un enlace #proyecto-… nuevo manda.
  const [manual, setManual] = useState<{ id: string; hash: string } | null>(null);
  const manualActiveId = manual?.hash === hash ? manual.id : null;
  const activeId = manualActiveId ?? selected?.id ?? projects[0].id;

  // Con un enlace a un proyecto se muestra la sección desde arriba, con el
  // selector a la vista, y no la mitad de la ficha.
  useEffect(() => {
    if (!selected) return;
    const frame = requestAnimationFrame(() => sectionRef.current?.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [selected]);

  return (
    <section ref={sectionRef} id="proyectos" className="scroll-mt-20 border-y-3 border-fg bg-surface py-section" aria-labelledby="projects-title">
      <div className="container-site">
        <SectionHead number={number} label={t.label} title={t.title} titleId="projects-title">
          <p>{t.intro}</p>
        </SectionHead>

        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6" role="group" aria-label={t.chooser}>
          {projects.map((project, index) => {
            const active = activeId === project.id;
            return (
              <button
                key={project.id}
                id={`proyecto-${project.id}`}
                type="button"
                aria-pressed={active}
                aria-controls={`ficha-${project.id}`}
                onClick={() => {
                  setManual({ id: project.id, hash });
                  // Clear a project deep link without adding a new anchor or scrolling.
                  if (window.location.hash.startsWith("#proyecto-")) {
                    window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
                  }
                }}
                className={`group flex scroll-mt-28 flex-col border-3 border-fg text-left transition-[transform,box-shadow,background-color] duration-200 ease-viento ${
                  active ? "translate-x-1 translate-y-1 bg-surface-2 shadow-hard-pressed" : "bg-bg shadow-hard-sm hover:-translate-y-0.5 hover:shadow-hard"
                }`}
              >
                <span className="relative block aspect-[16/10] overflow-hidden border-b-3 border-fg bg-bg" aria-hidden="true">
                  <Image
                    src={project.screens[0].src}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="object-cover object-top"
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden";
                    }}
                  />
                </span>
                <span className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
                  {/* Activo va sobre surface-2, donde el teal no llega a 4.5:1 en ningún tema. */}
                  <span className={`font-mono text-caption font-bold ${active ? "text-fg" : "text-accent-text"}`} aria-hidden="true">
                    0{index + 1}
                  </span>
                  <strong className="font-display text-[1rem] leading-tight font-bold sm:text-h6">{project.title}</strong>
                  <span className="text-small text-fg-muted">{projectStage(project, t)}</span>
                  <span className="mt-2 text-small font-semibold text-fg" aria-hidden="true">
                    {active ? t.open : t.explore}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="sr-only" role="status">
          {fill(t.opened, { title: projects.find((project) => project.id === activeId)?.title ?? "" })}
        </p>

        {projects.map((project) => (
          <div key={project.id} hidden={activeId !== project.id} className="mt-12">
            <ProjectCard project={project} t={t} />
          </div>
        ))}
      </div>
    </section>
  );
}
