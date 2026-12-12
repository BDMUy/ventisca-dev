"use client";

import { useEffect } from "react";
import { getWhatsAppLink } from "@/data/config";
import type { Dictionary } from "@/content";

type Props = { t: Dictionary["error"]; error: Error & { digest?: string }; retry: () => void };

export default function SiteError({ t, error, retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-dvh place-items-center px-gutter text-fg">
      <div className="max-w-xl">
        <p className="kicker">{t.kicker}</p>
        <h1 className="mt-4 text-h1">{t.title}</h1>
        <p className="mt-6 text-body-lg text-fg-muted">{t.text}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <button type="button" className="btn btn-primary" onClick={() => retry()}>
            {t.retry}
          </button>
          <a className="btn btn-secondary" href={getWhatsAppLink(t.whatsappMessage)} target="_blank" rel="noopener noreferrer">
            {t.report}
          </a>
        </div>
      </div>
    </main>
  );
}
