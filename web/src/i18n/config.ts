/**
 * Turkish is the site's own language and lives at the root; English mirrors it under /en.
 * Each language has its own root layout (app/(tr) and app/en), so <html lang> is correct
 * in the prerendered HTML without reading the request.
 */
export const LOCALES = ["tr", "en"] as const;
export type Locale = (typeof LOCALES)[number];

/** Open Graph locale tags. */
export const OG_LOCALE: Record<Locale, string> = { tr: "tr_TR", en: "en_US" };

/** Intl locale for dates. */
export const DATE_LOCALE: Record<Locale, string> = { tr: "tr-TR", en: "en-GB" };

export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "tr";
}

/** Two-language value: one entry per locale. */
export type Localized<T> = Record<Locale, T>;

/**
 * One language of a two-language Studio field, or undefined when that language is empty,
 * so the caller can fall back to the text written in code.
 */
export function pickLocale<T>(value: Partial<Record<Locale, T | null>> | null | undefined, locale: Locale) {
  const picked = value?.[locale];
  if (picked == null) return undefined;
  if (typeof picked === "string" && !picked.trim()) return undefined;
  if (Array.isArray(picked) && picked.length === 0) return undefined;
  return picked;
}
