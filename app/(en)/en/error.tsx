"use client";

import SiteError from "@/components/SiteError";
import en from "@/content/en";

export default function EnglishErrorPage({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return <SiteError t={en.error} error={error} retry={unstable_retry} />;
}
