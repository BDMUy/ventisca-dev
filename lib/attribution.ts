// De dónde llegó la visita: las etiquetas del enlace (utm_*) o, si no hay, el sitio
// anterior. Sirve para saber qué canal trae consultas y no solo visitas.
// Se guarda en sessionStorage: dura hasta cerrar la pestaña y no identifica a nadie.
const KEY = "vt_origen";
const UTM = ["utm_source", "utm_medium", "utm_campaign"];

// Vale el primer origen de la visita; solo una etiqueta nueva lo reemplaza.
export function visitOrigin(href: string, referrer: string, current = "") {
  const { hostname, searchParams } = new URL(href);
  const tags = UTM.map((key) => searchParams.get(key)?.trim()).filter(Boolean);
  if (tags.length) return tags.join(" / ").replace(/\s+/g, " ").slice(0, 120);
  if (current || !referrer) return current;
  const previous = new URL(referrer).hostname;
  return previous === hostname ? "" : previous.replace(/^www\./, "");
}

export function getOrigin() {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export function rememberOrigin() {
  try {
    const origin = visitOrigin(window.location.href, document.referrer, getOrigin());
    if (origin) sessionStorage.setItem(KEY, origin);
  } catch {
    // Almacenamiento bloqueado: la consulta sale igual, sin origen.
  }
}
