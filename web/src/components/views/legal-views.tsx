import { LegalPage } from "@/components/site/legal-page";
import { LEGAL_FIELDS, LEGAL_TEXTS, type LegalKey } from "@/content/legal";
import { type Locale, pickLocale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { pageMetadata } from "@/lib/metadata";
import { getSettings } from "@/sanity/fetch";

const META = {
  kvkk: {
    tr: {
      title: "KVKK Aydınlatma Metni",
      description:
        "İletişim ve randevu formlarında paylaştığınız kişisel verilerin nasıl işlendiğine dair aydınlatma metni.",
      lead: "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında, formlarda paylaştığınız bilgilerin nasıl işlendiği.",
    },
    en: {
      title: "Privacy Notice (KVKK)",
      description: "How the personal data you share in the contact and appointment forms is processed.",
      lead: "How the details you share in the forms are processed under Türkiye's Personal Data Protection Law No. 6698 (KVKK).",
    },
  },
  privacy: {
    tr: {
      title: "Gizlilik Politikası",
      description:
        "Bu sitenin hangi bilgileri nasıl kullandığı: formlar, ziyaret istatistikleri, barındırma ve dış bağlantılar.",
      lead: "Bu sitenin hangi bilgileri, hangi amaçla ve nasıl kullandığı.",
    },
    en: {
      title: "Privacy Policy",
      description: "What information this site uses and how: forms, visit statistics, hosting and external links.",
      lead: "What information this site uses, for what purpose and how.",
    },
  },
  cookies: {
    tr: {
      title: "Çerez Politikası",
      description:
        "Bu sitede reklam ya da takip çerezi kullanılmaz. Hangi teknolojilerin neden kullanıldığını öğrenin.",
      lead: "Bu sitede reklam ya da takip çerezi kullanılmaz. Kullanılan teknolojiler ve nedenleri aşağıda.",
    },
    en: {
      title: "Cookie Policy",
      description: "This site uses no advertising or tracking cookies. Find out which technologies are used and why.",
      lead: "This site uses no advertising or tracking cookies. The technologies it does use, and why, are below.",
    },
  },
} as const;

export function legalMetadata(key: LegalKey, locale: Locale) {
  const t = META[key][locale];
  return pageMetadata(key, locale, { title: t.title, description: t.description });
}

/** Studio's text in the visitor's language, else the text written in content/legal.ts. */
async function LegalView({ page, locale }: { page: LegalKey; locale: Locale }) {
  const t = META[page][locale];
  const settings = await getSettings();
  return (
    <LegalPage
      locale={locale}
      href={pagePath(page, locale)}
      title={t.title}
      lead={t.lead}
      value={pickLocale(settings?.[LEGAL_FIELDS[page]], locale) ?? LEGAL_TEXTS[page][locale]}
    />
  );
}

export function KvkkView({ locale }: { locale: Locale }) {
  return <LegalView page="kvkk" locale={locale} />;
}

export function PrivacyView({ locale }: { locale: Locale }) {
  return <LegalView page="privacy" locale={locale} />;
}

export function CookiesView({ locale }: { locale: Locale }) {
  return <LegalView page="cookies" locale={locale} />;
}
