"use server";

import { headers } from "next/headers";
import { contactFormMessages, formLocale, parseContactForm, type ContactFormState } from "@/lib/contact-form";
import { createRateLimiter } from "@/lib/rate-limit";

const allowSend = createRateLimiter({ max: 5, windowMs: 10 * 60_000 });

// Envía la consulta por email con Resend (API HTTP, sin SDK).
// Variables: RESEND_API_KEY, CONTACT_TO (tu casilla) y CONTACT_FROM
// (remitente en un dominio verificado en Resend, ej. "Ventisca <web@ventisca.dev>").
export async function sendContactEmail(_prev: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const parsed = parseContactForm(formData);
  if (!parsed.ok) {
    if (parsed.reason === "honeypot") console.warn("Formulario de contacto: envío descartado por el campo trampa.");
    return parsed.state;
  }

  const copy = contactFormMessages[formLocale(formData)];
  const failed: ContactFormState = { status: "error", message: copy.failed };

  // Vercel reescribe x-forwarded-for, así que la primera IP es la del visitante.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim();
  if (ip && !allowSend(ip)) return { status: "error", message: copy.limited };

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Formulario de contacto: faltan RESEND_API_KEY, CONTACT_TO o CONTACT_FROM.");
    return failed;
  }

  const { name, email, message, origin } = parsed.data;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO.split(",").map((address) => address.trim()),
        reply_to: email,
        subject: `Consulta web: ${name}`,
        text: `${message}\n\n—\n${name} <${email}>\nLlegó desde: ${origin || "entrada directa"}\nEnviado desde el formulario de ventisca.dev`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Resend respondió", response.status, await response.text());
      return failed;
    }
  } catch (error) {
    console.error("Formulario de contacto: no se pudo llamar a Resend.", error);
    return failed;
  }
  return { status: "success" };
}
