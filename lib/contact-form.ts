// Validación del formulario de contacto por email. Pura, para usarla en el
// servidor y en tests sin depender de Next.
import type { Locale } from "./i18n";

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fields?: Partial<Record<"name" | "email", string>> };

export type ContactSubmission = {
  name: string;
  email: string;
  message: string;
  // Campaña o sitio desde el que llegó (lib/attribution.ts); vacío si entró directo.
  origin: string;
};

// Campo trampa: invisible para personas. El nombre no se parece a ningún dato que
// un navegador o un gestor de contraseñas complete solo ("website" sí lo parecía).
export const HONEYPOT_FIELD = "vt_dejar_vacio";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const contactFormMessages: Record<Locale, { name: string; email: string; missing: string; failed: string; limited: string }> = {
  es: {
    name: "Falta tu nombre.",
    email: "Ese email no parece válido: así no puedo responder.",
    missing: "Faltan datos para poder responder.",
    failed: "No se pudo enviar el mensaje. Por WhatsApp respondo igual.",
    limited: "Son muchos envíos seguidos. Se puede probar de nuevo en unos minutos o escribirme por WhatsApp.",
  },
  en: {
    name: "Please add your name.",
    email: "That email doesn't look right, so I couldn't reply.",
    missing: "A couple of details are missing.",
    failed: "The message couldn't be sent. Write to me on WhatsApp and I'll reply there.",
    limited: "That's a lot of messages in a row. Try again in a few minutes or message me on WhatsApp.",
  },
};

export function formLocale(formData: FormData): Locale {
  return formData.get("locale") === "en" ? "en" : "es";
}

function text(formData: FormData, key: string, max: number) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export type ParseResult =
  | { ok: true; data: ContactSubmission }
  | { ok: false; reason: "honeypot" | "fields"; state: Extract<ContactFormState, { status: "error" }> };

// Todo lo que no se envía devuelve un error visible: si el filtro se equivoca con
// una persona, tiene que enterarse y poder escribir por WhatsApp.
export function parseContactForm(formData: FormData): ParseResult {
  const copy = contactFormMessages[formLocale(formData)];
  if (text(formData, HONEYPOT_FIELD, 200)) {
    return { ok: false, reason: "honeypot", state: { status: "error", message: copy.failed } };
  }

  // El nombre va en el asunto del correo: una sola línea.
  const name = text(formData, "name", 120).replace(/\s+/g, " ");
  const email = text(formData, "email", 200);
  const message = text(formData, "message", 3000);
  const origin = text(formData, "origin", 120).replace(/\s+/g, " ");

  const fields: Partial<Record<"name" | "email", string>> = {};
  if (!name) fields.name = copy.name;
  if (!EMAIL_RE.test(email)) fields.email = copy.email;
  if (fields.name || fields.email) {
    return { ok: false, reason: "fields", state: { status: "error", message: copy.missing, fields } };
  }
  return { ok: true, data: { name, email, message, origin } };
}
