import type { Metadata, Viewport } from "next";
import { SITE_COPY } from "@/content/general";
import { type Locale, type Localized, pickLocale } from "@/i18n/config";
import { pageAlternates, type PageKey } from "@/i18n/routes";
import { ogLocale, openGraph, photoOpenGraph } from "@/lib/open-graph";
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
 * Share photos of the fixed pages, cut to 1200x630 in public/og (WhatsApp, Facebook and LinkedIn
 * all accept them). The home page and the legal pages are left out: they keep the site's card.
 */
const SHARE_PHOTOS: Partial<Record<PageKey, { file: string; alt: Localized<string> }>> = {
  about: {
    file: "hakkimda",
    alt: { tr: "Diyetisyen Elif Sude Özkan gülümserken", en: "Dietitian Elif Sude Özkan smiling" },
  },
  specialties: {
    file: "uzmanlik-alanlari",
    alt: {
      tr: "Avokado, nohut ve renkli sebzelerle hazırlanmış bir tabak",
      en: "A bowl of avocado, chickpeas and colourful vegetables",
    },
  },
  services: {
    file: "hizmetler",
    alt: {
      tr: "Diyetisyen Elif Sude Özkan masasında danışanını dinlerken",
      en: "Dietitian Elif Sude Özkan listening to a client at her desk",
    },
  },
  blog: {
    file: "blog",
    alt: { tr: "Diyetisyen Elif Sude Özkan ofisinde", en: "Dietitian Elif Sude Özkan in her office" },
  },
  faq: {
    file: "sss",
    alt: { tr: "Diyetisyen Elif Sude Özkan kameraya bakarken", en: "Dietitian Elif Sude Özkan looking at the camera" },
  },
  contact: {
    file: "iletisim",
    alt: {
      tr: "Diyetisyen Elif Sude Özkan danışmanlık alanında",
      en: "Dietitian Elif Sude Özkan in her consultation space",
    },
  },
  appointment: {
    file: "randevu",
    alt: {
      tr: "Diyetisyen Elif Sude Özkan görüşmede not alırken",
      en: "Dietitian Elif Sude Özkan taking notes during a consultation",
    },
  },
};

/**
 * A fixed page's own title, description, canonical + hreflang links and share photo. A page
 * without a photo keeps the root layout's Open Graph data (with this language's og:locale).
 */
export function pageMetadata(key: PageKey, locale: Locale, meta: { title?: string; description: string }): Metadata {
  const share = SHARE_PHOTOS[key];
  return {
    ...(meta.title ? { title: meta.title } : {}),
    description: meta.description,
    alternates: pageAlternates(key, locale),
    ...(share ? { openGraph: photoOpenGraph(locale, share.file, share.alt[locale]) } : {}),
  };
}
