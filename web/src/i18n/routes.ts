import type { Locale, Localized } from "./config";
import { localeFromPath } from "./config";

/** Every fixed page in both languages. Turkish URLs are the original ones and never change. */
export const PAGES = {
  home: { tr: "/", en: "/en" },
  about: { tr: "/hakkimda", en: "/en/about" },
  specialties: { tr: "/uzmanlik-alanlari", en: "/en/specialties" },
  services: { tr: "/hizmetler", en: "/en/services" },
  blog: { tr: "/blog", en: "/en/blog" },
  faq: { tr: "/sss", en: "/en/faq" },
  contact: { tr: "/iletisim", en: "/en/contact" },
  appointment: { tr: "/randevu", en: "/en/appointment" },
  kvkk: { tr: "/kvkk", en: "/en/privacy-notice" },
  privacy: { tr: "/gizlilik-politikasi", en: "/en/privacy-policy" },
  cookies: { tr: "/cerez-politikasi", en: "/en/cookie-policy" },
} as const satisfies Record<string, Localized<string>>;

export type PageKey = keyof typeof PAGES;

export function pagePath(key: PageKey, locale: Locale) {
  return PAGES[key][locale];
}

/**
 * Specialties (uzmanlık alanları) and services (hizmetler): the id is the Turkish slug.
 * Order here is the order of every list and menu.
 */
export const OFFERING_ROUTES = {
  "yetiskin-beslenmesi": { kind: "specialty", en: "adult-nutrition" },
  "kilo-yonetimi": { kind: "specialty", en: "weight-management" },
  "gebelik-oncesi-ve-fertilite": { kind: "specialty", en: "preconception-and-fertility-nutrition" },
  "gebelik-donemi-beslenmesi": { kind: "specialty", en: "pregnancy-nutrition" },
  "ek-gidaya-gecis": { kind: "specialty", en: "starting-solid-foods" },
  "okul-cagi-cocuk-beslenmesi": { kind: "specialty", en: "school-age-child-nutrition" },
  "ergen-beslenmesi": { kind: "specialty", en: "adolescent-nutrition" },
  "kadin-sagligi-ve-menopoz": { kind: "specialty", en: "womens-health-pmos-and-menopause" },
  "ileri-yas-beslenmesi": { kind: "specialty", en: "senior-nutrition" },
  "diyabette-beslenme": { kind: "specialty", en: "diabetes-nutrition" },
  "insulin-direncinde-beslenme": { kind: "specialty", en: "insulin-resistance-nutrition" },
  "hastaliklarda-beslenme": { kind: "specialty", en: "nutrition-for-health-conditions" },
  "sindirim-sistemi-sagligi": { kind: "specialty", en: "digestive-health" },
  "besin-alerjileri-ve-intoleranslar": { kind: "specialty", en: "food-allergies-and-intolerances" },
  "sporcu-beslenmesi": { kind: "specialty", en: "sports-nutrition" },
  "vejetaryen-ve-vegan-beslenme": { kind: "specialty", en: "vegetarian-and-vegan-nutrition" },
  "yuz-yuze-danismanlik": { kind: "service", en: "in-person-consultation" },
  "online-beslenme-danismanligi": { kind: "service", en: "online-consultation" },
  "vucut-analizi-ve-olcum": { kind: "service", en: "body-analysis-and-measurement" },
} as const satisfies Record<string, { kind: "specialty" | "service"; en: string }>;

export type OfferingId = keyof typeof OFFERING_ROUTES;
export type OfferingKind = (typeof OFFERING_ROUTES)[OfferingId]["kind"];

export const OFFERING_IDS = Object.keys(OFFERING_ROUTES) as OfferingId[];

/** A specialty or service page in both languages; `en` is null when it has no English version. */
export type OfferingPaths = { tr: string; en: string | null };

export function offeringSlug(id: OfferingId, locale: Locale) {
  return locale === "tr" ? id : OFFERING_ROUTES[id].en;
}

export function offeringIndex(kind: OfferingKind): PageKey {
  return kind === "specialty" ? "specialties" : "services";
}

export function offeringPath(id: OfferingId, locale: Locale) {
  return `${pagePath(offeringIndex(OFFERING_ROUTES[id].kind), locale)}/${offeringSlug(id, locale)}`;
}

/** The offering a slug names in one language, if it belongs to the given index. */
export function offeringBySlug(kind: OfferingKind, slug: string, locale: Locale): OfferingId | undefined {
  return OFFERING_IDS.find((id) => OFFERING_ROUTES[id].kind === kind && offeringSlug(id, locale) === slug);
}

/**
 * The same page in the other language, for the language switch. `added` lists the pages added
 * in Studio, whose addresses the code cannot know. Blog posts exist only in Turkish, so an
 * English visitor lands on the blog index; a page without the other language lands on its
 * index; unknown paths go to the home page.
 */
export function alternatePath(pathname: string, target: Locale, added: readonly OfferingPaths[] = []): string {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const source = localeFromPath(clean);
  if (source === target) return clean;

  const match = added.find((paths) => paths[source] === clean)?.[target];
  if (match) return match;

  for (const key of Object.keys(PAGES) as PageKey[]) {
    if (PAGES[key][source] === clean) return PAGES[key][target];
  }
  for (const kind of ["specialty", "service"] as const) {
    const base = pagePath(offeringIndex(kind), source);
    if (clean.startsWith(`${base}/`)) {
      const id = offeringBySlug(kind, clean.slice(base.length + 1), source);
      return id ? offeringPath(id, target) : pagePath(offeringIndex(kind), target);
    }
  }
  if (clean.startsWith(`${PAGES.blog[source]}/`)) return PAGES.blog[target];
  return PAGES.home[target];
}

/** canonical + hreflang links for a page that exists in both languages. */
export function languageAlternates(paths: Localized<string>, locale: Locale) {
  return {
    canonical: paths[locale],
    languages: { tr: paths.tr, en: paths.en, "x-default": paths.tr },
  };
}

export function pageAlternates(key: PageKey, locale: Locale) {
  return languageAlternates(PAGES[key], locale);
}
