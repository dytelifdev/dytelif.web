import Link from "next/link";
import { PortableText } from "@/components/portable-text";
import type { Locale } from "@/i18n/config";
import { legalLinks } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { PageHero } from "./page-hero";
import { Container, Section } from "./section";

const NAV_LABEL = { tr: "Bilgilendirme metinleri", en: "Information pages" } as const;

/** KVKK, privacy and cookie pages: the text beside a list of all three. */
export function LegalPage({
  locale,
  href,
  title,
  lead,
  value,
}: {
  locale: Locale;
  href: string;
  title: string;
  lead: string;
  value: Parameters<typeof PortableText>[0]["value"];
}) {
  return (
    <>
      <PageHero locale={locale} title={title} lead={lead} crumbs={[{ href, label: title }]} />
      <Section tone="ivory" className="py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16">
          <nav aria-label={NAV_LABEL[locale]} className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {legalLinks(locale).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={item.href === href ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-lg px-4 font-semibold transition-colors",
                      "bg-sand text-ink hover:bg-brand-soft hover:text-brand lg:bg-transparent",
                      "aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="prose-site [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_li]:mb-1.5 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&>h2:first-child]:mt-0">
            <PortableText value={value} />
          </article>
        </Container>
      </Section>
    </>
  );
}
