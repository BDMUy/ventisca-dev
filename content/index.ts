import type { Locale } from "@/lib/i18n";
import es, { type Dictionary } from "./es";
import en from "./en";

export type { Dictionary };
export const dictionaries: Record<Locale, Dictionary> = { es, en };
