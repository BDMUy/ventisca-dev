import { getWhatsAppLink, profileLinks, siteConfig } from "@/data/config";
import { dictionaries, type Dictionary } from "@/content";
import { homePath, htmlLang, otherLocale, privacyPath, type Locale } from "@/lib/i18n";
import { pagePaths } from "@/lib/pages";
import { menuSections } from "@/lib/sections";
import { services } from "./Services";

type Link = { label: string; href: string; external?: boolean; lang?: string };

type Props = { t: Dictionary["footer"]; locale: Locale; contactCta: string; alternatePath: string; isHome: boolean };

export default function Footer({ t, locale, contactCta, alternatePath, isHome }: Props) {
  const year = new Date().getFullYear();
  const other = otherLocale(locale);
  const home = isHome ? "" : homePath[locale];
  const columns: { title: string; links: Link[] }[] = [
    {
      title: t.columns.services,
      links: services.map(({ key }) => ({
        label: t.serviceLinks[key],
        href: key === "campana" ? `${home}#servicio-campana` : pagePaths[key][locale],
      })),
    },
    {
      title: t.columns.site,
      links: menuSections.filter((section) => section !== "servicios").map((section) => ({ label: t.siteLinks[section], href: `${home}#${section}` })),
    },
    {
      title: t.columns.contact,
      links: [
        { label: "WhatsApp", href: getWhatsAppLink(dictionaries[locale].contact.whatsappMessage), external: true },
        ...(siteConfig.contact.email ? [{ label: "Email", href: `mailto:${siteConfig.contact.email}` }] : []),
        ...profileLinks.map((profile) => ({ ...profile, external: true })),
        { label: t.privacy, href: privacyPath[locale] },
        { label: t.language, href: alternatePath, lang: htmlLang[other] },
      ],
    },
  ];

  return (
    <footer className="site-footer border-t-3 border-hielo-50">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <a href={home || "#inicio"} className="inline-block" aria-label={t.home}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="h-10 w-auto" src="/logo-ventisca.svg" alt="" width={463} height={100} />
          </a>
          <p className="mt-6 max-w-[32ch] text-fg-muted">{t.about}</p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} className="lg:col-span-2" aria-label={column.title}>
            <h2 className="kicker">{column.title}</h2>
            <ul className="mt-5 space-y-1">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(link.lang ? { lang: link.lang, hrefLang: link.lang } : {})}
                    className="inline-flex min-h-11 items-center text-fg-muted underline-offset-4 transition-colors duration-200 hover:text-fg hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="lg:col-span-2">
          <p className="font-display text-h5">{t.tagline}</p>
          <a href="#contacto" className="btn btn-primary btn-sm mt-6">
            {contactCta}
          </a>
        </div>
      </div>

      <div className="border-t-2 border-border-subtle">
        <div className="container-site flex flex-col gap-2 py-6 text-small text-fg-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.name}
          </p>
          <p className="font-mono text-caption uppercase tracking-[0.12em]">{t.credit} · ventisca.dev</p>
        </div>
      </div>
    </footer>
  );
}
