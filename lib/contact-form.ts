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
};

// Bajo este tiempo entre que se abre el formulario y se envía, lo tratamos como bot.
export const MIN_FILL_MS = 3000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const contactFormMessages: Record<Locale, { name: string; email: string; missing: string; failed: string }> = {
  es: {
    name: "Falta tu nombre.",
    email: "Ese email no parece válido: así no puedo responder.",
    missing: "Faltan datos para poder responder.",
    failed: "No se pudo enviar el mensaje. Por WhatsApp respondo igual.",
  },
  en: {
    name: "Please add your name.",
    email: "That email doesn't look right, so I couldn't reply.",
    missing: "A couple of details are missing.",
    failed: "The message couldn't be sent. Message me on WhatsApp and I'll reply there.",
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
  | { ok: false; spam: true }
  | { ok: false; spam: false; state: Extract<ContactFormState, { status: "error" }> };

export function parseContactForm(formData: FormData, now = Date.now()): ParseResult {
  // Honeypot: campo invisible que solo completan los bots.
  if (text(formData, "website", 200)) return { ok: false, spam: true };
  const startedAt = Number(text(formData, "startedAt", 20));
  if (!Number.isFinite(startedAt) || startedAt <= 0 || now - startedAt < MIN_FILL_MS) return { ok: false, spam: true };

  const name = text(formData, "name", 120);
  const email = text(formData, "email", 200);
  const message = text(formData, "message", 3000);

  const copy = contactFormMessages[formLocale(formData)];
  const fields: Partial<Record<"name" | "email", string>> = {};
  if (!name) fields.name = copy.name;
  if (!EMAIL_RE.test(email)) fields.email = copy.email;
  if (fields.name || fields.email) {
    return { ok: false, spam: false, state: { status: "error", message: copy.missing, fields } };
  }
  return { ok: true, data: { name, email, message } };
}
