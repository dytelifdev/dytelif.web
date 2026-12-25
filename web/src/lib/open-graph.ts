import type { Metadata } from "next";
import { OG_LOCALE, type Locale } from "@/i18n/config";
import { SITE } from "@/lib/site";
import { getSettings } from "@/sanity/fetch";
import { ogImageUrl, type SanityImageValue } from "@/sanity/image";

type OpenGraph = NonNullable<Metadata["openGraph"]>;

const SIZE = { width: 1200, height: 630 };
const DEFAULT_ALT = {
  tr_TR: `${SITE.name}, diyetisyen, Nilüfer Bursa`,
  en_US: `${SITE.name}, dietitian in Nilüfer, Bursa`,
};

/** og:locale for a page, with the other language as og:locale:alternate. */
export function ogLocale(locale: Locale) {
  return { locale: OG_LOCALE[locale], alternateLocale: OG_LOCALE[locale === "tr" ? "en" : "tr"] };
}

/**
 * Next replaces a parent's openGraph object instead of merging it, so every page
 * that sets one builds it here. The image is the first available of: the page's own
 * images, the site-wide share image from Sanity, then the default card at /og.png.
 * Title and description are left out so Next fills them from the page's metadata.
 * Turkish is the default; English pages pass `...ogLocale("en")`.
 */
export async function openGraph(
  og: OpenGraph,
  ...pageImages: (SanityImageValue | null | undefined)[]
): Promise<OpenGraph> {
  const settings = await getSettings();
  const image = [...pageImages, settings?.ogImage].find((candidate) => ogImageUrl(candidate));
  const url = ogImageUrl(image);
  const merged = { locale: OG_LOCALE.tr, siteName: SITE.name, ...og };
  const alt = merged.locale === OG_LOCALE.en ? DEFAULT_ALT.en_US : DEFAULT_ALT.tr_TR;
  return {
    ...merged,
    images: [
      url
        ? { url, ...SIZE, type: "image/jpeg", alt: image?.alt || alt }
        : { url: "/og.png", ...SIZE, type: "image/png", alt },
    ],
  };
}

/** Open Graph data for a page whose share photo is a 1200x630 JPEG in public/og. */
export function photoOpenGraph(locale: Locale, name: string, alt: string): OpenGraph {
  return {
    type: "website",
    siteName: SITE.name,
    ...ogLocale(locale),
    images: [{ url: `/og/${name}.jpg`, ...SIZE, type: "image/jpeg", alt }],
  };
}
