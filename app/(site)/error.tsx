"use client";

import SiteError from "@/components/SiteError";
import es from "@/content/es";

export default function SiteErrorPage({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return <SiteError t={es.error} error={error} retry={unstable_retry} />;
}
