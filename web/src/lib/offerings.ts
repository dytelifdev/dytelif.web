import "server-only";
import { getOffering, getOfferings } from "@/content/offerings";
import type { Locale } from "@/i18n/config";
import type { OfferingId, OfferingKind } from "@/i18n/routes";
import { getOfferingContent } from "@/sanity/fetch";

/** Specialties and services with Studio's text merged in (cached, tag "offering"). */
export async function loadOfferings(locale: Locale, kind?: OfferingKind) {
  return getOfferings(locale, kind, await getOfferingContent());
}

export async function loadOffering(id: OfferingId, locale: Locale) {
  return getOffering(id, locale, await getOfferingContent());
}
