"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Un único listener delegado: mide los clics que importan para conseguir clientes
// sin tocar cada botón. El origen sale de data-track-source o de la sección más cercana.
function sourceOf(element: Element) {
  const tagged = element.closest<HTMLElement>("[data-track-source]");
  if (tagged?.dataset.trackSource) return tagged.dataset.trackSource;
  const area = element.closest("section[id], header, footer, nav");
  return area?.id || area?.tagName.toLowerCase() || "otro";
}

export default function ConversionTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.getAttribute("href") ?? "";
      const source = sourceOf(link);

      if (href.includes("wa.me/")) {
        track("whatsapp_click", { source, path: window.location.pathname });
      } else if (href.startsWith("mailto:")) {
        track("email_click", { source });
      } else if (href.startsWith("/demos/")) {
        track("demo_open", { demo: href.replace("/demos/", "").split(/[?#]/)[0], source });
      } else if (link.target === "_blank" && link.closest("#proyectos")) {
        track("project_live_click", { url: link.hostname });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
