import "server-only";
import { getOfferings } from "@/content/offerings";
import type { Locale } from "@/i18n/config";
import type { OfferingKind, OfferingPaths } from "@/i18n/routes";
import { getOfferingContent } from "@/sanity/fetch";

/** Specialties and services, built-in and added in Studio, with Studio's text (cached, tag "offering"). */
export async function loadOfferings(locale: Locale, kind?: OfferingKind) {
  return getOfferings(locale, kind, await getOfferingContent());
}

/** The page a slug names in one language, with the rest of its list for the aside. */
export async function findOffering(kind: OfferingKind, slug: string, locale: Locale) {
  const all = await loadOfferings(locale, kind);
  return { all, offering: all.find((o) => o.slug === slug) };
}

/** Both addresses of every page added in Studio, for the language switch. */
export async function addedOfferingPaths(): Promise<OfferingPaths[]> {
  return (await loadOfferings("tr")).filter((o) => !o.builtIn).map((o) => o.paths);
}
