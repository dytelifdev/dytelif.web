import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { Container, Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { NAV_LABELS } from "@/lib/navigation";

export const NOT_FOUND_COPY = {
  tr: {
    title: "Sayfa bulunamadı",
    heading: "Aradığınız sayfa bulunamadı",
    text: "Sayfa taşınmış ya da kaldırılmış olabilir. Ana sayfadan ya da aşağıdaki bağlantılardan devam edebilirsiniz.",
    home: "Ana sayfaya dönün",
    request: "Randevu talebi",
  },
  en: {
    title: "Page not found",
    heading: "We couldn't find that page",
    text: "It may have moved or been removed. You can carry on from the home page or the links below.",
    home: "Back to the home page",
    request: "Appointment request",
  },
} as const;

export function NotFoundView({ locale }: { locale: Locale }) {
  const t = NOT_FOUND_COPY[locale];
  const label = NAV_LABELS[locale];
  const shortcuts = [
    { href: pagePath("specialties", locale), label: label.specialties },
    { href: pagePath("services", locale), label: label.services },
    { href: pagePath("about", locale), label: label.about },
    { href: pagePath("blog", locale), label: label.blog },
    { href: pagePath("appointment", locale), label: t.request },
  ];

  return (
    <Section tone="ivory" className="py-20 sm:py-28 lg:py-32">
      <Container className="flex flex-col items-center text-center">
        <p
          aria-hidden="true"
          className="tabular text-[clamp(6rem,4rem+10vw,11rem)] leading-none font-extrabold tracking-tight text-brand"
        >
          404
        </p>
        <h1 className="mt-4 text-title font-extrabold">{t.heading}</h1>
        <p className="mt-4 max-w-lg text-lg text-ink-soft">{t.text}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={pagePath("home", locale)}>{t.home}</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href={pagePath("contact", locale)}>{label.contact}</Link>
          </Button>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-2">
          {shortcuts.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sand px-4 font-semibold text-ink transition-colors hover:bg-brand-soft hover:text-brand"
              >
                {item.label} <ArrowRightIcon aria-hidden="true" className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
