import type { Locale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import { loadOfferings } from "./offerings";

export type NavChild = { href: string; label: string };
export type NavItem = {
  href: string;
  label: string;
  children?: NavChild[];
  /** First row of a group in the phone menu: the index page itself. */
  allLabel?: string;
};

const LABELS = {
  tr: {
    about: "Hakkımda",
    specialties: "Uzmanlık alanlarım",
    services: "Hizmetler",
    blog: "Blog",
    faq: "SSS",
    contact: "İletişim",
  },
  en: {
    about: "About",
    specialties: "Specialties",
    services: "Services",
    blog: "Blog",
    faq: "FAQ",
    contact: "Contact",
  },
} as const;

/** The main menu: two dropdowns (specialties and services) between the plain pages. */
export async function mainNav(locale: Locale): Promise<NavItem[]> {
  const label = LABELS[locale];
  const t = ui(locale);
  const [specialties, services] = await Promise.all([
    loadOfferings(locale, "specialty"),
    loadOfferings(locale, "service"),
  ]);
  const children = (kind: "specialty" | "service") =>
    (kind === "specialty" ? specialties : services).map((offering) => ({ href: offering.href, label: offering.title }));
  return [
    { href: pagePath("about", locale), label: label.about },
    {
      href: pagePath("specialties", locale),
      label: label.specialties,
      allLabel: t.allSpecialties,
      children: children("specialty"),
    },
    {
      href: pagePath("services", locale),
      label: label.services,
      allLabel: t.allServices,
      children: children("service"),
    },
    { href: pagePath("blog", locale), label: label.blog },
    { href: pagePath("faq", locale), label: label.faq },
    { href: pagePath("contact", locale), label: label.contact },
  ];
}

export const NAV_LABELS = LABELS;

/** Information pages listed under "Kurumsal" in the footer and beside each legal text. */
export function legalLinks(locale: Locale) {
  return locale === "tr"
    ? [
        { href: pagePath("kvkk", locale), label: "KVKK Aydınlatma Metni" },
        { href: pagePath("privacy", locale), label: "Gizlilik Politikası" },
        { href: pagePath("cookies", locale), label: "Çerez Politikası" },
      ]
    : [
        { href: pagePath("kvkk", locale), label: "Privacy Notice (KVKK)" },
        { href: pagePath("privacy", locale), label: "Privacy Policy" },
        { href: pagePath("cookies", locale), label: "Cookie Policy" },
      ];
}
