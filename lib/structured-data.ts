import { dictionaries } from "@/content";
import { pagesCopy } from "@/content/pages";
import { profileLinks, siteConfig } from "@/data/config";
import { homePath, htmlLang, type Locale } from "./i18n";
import { pagePaths, servicePages, type ServicePageId } from "./pages";
import { absoluteUrl } from "./site-metadata";

// Datos estructurados (schema.org): solo hechos que también se leen en la página,
// sin reseñas ni puntajes. Los @id conectan los nodos entre páginas e idiomas: el
// sitio, Ventisca y Bruno son los mismos en todas y solo se traduce su descripción.
// Sin FAQPage a propósito: Google dejó de mostrar ese resultado en mayo de 2026.
const id = (name: string) => `${siteConfig.url}/#${name}`;
const organizationRef = { "@id": id("ventisca") };
const websiteRef = { "@id": id("sitio") };
const areaServed = [
  { "@type": "Country", name: "Uruguay" },
  { "@type": "Country", name: "Argentina" },
  { "@type": "Country", name: "Spain" },
  { "@type": "Place", name: "Latin America" },
];
const languages = ["es", "en"];

function serviceNode(service: ServicePageId, locale: Locale) {
  const { name, meta } = pagesCopy[locale].services[service];
  const url = absoluteUrl(pagePaths[service][locale]);
  return { "@type": "Service", "@id": `${url}#servicio`, name, description: meta.description, url, provider: organizationRef, areaServed };
}

function organizationNode(locale: Locale) {
  const { meta } = dictionaries[locale];
  return {
    "@type": "Organization",
    ...organizationRef,
    name: siteConfig.name,
    alternateName: siteConfig.signature,
    slogan: dictionaries.es.hero.words.join(" "),
    description: meta.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon-512.png`,
    image: `${siteConfig.url}/og/es.jpg`,
    ...(profileLinks.length ? { sameAs: profileLinks.map((profile) => profile.href) } : {}),
    address: { "@type": "PostalAddress", addressLocality: "Montevideo", addressCountry: "UY" },
    areaServed,
    knowsLanguage: languages,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: siteConfig.contact.whatsapp.replace(/\s/g, ""),
      ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
      availableLanguage: languages,
    },
    founder: { "@id": id("bruno") },
  };
}

function offers(locale: Locale) {
  const { campana } = dictionaries[locale].services.items;
  return [
    ...servicePages.map((service) => serviceNode(service, locale)),
    { "@type": "Service", name: campana.title, description: campana.text, provider: organizationRef, areaServed },
  ].map((itemOffered) => ({ "@type": "Offer", itemOffered }));
}

function personNode(locale: Locale) {
  return {
    "@type": "Person",
    "@id": id("bruno"),
    name: siteConfig.personName,
    jobTitle: locale === "es" ? "Desarrollador web" : "Web developer",
    description: dictionaries[locale].about.body,
    ...(siteConfig.about.portrait ? { image: `${siteConfig.url}${siteConfig.about.portrait}` } : {}),
    worksFor: organizationRef,
    knowsAbout: siteConfig.stack,
    knowsLanguage: languages,
  };
}

function pageNode(locale: Locale, path: string, name: string, description: string) {
  const url = absoluteUrl(path);
  return { "@type": "WebPage", "@id": url, url, name, description, inLanguage: htmlLang[locale], isPartOf: websiteRef };
}

function breadcrumbNode(locale: Locale, path: string, name: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: pagesCopy[locale].labels.home, item: absoluteUrl(homePath[locale]) },
      { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
    ],
  };
}

// Google toma de este nodo, en la portada, el nombre que muestra sobre el resultado.
const websiteNode = {
  "@type": "WebSite",
  ...websiteRef,
  name: siteConfig.name,
  alternateName: [siteConfig.signature, new URL(siteConfig.url).hostname],
  url: `${siteConfig.url}/`,
  inLanguage: languages,
  publisher: organizationRef,
};

export function homeGraph(locale: Locale) {
  const { meta } = dictionaries[locale];
  return [
    websiteNode,
    { ...organizationNode(locale), makesOffer: offers(locale) },
    personNode(locale),
    { ...pageNode(locale, homePath[locale], meta.title, meta.description), about: organizationRef },
  ];
}

export function serviceGraph(locale: Locale, service: ServicePageId) {
  const { meta, name } = pagesCopy[locale].services[service];
  const path = pagePaths[service][locale];
  const node = serviceNode(service, locale);
  return [
    { ...pageNode(locale, path, meta.title, meta.description), mainEntity: { "@id": node["@id"] } },
    node,
    websiteNode,
    organizationNode(locale),
    personNode(locale),
    breadcrumbNode(locale, path, name),
  ];
}

export function caseGraph(locale: Locale, liveUrl: string) {
  const { meta, name } = pagesCopy[locale].case;
  const path = pagePaths["beta-stroller"][locale];
  return [
    {
      ...pageNode(locale, path, meta.title, meta.description),
      mainEntity: { "@type": "WebSite", name, url: liveUrl, description: meta.description, inLanguage: ["en", "es"], creator: organizationRef },
    },
    websiteNode,
    organizationNode(locale),
    personNode(locale),
    breadcrumbNode(locale, path, name),
  ];
}
