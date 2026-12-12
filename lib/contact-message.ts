import type { Locale } from "./i18n";

export type ContactIntent = "project" | "collaboration";

const templates: Record<Locale, { project: [string, string, string]; collaboration: [string, string, string] }> = {
  es: {
    project: ["Hola Bruno, vi la web de Ventisca. Me interesa: {type}.", "Sobre mi proyecto: ", "Me gustaría conversar sobre el alcance y la cotización."],
    collaboration: [
      "Hola Bruno, vi la web de Ventisca. Me interesa conversar sobre una colaboración o una oportunidad en mi equipo.",
      "Sobre la oportunidad: ",
      "Me gustaría conocer tu disponibilidad.",
    ],
  },
  en: {
    project: ["Hi Bruno, I saw the Ventisca website. I'm interested in: {type}.", "About my project: ", "I'd like to talk about scope and pricing."],
    collaboration: [
      "Hi Bruno, I saw the Ventisca website. I'd like to talk about a collaboration or a role on my team.",
      "About the opportunity: ",
      "I'd like to know your availability.",
    ],
  },
};

export function createContactMessage(intent: ContactIntent, projectType: string, description: string, locale: Locale = "es") {
  const [opening, detailsLabel, closing] = templates[locale][intent];
  const details = description.trim();
  return `${opening.replace("{type}", projectType)}${details ? `\n\n${detailsLabel}${details}` : ""}\n\n${closing}`;
}
