"use server";

import { contactFormMessages, formLocale, parseContactForm, type ContactFormState } from "@/lib/contact-form";

// Envía la consulta por email con Resend (API HTTP, sin SDK).
// Variables: RESEND_API_KEY, CONTACT_TO (tu casilla) y CONTACT_FROM
// (remitente en un dominio verificado en Resend, ej. "Ventisca <web@ventisca.dev>").
export async function sendContactEmail(_prev: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const parsed = parseContactForm(formData);
  const failed: ContactFormState = { status: "error", message: contactFormMessages[formLocale(formData)].failed };
  // A un bot le respondemos "éxito" para no darle pistas.
  if (!parsed.ok && parsed.spam) return { status: "success" };
  if (!parsed.ok) return parsed.state;

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Formulario de contacto: faltan RESEND_API_KEY, CONTACT_TO o CONTACT_FROM.");
    return failed;
  }

  const { name, email, message } = parsed.data;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO.split(",").map((address) => address.trim()),
        reply_to: email,
        subject: `Consulta web: ${name}`,
        text: `${message}\n\n—\n${name} <${email}>\nEnviado desde el formulario de ventisca.dev`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Resend respondió", response.status, await response.text());
      throw new Error("send failed");
    }
  } catch {
    return failed;
  }
  return { status: "success" };
}
