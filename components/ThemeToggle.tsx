"use client";

import { useEffect, useSyncExternalStore } from "react";
import { applyTheme, readStoredTheme, readTheme, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

const subscribe = (notify: () => void) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const getServerTheme = (): Theme => "dark";

type Labels = { label: string; toDark: string; toLight: string };

export default function ThemeToggle({ t, className = "" }: { t: Labels; className?: string }) {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerTheme);
  const isLight = theme === "light";

  useEffect(() => {
    // Otra pestaña cambió el tema: mantener todas iguales.
    const followOtherTab = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      applyTheme(readStoredTheme() ?? "dark");
    };
    window.addEventListener("storage", followOtherTab);
    return () => window.removeEventListener("storage", followOtherTab);
  }, []);

  const toggle = () => {
    const next: Theme = isLight ? "dark" : "light";
    applyTheme(next, { animate: true });
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // localStorage no disponible (modo privado): el tema vive solo en la sesión.
    }
  };

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={toggle}
      aria-label={t.label}
      aria-pressed={isLight}
      title={isLight ? t.toDark : t.toLight}
    >
      <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
      <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    </button>
  );
}
