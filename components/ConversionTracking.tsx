"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { getOrigin, rememberOrigin } from "@/lib/attribution";

// Un único listener delegado: mide los clics que importan para conseguir clientes
// sin tocar cada botón. El lugar (source) sale de data-track-source o de la sección más
// cercana; el origen (origin), de la campaña o el sitio desde el que llegó la visita.
function sourceOf(element: Element) {
  const tagged = element.closest<HTMLElement>("[data-track-source]");
  if (tagged?.dataset.trackSource) return tagged.dataset.trackSource;
  const area = element.closest("section[id], header, footer, nav");
  return area?.id || area?.tagName.toLowerCase() || "otro";
}

export default function ConversionTracking() {
  useEffect(() => {
    rememberOrigin();
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.getAttribute("href") ?? "";
      const source = sourceOf(link);
      const path = window.location.pathname;
      const origin = getOrigin() || "directo";

      if (href.includes("wa.me/")) {
        track("whatsapp_click", { source, path, origin, ...(link.dataset.trackType ? { type: link.dataset.trackType } : {}) });
      } else if (href.startsWith("mailto:")) {
        track("email_click", { source, path, origin });
      } else if (href.startsWith("/demos/")) {
        track("demo_open", { demo: href.replace("/demos/", "").split(/[?#]/)[0], source });
      } else if (link.target === "_blank" && link.dataset.trackProject !== undefined) {
        track("project_live_click", { url: link.hostname, path });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
