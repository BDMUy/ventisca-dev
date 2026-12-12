export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "vt-theme";

// Color de la barra del navegador en celular; coincide con --vt-bg de cada tema.
export const THEME_COLORS: Record<Theme, string> = {
  light: "#eef2f6",
  dark: "#1b232e",
};

// El oscuro es el modo principal de la marca: sin elección guardada, oscuro.
export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

// tokens.css lee la clase `.light`; las demos leen `data-theme`.
function setThemeAttributes(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle("light", theme === "light");
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", THEME_COLORS[theme]));
}

// Sin transiciones CSS durante el cambio: cada elemento tiene su propia
// duración y el resultado sería un fundido desparejo. View Transitions hace un
// único fundido de la página completa cuando el navegador lo soporta.
export function applyTheme(theme: Theme, { animate = false } = {}) {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("theme-switching");
  const release = () => root.classList.remove("theme-switching");

  if (animate && !reduceMotion && typeof document.startViewTransition === "function") {
    document.startViewTransition(() => setThemeAttributes(theme)).finished.finally(release);
    return;
  }
  setThemeAttributes(theme);
  requestAnimationFrame(() => requestAnimationFrame(release));
}
