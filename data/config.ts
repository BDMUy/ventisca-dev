import type { Locale } from "@/lib/i18n";

// Configuración central del sitio.
// Actualiza estos valores antes de publicar con dominio y datos reales.

// Único lugar del número: formato internacional sin espacios ni "+".
const whatsappNumber = "59894166334";

// "+598 94 166 334" para mostrar.
function formatWhatsApp(digits: string) {
  return `+${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
}

export function getWhatsAppLink(message = "Hola Bruno, vi la web de Ventisca y quiero contarte una idea.") {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const siteConfig = {
  name: "Ventisca",
  // Nombre de pila en el sitio; el apellido solo en Privacidad (responsable de los datos).
  personName: "Bruno",
  legalName: "Bruno Martinez",
  // Firma de los créditos ("Diseño y desarrollo: VentiscaDev").
  signature: "VentiscaDev",
  url: "https://ventisca.dev",

  // Un campo vacío no se muestra en el sitio ni en los datos estructurados.
  contact: {
    // "hola@ventisca.dev" cuando el reenvío del dominio esté activo.
    email: "",
    whatsapp: formatWhatsApp(whatsappNumber),
    // "@ventisca.dev" / "https://instagram.com/ventisca.dev" cuando la cuenta tenga publicaciones.
    instagram: "",
    instagramLink: "",
    linkedin: "",
    github: "",
  },

  about: {
    location: "Montevideo, Uruguay",
    // Foto real en /public (por ejemplo "/images/bruno.webp"). Vacía, el retrato no se muestra.
    portrait: "/images/bruno.webp",
  },

  stack: [
    "React",
    "Next.js",
    "Vue",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Tailwind",
    "SQL",
    "PostgreSQL",
    "MongoDB",
    "Firebase",
    "Neon",
    "GeneXus",
    "NetSuite",
    "SAP",
    "APIs REST / SOAP",
  ],

  integrations: ["Supabase", "Mercado Pago", "Stripe", "PayPal"],
};

// Precios estimados, en USD: los textos los muestran con "desde" y los nombran {campana},
// {tienda}… Un sistema a medida no tiene precio base: se cotiza según el alcance.
const estimates = {
  campana: 300,
  institucional: 770,
  // La versión simple, con links de pago.
  tienda: 1680,
  // Mantenimiento por mes, según los minutos de cambios.
  mantenimiento30: 20,
  mantenimiento60: 35,
  mantenimiento90: 55,
};

// "USD 1.680" en español y "USD 1,680" en inglés, para completar con fill().
export function getPrices(locale: Locale): Record<string, string> {
  const { format } = new Intl.NumberFormat(locale === "es" ? "es-UY" : "en-US");
  return Object.fromEntries(Object.entries(estimates).map(([key, value]) => [key, `USD\u00a0${format(value)}`]));
}

// Perfiles públicos cargados (para enlaces y JSON-LD sameAs).
export const profileLinks = [
  { label: "LinkedIn", href: siteConfig.contact.linkedin },
  { label: "GitHub", href: siteConfig.contact.github },
  { label: siteConfig.contact.instagram, href: siteConfig.contact.instagramLink },
].filter((profile) => profile.label && profile.href);
