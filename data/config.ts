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
  tagline: "Desarrollo web a medida",
  fullName: "Ventisca",

  description:
    "Construyo y publico webs que funcionan de verdad (tiendas, reservas, sistemas a medida) para emprendimientos, pymes y startups.",
  url: "https://ventisca.dev",

  // Un campo vacío no se muestra en el sitio ni en los datos estructurados.
  contact: {
    // "hola@ventisca.dev" cuando el reenvío del dominio esté activo.
    email: "",
    whatsapp: formatWhatsApp(whatsappNumber),
    whatsappLink: getWhatsAppLink(),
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
    "APIs REST y SOAP",
  ],

  integrations: ["Supabase", "Mercado Pago", "Stripe", "PayPal"],
};

// Precios orientativos "desde", en USD. null = no se publica la cifra.
export const pricing: Record<"tienda" | "institucional" | "sistema" | "campana" | "mantenimiento", number | null> = {
  tienda: null,
  institucional: null,
  sistema: null,
  campana: null,
  // Por mes.
  mantenimiento: null,
};

// template: "Desde USD {value}" o "From USD {value}", del diccionario.
export function formatPriceFrom(value: number | null, template: string, suffix = "") {
  return value ? template.replace("{value}", value.toLocaleString("es-UY")) + suffix : null;
}

// Perfiles públicos cargados (para enlaces y JSON-LD sameAs).
export const profileLinks = [
  { label: "LinkedIn", href: siteConfig.contact.linkedin },
  { label: "GitHub", href: siteConfig.contact.github },
  { label: siteConfig.contact.instagram, href: siteConfig.contact.instagramLink },
].filter((profile) => profile.label && profile.href);
