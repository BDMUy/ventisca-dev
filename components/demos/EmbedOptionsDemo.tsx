"use client";

import { useSyncExternalStore } from "react";
import type { EmbedOptionsDemoData } from "@/data/demos";
import DemoChrome from "./DemoChrome";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
const readHash = () => window.location.hash.slice(1);
const noHash = () => "";

export default function EmbedOptionsDemo({ demo }: { demo: EmbedOptionsDemoData }) {
  const hash = useSyncExternalStore(subscribe, readHash, noHash);
  const active = demo.options.find((option) => option.id === hash) ?? demo.options[0];

  return (
    <>
      <DemoChrome businessKind={active.businessKind} />
      <div className="vt-options">
        <div className="vt-options-inner">
          <span id="vt-options-label">Misma landing, otro rubro:</span>
          <div className="vt-options-group" role="group" aria-labelledby="vt-options-label">
            {demo.options.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={option.id === active.id}
                onClick={() => window.location.replace(`#${option.id}`)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <iframe key={active.id} className="demo-embed" src={active.src} title={`${active.businessName}, demo navegable`} />
    </>
  );
}
