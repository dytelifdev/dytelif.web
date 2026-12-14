import { ArrowRightIcon, PhoneIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { DEFAULT_FAQS, type FaqItem } from "@/content/general";
import { type Locale, pickLocale } from "@/i18n/config";
import { ui, WHATSAPP_GREETING } from "@/i18n/ui";
import { getContact, telHref } from "@/lib/contact";
import { instagramDmHref, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";
import { getSettings } from "@/sanity/fetch";
import { Container, Section, type Tone } from "./section";

export type { FaqItem };

const COPY = {
  tr: {
    title: "Sıkça sorulan sorular",
    lead: "Aklınıza takılan başka bir şey varsa yazmanız yeterli.",
    ask: "Sorunuzu doğrudan sorun",
    whatsapp: "WhatsApp",
    phone: "Telefon",
    instagram: "Instagram DM",
    more: "Tüm soruları görün",
  },
  en: {
    title: "Frequently asked questions",
    lead: "If something else is on your mind, just send a message.",
    ask: "Ask me directly",
    whatsapp: "WhatsApp",
    phone: "Phone",
    instagram: "Instagram DM",
    more: "See all questions",
  },
} as const;

/** The general list in the visitor's language: Studio's, or the confirmed defaults. */
export async function generalFaqs(locale: Locale): Promise<readonly FaqItem[]> {
  const settings = await getSettings();
  const studio = (pickLocale(settings?.faqs, locale) ?? []).flatMap((f) =>
    f.question?.trim() && f.answer?.trim() ? [{ question: f.question, answer: f.answer }] : [],
  );
  return studio.length > 0 ? studio : DEFAULT_FAQS[locale];
}

/**
 * Round shortcuts in each network's own colour, each named under its circle. The fills are
 * darkened where needed so the white mark keeps at least 3:1 contrast: WhatsApp #1c9a4b
 * (3.6:1), the route blue #1e87f0 (3.6:1), and the Instagram gradient around its pink centre.
 */
function AskButton({
  href,
  label,
  newTab,
  className,
  children,
}: {
  href: string;
  label: string;
  /** Text for screen readers when the link opens a new tab. */
  newTab?: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex min-w-16 flex-col items-center gap-2 rounded-xl text-sm font-semibold text-ink"
      >
        <span
          aria-hidden="true"
          className={cn(
            "grid size-14 place-items-center rounded-full text-white shadow-[0_6px_16px_-8px_rgb(26_51_34/0.5)] transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none",
            className,
          )}
        >
          {children}
        </span>
        {label}
        {newTab ? <span className="sr-only"> ({newTab})</span> : null}
      </a>
    </li>
  );
}

/**
 * Questions as native disclosure rows: no script needed. The general list lives in full on
 * the SSS page; the home page shows its first few with a link there, and specialty and
 * service pages pass their own `items`. Only a full list emits FAQPage data, so the same
 * questions are never marked up on two pages.
 */
export async function Faq({
  locale,
  tone = "ivory",
  items,
  limit,
  moreHref,
  title,
  lead,
  ask = true,
  id = "sss",
}: {
  locale: Locale;
  tone?: Tone;
  items?: readonly FaqItem[];
  /** Show only the first few questions. */
  limit?: number;
  /** "Tüm sorular" link under a shortened list. */
  moreHref?: string;
  title?: string;
  lead?: string;
  /** The direct contact box under the heading. */
  ask?: boolean;
  id?: string;
}) {
  const t = COPY[locale];
  const [contact, general] = await Promise.all([getContact(), items ? Promise.resolve(items) : generalFaqs(locale)]);
  const all = items ?? general;
  const faqs = limit ? all.slice(0, limit) : all;
  if (faqs.length === 0) return null;
  const structured = faqs.length === all.length;

  return (
    <Section tone={tone} id={id} aria-labelledby={`${id}-baslik`} className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      {structured ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: locale,
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }}
        />
      ) : null}
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-baslik`} className="text-headline font-bold">
            {title ?? t.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{lead ?? t.lead}</p>
          {ask ? (
            <div data-wa-cta className={cn("mt-8 rounded-2xl p-6", tone === "sand" ? "bg-paper" : "bg-sand")}>
              <p className="font-bold text-ink">{t.ask}</p>
              <ul className="mt-5 flex flex-wrap gap-6">
                <AskButton
                  href={whatsappHref(contact.whatsapp, WHATSAPP_GREETING[locale])}
                  label={t.whatsapp}
                  newTab={ui(locale).newTab}
                  className="bg-[#1c9a4b]"
                >
                  <WhatsAppIcon className="size-7" />
                </AskButton>
                <AskButton href={telHref(contact.phoneDisplay)} label={t.phone} className="bg-route">
                  <PhoneIcon className="size-6" />
                </AskButton>
                <AskButton
                  href={instagramDmHref(contact.instagramUrl)}
                  label={t.instagram}
                  newTab={ui(locale).newTab}
                  className="bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_62%,#285aeb_92%)]"
                >
                  <InstagramIcon className="size-6" />
                </AskButton>
              </ul>
            </div>
          ) : null}
        </div>
        <div>
          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <details
                key={f.question}
                className="group rounded-xl border border-line bg-paper transition-colors open:border-brand/30 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-left text-[1.0625rem] font-semibold text-ink transition-colors hover:text-brand sm:px-6">
                  {f.question}
                  <PlusIcon
                    aria-hidden="true"
                    className="size-5 shrink-0 text-brand transition-transform duration-300 ease-out-expo group-open:rotate-45"
                  />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-ink-soft sm:px-6">{f.answer}</p>
              </details>
            ))}
          </div>
          {moreHref && all.length > faqs.length ? (
            <Button asChild variant="link" className="mt-6">
              <Link href={moreHref}>
                {t.more} <ArrowRightIcon />
              </Link>
            </Button>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
