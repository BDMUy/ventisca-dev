import Image from "next/image";
import { profileLinks, siteConfig } from "@/data/config";
import { fill } from "@/lib/i18n";
import type { Dictionary } from "@/content";

function TagList({ label, items, more }: { label: string; items: readonly string[]; more: string }) {
  return (
    <div>
      <h3 className="kicker">{label}</h3>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li key={item} className="tag">
            {item}
          </li>
        ))}
        <li className="inline-flex items-center px-1 font-mono text-[0.8125rem] text-fg-muted">{more}</li>
      </ul>
    </div>
  );
}

export default function About({ t, number }: { t: Dictionary["about"]; number: string }) {
  const { portrait } = siteConfig.about;
  return (
    <section id="sobre-mi" className="border-y-3 border-fg bg-surface py-section" aria-labelledby="about-title">
      <div className="container-site">
        <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-12">
          {portrait && (
            <div className="portrait w-full max-w-60 sm:max-w-xs md:col-span-5 md:max-w-none lg:col-span-4" data-reveal>
              <figure className="relative border-3 border-fg bg-bg">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={portrait}
                    alt={t.portraitAlt}
                    fill
                    sizes="(max-width: 640px) 15rem, (max-width: 1024px) 40vw, 24rem"
                    className="parallax-img object-cover"
                  />
                </div>
                <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t-3 border-fg bg-bg px-3.5 py-2.5 font-mono text-caption font-bold tracking-[0.12em] uppercase">
                  <span>{siteConfig.personName}</span>
                  <span className="text-accent-text">{siteConfig.about.location}</span>
                </figcaption>
              </figure>
            </div>
          )}
          <div className={portrait ? "md:col-span-7 lg:col-span-8" : "lg:col-span-9"} data-reveal>
            <p className="kicker">
              <span aria-hidden="true">{number} · </span>
              {t.label}
            </p>
            <h2 id="about-title" className="mt-4 text-h2">
              {t.titleStart} <span className="text-accent-text">{t.titleAccent}</span> {t.titleEnd}
            </h2>
            <div
              className="mt-6 h-1.5 w-28 bg-[radial-gradient(circle,rgb(var(--vt-accent-text))_1.5px,transparent_2px)] bg-[length:6px_6px]"
              aria-hidden="true"
            />
            <p className="mt-6 max-w-prose font-display text-h6">
              {t.sub}
            </p>
            <p className="mt-4 max-w-prose text-body-lg text-fg-muted">
              {t.body} <strong className="font-semibold text-fg">{t.strong}</strong>
            </p>
          </div>
        </div>

        {/* Datos sueltos, sin caja ni sombra: la sombra dura queda para lo que se puede tocar. */}
        <ol className="mt-14 grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8 lg:mt-16 lg:grid-cols-4">
          {t.facts.map((fact, index) => (
            <li key={fact.title} className="border-t-3 border-fg pt-4" data-reveal>
              <span className="kicker" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-h5">{fact.title}</h3>
              <p className="mt-1.5 text-small text-fg-muted sm:text-body">{fact.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-8">
            <TagList label={t.stack} items={siteConfig.stack} more={t.more} />
          </div>
          <div className="lg:col-span-4">
            <TagList label={t.integrations} items={siteConfig.integrations} more={t.more} />
          </div>
          {profileLinks.some((profile) => profile.label === "LinkedIn" || profile.label === "GitHub") && (
            <p className="flex flex-wrap gap-x-6 gap-y-2 lg:col-span-12">
              {profileLinks
                .filter((profile) => profile.label === "LinkedIn" || profile.label === "GitHub")
                .map((profile) => (
                  <a key={profile.label} href={profile.href} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center">
                    {fill(t.profile, { label: profile.label })}
                  </a>
                ))}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
