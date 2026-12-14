import { Faq } from "@/components/site/faq";
import { PageHero } from "@/components/site/page-hero";
import type { Locale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { NAV_LABELS } from "@/lib/navigation";
import { pageMetadata } from "@/lib/metadata";

const COPY = {
  tr: {
    title: "Sıkça sorulan sorular",
    description: "Görüşmeler, randevu talebi, online danışmanlık ve süreç hakkında sıkça sorulan sorular.",
    lead: "Aklınıza takılan başka bir şey varsa doğrudan sorabilirsiniz.",
    listTitle: "Sorular ve cevaplar",
    listLead: "Görüşmeler, randevu ve süreç hakkında.",
  },
  en: {
    title: "Frequently asked questions",
    description: "Common questions about consultations, appointment requests, online sessions and the process.",
    lead: "If anything else is on your mind, you can ask me directly.",
    listTitle: "Questions and answers",
    listLead: "About sessions, appointments and the process.",
  },
} as const;

export function faqMetadata(locale: Locale) {
  const t = COPY[locale];
  return pageMetadata("faq", locale, { title: t.title, description: t.description });
}

/** /sss: the full general list, with the direct contact shortcuts beside it. */
export function FaqView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <>
      <PageHero
        locale={locale}
        title={t.title}
        lead={t.lead}
        crumbs={[{ href: pagePath("faq", locale), label: NAV_LABELS[locale].faq }]}
      />
      <Faq locale={locale} tone="ivory" title={t.listTitle} lead={t.listLead} />
    </>
  );
}
