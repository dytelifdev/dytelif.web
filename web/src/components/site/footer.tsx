import { cacheLife } from "next/cache";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Link from "next/link";
import { Lockup, Monogram } from "@/components/brand/logo";
import { InstagramIcon, UhutSancarMark, WhatsAppIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { WHATSAPP_GREETING } from "@/i18n/ui";
import { getContact, telHref } from "@/lib/contact";
import { legalLinks, NAV_LABELS } from "@/lib/navigation";
import { loadOfferings } from "@/lib/offerings";
import { addressLines, SITE, whatsappHref } from "@/lib/site";
import { Container } from "./section";
import { SocialLinks } from "./social-links";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const COPY = {
  tr: {
    ctaTitle: "İlk adımı birlikte atalım.",
    ctaText: "Bir mesaj ya da kısa bir telefon yeterli; gerisini birlikte planlayalım.",
    whatsapp: "WhatsApp'tan yazın",
    call: "Hemen arayın",
    instagram: "Instagram'da takip edin",
    slogan: "Bilinçli beslenme, güçlü vücut!",
    description: "Sadece zayıflamayı değil, daha güçlü bir “sen”i hedefliyoruz…",
    follow: "Beni sosyal medyada takip edin",
    pages: "Sayfalar",
    corporate: "Kurumsal",
    contact: "İletişim",
    home: "Ana sayfa",
    appointment: "Randevu talebi",
    rights: "Tüm hakları saklıdır.",
    role: "Diyetisyen",
    technologyPartner: "Teknoloji Partneri",
  },
  en: {
    ctaTitle: "Let's take the first step together.",
    ctaText: "A message or a short call is all it takes; we'll plan the rest together.",
    whatsapp: "Message on WhatsApp",
    call: "Call now",
    instagram: "Follow on Instagram",
    slogan: "Mindful eating, a stronger body!",
    description: "Not just weight loss: we aim for a stronger you…",
    follow: "Follow me on social media",
    pages: "Pages",
    corporate: "About & legal",
    contact: "Contact",
    home: "Home",
    appointment: "Appointment request",
    rights: "All rights reserved.",
    role: "Dietitian",
    technologyPartner: "Technology Partner",
  },
} as const;

// Rows sit close together; the 36px row still clears the 24px minimum target size.
const linkClass = "inline-flex min-h-9 items-center gap-2.5 text-white/75 transition-colors hover:text-white";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 text-base font-bold text-white">{title}</h2>
      <ul>{children}</ul>
    </div>
  );
}

export async function Footer({ locale }: { locale: Locale }) {
  const [contact, year, services] = await Promise.all([getContact(), currentYear(), loadOfferings(locale, "service")]);
  const t = COPY[locale];
  const nav = NAV_LABELS[locale];
  const wa = whatsappHref(contact.whatsapp, WHATSAPP_GREETING[locale]);
  const pages = [
    { href: pagePath("home", locale), label: t.home },
    { href: pagePath("specialties", locale), label: nav.specialties },
    { href: pagePath("services", locale), label: nav.services },
    { href: pagePath("blog", locale), label: nav.blog },
    { href: pagePath("faq", locale), label: nav.faq },
    { href: pagePath("appointment", locale), label: t.appointment },
  ];
  const corporate = [
    { href: pagePath("about", locale), label: nav.about },
    ...legalLinks(locale),
    { href: pagePath("contact", locale), label: nav.contact },
  ];

  return (
    <footer data-tone="dark" className="text-white">
      {/* The contact box sits across the seam between the page and the night-green footer. One
          gradient paints both halves, and the green below starts a pixel higher underneath it.
          The gradient must not repeat: iOS Safari draws it a device pixel short, and a repeat
          put the next tile's ivory top in that row, a light hairline across the phone footer. */}
      <div className="relative z-10 bg-deep bg-[linear-gradient(to_bottom,var(--color-ivory)_50%,var(--color-deep)_50%)] bg-no-repeat">
        <Container>
          <div className="flex flex-col gap-6 rounded-2xl bg-brand px-6 py-8 sm:px-10 lg:px-14 lg:py-10 xl:flex-row xl:items-center xl:justify-between">
            <div className="xl:min-w-0">
              <p className="text-2xl font-bold text-cream sm:text-3xl">{t.ctaTitle}</p>
              <p className="mt-2 text-white/80">{t.ctaText}</p>
            </div>
            {/* Three actions: one row beside the text on wide screens, wrapping below it otherwise. */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:shrink-0 xl:flex-nowrap">
              <Button asChild size="lg" variant="cream">
                <a href={wa} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> {t.whatsapp}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <a href={telHref(contact.phoneDisplay)}>
                  <PhoneIcon /> {t.call}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon /> {t.instagram}
                </a>
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <div className="relative -mt-px overflow-hidden bg-deep pb-28 sm:pb-12">
        {/* Her ES mark as a faint watermark, bottom right. */}
        <Monogram
          label=""
          className="pointer-events-none absolute -right-16 -bottom-24 h-104 w-auto text-cream opacity-[0.045] sm:-right-10 lg:h-136"
        />
        <Container className="relative pt-14 lg:pt-16">
          <div className="flex flex-col gap-8 border-b border-white/12 pb-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <Lockup className="h-10 max-w-full text-white sm:h-11" />
              <p className="mt-6 text-xl font-semibold text-cream sm:text-2xl">{t.slogan}</p>
              <p className="mt-2 text-white/65">{t.description}</p>
            </div>
            {contact.socials.length > 0 ? (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <p className="font-semibold">{t.follow}</p>
                <SocialLinks socials={contact.socials} locale={locale} variant="circle-dark" />
              </div>
            ) : null}
          </div>

          <div className="grid gap-10 py-12 sm:grid-cols-2 xl:grid-cols-4">
            <Column title={t.pages}>
              {pages.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </Column>
            <Column title={nav.services}>
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={service.href} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </Column>
            <Column title={t.corporate}>
              {corporate.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </Column>
            <Column title={t.contact}>
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <WhatsAppIcon className="size-4 shrink-0" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={telHref(contact.phoneDisplay)} className={`${linkClass} tabular`}>
                  <PhoneIcon aria-hidden="true" className="size-4 shrink-0" /> {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={`${linkClass} wrap-anywhere`}>
                  <MailIcon aria-hidden="true" className="size-4 shrink-0" /> {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} items-start py-1.5`}
                >
                  <MapPinIcon aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  <address className="not-italic">
                    {addressLines(contact.address).map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </a>
              </li>
            </Column>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/12 pt-6 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between">
            <p className="tabular">
              © {year} {SITE.name}. {t.rights}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <p>
                {t.role} · {contact.location}
              </p>
              <span aria-hidden="true" className="hidden h-5 w-px bg-white/20 sm:block" />
              <a
                href="https://uhutsancar.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-6 items-center gap-2.5 self-start transition-colors hover:text-white"
              >
                {t.technologyPartner}
                <span className="inline-flex items-center gap-1.5 text-white/90 transition-colors group-hover:text-white">
                  <UhutSancarMark className="h-5.5 w-auto" />
                  <span className="text-base leading-none font-light tracking-[-0.03em]">
                    uhut<span className="text-white/60">sancar</span>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
