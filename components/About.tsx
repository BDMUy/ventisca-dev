import Image from "next/image";
import { profileLinks, siteConfig } from "@/data/config";
import { fill } from "@/lib/i18n";
import type { Dictionary } from "@/content";

function TagList({ label, items, more }: { label: string; items: readonly string[]; more: string }) {
  return (
    <div>
      <h3 className="kicker">{label}</h3>
      <ul className="mt-4 flex flex-wrap gap-3.5">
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
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {portrait && (
            <figure
              className="relative aspect-[4/5] w-full max-w-sm border-3 border-fg shadow-hard lg:col-span-4"
              data-reveal
            >
              <Image
                src={portrait}
                alt={t.portraitAlt}
                fill
                sizes="(max-width: 1024px) 80vw, 24rem"
                className="parallax-img object-cover"
              />
            </figure>
          )}
          <div className={portrait ? "lg:col-span-8" : "lg:col-span-9"} data-reveal>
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

        <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.facts.map((fact, index) => (
            <li key={fact.title} className="border-3 border-fg bg-bg p-6 shadow-hard" data-reveal="card">
              <span className="kicker" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-h5">{fact.title}</h3>
              <p className="mt-2 text-fg-muted">{fact.text}</p>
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
