"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { AlertCircle, ArrowUpRight, Check, Mail, MessageCircle, Send } from "lucide-react";
import { sendContactEmail } from "@/app/(site)/actions";
import { getWhatsAppLink, siteConfig } from "@/data/config";
import { getOrigin } from "@/lib/attribution";
import { createContactMessage, type ContactIntent } from "@/lib/contact-message";
import { HONEYPOT_FIELD, type ContactFormState } from "@/lib/contact-form";
import type { Project } from "@/data/projects";
import type { Dictionary } from "@/content";
import { privacyPath, type Locale } from "@/lib/i18n";
import { servicePages, type ServicePageId } from "@/lib/pages";
import { Kicker } from "./SectionHead";
import Testimonial from "./Testimonial";

const intentKeys: ContactIntent[] = ["project", "collaboration"];
// Nombre de cada opción de t.types para medir: el mismo en los dos idiomas.
const typeKeys = [...servicePages, "campana", "sin-definir"];
const iconProps = { "aria-hidden": true, strokeWidth: 2, absoluteStrokeWidth: true } as const;

type Props = {
  t: Dictionary["contact"];
  locale: Locale;
  projects: Project[];
  // En las páginas internas: el servicio que ya viene elegido.
  preset?: ServicePageId;
};

export default function Contact({ t, locale, projects, preset }: Props) {
  const featuredTestimonial = projects.find((project) => project.testimonial);
  const [projectType, setProjectType] = useState(t.types[preset ? typeKeys.indexOf(preset) : 0]);
  const [intent, setIntent] = useState<ContactIntent>("project");
  const [description, setDescription] = useState("");
  const isCollaboration = intent === "collaboration";
  const message = createContactMessage(intent, projectType, description, locale);
  const trackType = isCollaboration ? "colaboracion" : typeKeys[t.types.indexOf(projectType)];

  return (
    <section id="contacto" className="py-section" aria-labelledby="contact-title">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start" data-reveal>
          <Kicker section={preset ? undefined : "contacto"} label={t.label} />
          <h2 id="contact-title" className="mt-4 text-h1">
            {t.title}
          </h2>
          <p className="mt-6 max-w-[36ch] text-body-lg text-fg-muted">{t.lead}</p>

          <ul className="mt-10 space-y-4">
            {t.checklist.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="mt-1 size-5 flex-none text-accent-text" {...iconProps} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {featuredTestimonial?.testimonial && (
            <Testimonial testimonial={featuredTestimonial.testimonial} project={featuredTestimonial.title} className="mt-10" />
          )}

          <div className="mt-10 flex flex-col gap-3 border-t-2 border-border-subtle pt-8">
            <a
              className="text-link inline-flex min-h-11 items-center gap-3 self-start"
              href={getWhatsAppLink(t.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-5 flex-none" {...iconProps} />
              WhatsApp · {siteConfig.contact.whatsapp}
            </a>
            {siteConfig.contact.email && (
              <a className="text-link inline-flex min-h-11 items-center gap-3 self-start" href={`mailto:${siteConfig.contact.email}`}>
                <Mail className="size-5 flex-none" {...iconProps} />
                {siteConfig.contact.email}
              </a>
            )}
          </div>
        </div>

        <div className="card p-5 sm:p-8 lg:col-span-7" data-reveal="card">
          <fieldset>
            <legend className="font-display text-h6">{t.intentLegend}</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {intentKeys.map((value) => (
                <label className="choice" key={value}>
                  <input type="radio" name="contact-intent" checked={intent === value} onChange={() => setIntent(value)} />
                  <span>{t.intents[value]}</span>
                  <Check className="choice-check size-5" {...iconProps} />
                </label>
              ))}
            </div>
          </fieldset>

          {!isCollaboration && (
            <fieldset className="mt-8">
              <legend className="font-display text-h6">{t.typeLegend}</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {t.types.map((type) => (
                  <label key={type} className="choice">
                    <input type="radio" name="project-type" value={type} checked={projectType === type} onChange={() => setProjectType(type)} />
                    <span>{type}</span>
                    <Check className="choice-check size-5" {...iconProps} />
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <label htmlFor="project-description" className="mt-8 block font-display text-h6">
            {isCollaboration ? t.descriptionCollab : t.descriptionProject} <span className="font-sans text-small font-normal text-fg-muted">{t.optional}</span>
          </label>
          <textarea
            id="project-description"
            name="description"
            rows={4}
            maxLength={1000}
            aria-describedby="project-description-help"
            className="field mt-3 resize-y"
            placeholder={isCollaboration ? t.placeholderCollab : t.placeholderProject}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
          <p id="project-description-help" className="mt-2 text-small text-fg-muted" aria-live="polite">
            {isCollaboration ? t.helpCollab : t.helpProject}
          </p>

          <a className="btn btn-primary mt-8 w-full sm:w-auto" data-magnetic data-track-type={trackType} href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer">
            {t.whatsappButton}
            <ArrowUpRight {...iconProps} />
          </a>
          <p className="mt-4 text-small text-fg-muted">{t.whatsappHelp}</p>

          <EmailContactForm message={message} trackType={trackType} t={t} locale={locale} />
        </div>
      </div>
    </section>
  );
}

const initialFormState: ContactFormState = { status: "idle" };

// Alternativa a WhatsApp: el mismo mensaje armado arriba, con nombre y email, llega por correo.
type EmailFormProps = { message: string; trackType: string; t: Dictionary["contact"]; locale: Locale };

function EmailContactForm({ message, trackType, t, locale }: EmailFormProps) {
  const [open, setOpen] = useState(false);
  // Controlados: React resetea los campos no controlados después de cada envío, y un error no debe borrar lo escrito.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, formAction, pending] = useActionState(async (previous: ContactFormState, formData: FormData) => {
    formData.set("origin", getOrigin());
    const next = await sendContactEmail(previous, formData);
    if (next.status === "success") {
      track("form_submit", { channel: "email", type: trackType, path: window.location.pathname, origin: getOrigin() || "directo" });
    }
    return next;
  }, initialFormState);
  const fieldErrors = state.status === "error" ? state.fields : undefined;

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // El foco va a lo que hay que mirar: el primer campo con error o, si el
  // formulario ya no está, el mensaje de confirmación.
  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
    } else if (state.status === "error") {
      if (state.fields?.name) nameRef.current?.focus();
      else if (state.fields?.email) emailRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} className="mt-8 flex gap-3 border-t-2 border-border-subtle pt-8 outline-none">
        <Check className="mt-1 size-5 flex-none text-accent-text" {...iconProps} />
        <p>
          <strong className="font-display">{t.successTitle}</strong> <span className="text-fg-muted">{t.successText}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 border-t-2 border-border-subtle pt-6">
      <button
        type="button"
        className="btn-ghost"
        aria-expanded={open}
        aria-controls="email-contact-form"
        onClick={() => setOpen((value) => !value)}
      >
        <Mail {...iconProps} />
        {open ? t.emailClose : t.emailToggle}
      </button>

      {open && (
        <form
          id="email-contact-form"
          action={formAction}
          onSubmit={(event) => {
            if (pending) event.preventDefault();
          }}
          className="mt-6 grid gap-5 sm:grid-cols-2"
          noValidate
        >
          <input type="hidden" name="message" value={message} />
          <input type="hidden" name="locale" value={locale} />
          {/* Honeypot: invisible para personas y lectores de pantalla. */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>
              {t.honeypot}
              <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
            </label>
          </div>

          <div>
            <label htmlFor="contact-name" className="block font-display text-h6">
              {t.name}
            </label>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={120}
              autoComplete="name"
              className="field mt-3"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={fieldErrors?.name ? true : undefined}
              aria-describedby={fieldErrors?.name ? "contact-name-error" : undefined}
            />
            {fieldErrors?.name && (
              <p id="contact-name-error" className="field-error">
                <AlertCircle {...iconProps} />
                {fieldErrors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="contact-email" className="block font-display text-h6">
              {t.email}
            </label>
            <input
              ref={emailRef}
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              inputMode="email"
              className="field mt-3"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={fieldErrors?.email ? true : undefined}
              aria-describedby={fieldErrors?.email ? "contact-email-error" : undefined}
            />
            {fieldErrors?.email && (
              <p id="contact-email-error" className="field-error">
                <AlertCircle {...iconProps} />
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <p aria-live="polite" className="text-small">
              {state.status === "error" && !pending && (
                <span className="field-error">
                  <AlertCircle {...iconProps} />
                  {state.message}
                </span>
              )}
            </p>
            {/* aria-disabled y no disabled: un botón deshabilitado pierde el foco del teclado. */}
            <button type="submit" className="btn btn-secondary mt-3 w-full sm:w-auto" aria-disabled={pending}>
              {pending ? t.sending : t.submit}
              <Send {...iconProps} />
            </button>
            <p className="mt-4 text-small text-fg-muted">
              {t.privacyNote}{" "}
              <a href={privacyPath[locale]} className="text-link">
                {t.privacy}
              </a>
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
