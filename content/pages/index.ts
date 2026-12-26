import type { Locale } from "@/lib/i18n";
import es, { type PagesCopy } from "./es";
import en from "./en";

export type { PagesCopy };
export type ServiceCopy = PagesCopy["services"]["tienda"];
export const pagesCopy: Record<Locale, PagesCopy> = { es, en };
