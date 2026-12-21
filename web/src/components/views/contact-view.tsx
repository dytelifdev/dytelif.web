import { ArrowUpRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import practiceMap from "../../../public/photo/konum-haritasi.webp";
import { ContactForm } from "@/components/forms/contact-form";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { PageHero } from "@/components/site/page-hero";
import { Container, Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import type { Locale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { ui, WHATSAPP_GREETING } from "@/i18n/ui";
import { getContact, telHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { addressLines, instagramHandle, SITE, whatsappHref } from "@/lib/site";

const COPY = {
  tr: {
    title: "İletişim",
    description:
      "Dyt. Elif Sude Özkan ile iletişim: WhatsApp, telefon, e-posta, Instagram ve iletişim formu. Nilüfer, Bursa'da yüz yüze, Türkiye'nin her yerinden online görüşme.",
    channels: "İletişim kanalları",
    whatsappText: "Hızlıca yazışmak için",
    whatsappAction: "Mesaj yazın",
    phone: "Telefon",
    phoneAction: "Arayın",
    email: "E-posta",
    emailAction: "E-posta gönderin",
    instagramAction: "Profili açın",
    form: "Mesaj gönderin",
    address: "Adres",
    directions: "Yol tarifi alın",
    maps: "Google Haritalar",
    mapAlt: "Mossa Rooms Özlüce'nin Nilüfer'deki konumunu gösteren harita",
    mapCredit: "© OpenStreetMap katkıda bulunanlar · OpenMapTiles · OpenFreeMap",
  },
  en: {
    title: "Contact",
    description:
      "Contact dietitian Elif Sude Özkan by WhatsApp, phone, email, Instagram or the contact form. In person in Nilüfer, Bursa; online from anywhere in Türkiye.",
    channels: "Ways to get in touch",
    whatsappText: "For a quick chat",
    whatsappAction: "Send a message",
    phone: "Phone",
    phoneAction: "Call",
    email: "Email",
    emailAction: "Send an email",
    instagramAction: "Open profile",
    form: "Send a message",
    address: "Address",
    directions: "Get directions",
    maps: "Google Maps",
    mapAlt: "Map showing the location of Mossa Rooms Özlüce in Nilüfer",
    mapCredit: "© OpenStreetMap contributors · OpenMapTiles · OpenFreeMap",
  },
} as const;

/** A channel: icon, name, the value right under it, then its one action. */
function ContactCard({
  icon,
  label,
  children,
  action,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  action: ReactNode;
}) {
  return (
    <li className="flex flex-col rounded-2xl bg-paper p-6 shadow-card sm:p-7">
      <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand">{icon}</span>
      <h2 className="mt-5 text-sm font-semibold text-ink-soft">{label}</h2>
      <div className="mt-1 font-semibold text-ink">{children}</div>
      <div className="mt-4">{action}</div>
    </li>
  );
}

/**
 * A still map of the practice (public/photo/konum-haritasi.webp, centred on it), linked to
 * Google Maps. A picture instead of an embedded map: no third-party cookies, no script, and
 * it costs the page one small image.
 */
function PracticeMap({ href, alt, credit, label }: { href: string; alt: string; credit: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group relative mt-6 block overflow-hidden rounded-xl border border-line bg-sand outline-offset-4"
    >
      <Image
        src={practiceMap}
        alt={alt}
        sizes="(min-width: 1024px) 34rem, 92vw"
        className="aspect-16/10 h-auto w-full object-cover transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.03]"
      />
      {/* The pin's tip sits on the centre, where the address is. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 32 42"
        className="absolute top-1/2 left-1/2 h-11 w-auto -translate-x-1/2 -translate-y-full text-brand drop-shadow-[0_6px_8px_rgb(26_51_34/0.28)]"
      >
        <path d="M16 0C7.2 0 0 7 0 15.7 0 27.5 16 42 16 42s16-14.5 16-26.3C32 7 24.8 0 16 0Z" fill="currentColor" />
        <circle cx="16" cy="15.5" r="6" fill="#fbf8f3" />
      </svg>
      <span className="absolute right-0 bottom-0 rounded-tl-md bg-paper/85 px-2 py-0.5 text-[0.6875rem] text-ink-soft">
        {credit}
      </span>
    </a>
  );
}

export function contactMetadata(locale: Locale) {
  const t = COPY[locale];
  return pageMetadata("contact", locale, { title: t.title, description: t.description });
}

export async function ContactView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const newTab = ui(locale).newTab;
  const contact = await getContact();
  const wa = whatsappHref(contact.whatsapp, WHATSAPP_GREETING[locale]);

  return (
    <>
      <PageHero locale={locale} title={t.title} crumbs={[{ href: pagePath("contact", locale), label: t.title }]} />

      <Section tone="ivory" aria-label={t.channels} className="py-16 sm:py-20 lg:py-24">
        <Container>
          <ul data-wa-cta className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <ContactCard
              icon={<WhatsAppIcon className="size-5" />}
              label="WhatsApp"
              action={
                <Button asChild size="sm" className="w-full">
                  <a href={wa} target="_blank" rel="noopener noreferrer">
                    {t.whatsappAction}
                    <span className="sr-only"> ({newTab})</span>
                  </a>
                </Button>
              }
            >
              {t.whatsappText}
            </ContactCard>
            <ContactCard
              icon={<PhoneIcon aria-hidden="true" className="size-5" />}
              label={t.phone}
              action={
                <Button asChild size="sm" variant="outline" className="w-full">
                  <a href={telHref(contact.phoneDisplay)}>{t.phoneAction}</a>
                </Button>
              }
            >
              <span className="tabular">{contact.phoneDisplay}</span>
            </ContactCard>
            <ContactCard
              icon={<MailIcon aria-hidden="true" className="size-5" />}
              label={t.email}
              action={
                <Button asChild size="sm" variant="outline" className="w-full">
                  <a href={`mailto:${contact.email}`}>{t.emailAction}</a>
                </Button>
              }
            >
              <span className="wrap-anywhere">{contact.email}</span>
            </ContactCard>
            <ContactCard
              icon={<InstagramIcon className="size-5" />}
              label="Instagram"
              action={
                <Button asChild size="sm" variant="outline" className="w-full">
                  <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {t.instagramAction}
                    <span className="sr-only"> ({newTab})</span>
                  </a>
                </Button>
              }
            >
              <span className="wrap-anywhere">{instagramHandle(contact.instagramUrl)}</span>
            </ContactCard>
          </ul>

          {/* The form spans the first two card columns; the address sits under the other two. */}
          <div className="mt-5 grid gap-5 lg:grid-cols-4">
            <div className="rounded-2xl bg-paper p-6 shadow-card sm:p-8 lg:col-span-2">
              <h2 className="mb-8 text-2xl font-bold sm:text-3xl">{t.form}</h2>
              <ContactForm locale={locale} />
            </div>
            <div className="rounded-2xl bg-paper p-6 shadow-card sm:p-8 lg:col-span-2 lg:self-start">
              <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
                <MapPinIcon aria-hidden="true" className="size-5" />
              </span>
              <h2 className="mt-5 text-2xl font-bold sm:text-3xl">{t.address}</h2>
              <address className="mt-4 text-lg leading-relaxed not-italic">
                {addressLines(contact.address).map((line, i) => (
                  <span key={line} className={i === 0 ? "block font-semibold text-ink" : "block text-ink-soft"}>
                    {line}
                  </span>
                ))}
              </address>
              {/* The picture shows this address only; a new address in Studio hides it until it is redrawn. */}
              {contact.address.street === SITE.address.street ? (
                <PracticeMap
                  href={contact.mapsUrl}
                  alt={t.mapAlt}
                  credit={t.mapCredit}
                  label={`${t.mapAlt} (${t.maps}, ${newTab})`}
                />
              ) : null}
              <Button asChild variant="outline" className="mt-6">
                <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {t.directions} <ArrowUpRightIcon />
                  <span className="sr-only">
                    {" "}
                    ({t.maps}, {newTab})
                  </span>
                </a>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
      {/* Toasts only where a form can raise one. */}
      <Toaster />
    </>
  );
}
