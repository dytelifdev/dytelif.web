import type { Metadata, Viewport } from "next";
import { SITE_COPY } from "@/content/general";
import { type Locale, pickLocale } from "@/i18n/config";
import { pageAlternates, type PageKey } from "@/i18n/routes";
import { ogLocale, openGraph } from "@/lib/open-graph";
import { SITE } from "@/lib/site";
import { getSettings } from "@/sanity/fetch";

/** Site-wide metadata for one language's root layout. */
export async function rootMetadata(locale: Locale): Promise<Metadata> {
  const settings = await getSettings();
  const copy = SITE_COPY[locale];
  return {
    metadataBase: new URL(SITE.url),
    title: { default: `${SITE.name} | ${copy.titleSuffix}`, template: `%s | ${SITE.name}` },
    description: pickLocale(settings?.siteDescription, locale) ?? copy.description,
    applicationName: SITE.name,
    formatDetection: { telephone: false, email: false, address: false },
    // No description here: Next fills og:description from each page's own description.
    openGraph: await openGraph({ type: "website", ...ogLocale(locale) }),
    twitter: { card: "summary_large_image" },
  };
}

export const rootViewport: Viewport = {
  themeColor: "#f6f1e9",
  colorScheme: "light",
};

/**
 * A fixed page's own title, description and canonical + hreflang links. The root layout's
 * Open Graph data (with this language's og:locale) carries over untouched.
 */
export function pageMetadata(key: PageKey, locale: Locale, meta: { title?: string; description: string }): Metadata {
  return {
    ...(meta.title ? { title: meta.title } : {}),
    description: meta.description,
    alternates: pageAlternates(key, locale),
  };
}
