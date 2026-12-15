import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PROCESS } from "@/content/general";
import type { Locale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { photo } from "@/lib/photos";
import { Photo } from "./photo";
import { Container, Section } from "./section";

const COPY = {
  tr: {
    title: "Süreç nasıl işliyor?",
    lead: "Her program ön değerlendirmeyle başlar ve düzenli takiple güncellenir. Yüz yüze ya da online, süreç aynıdır.",
    book: "Randevu talebi gönderin",
  },
  en: {
    title: "How does it work?",
    lead: "Every programme starts with a first assessment and is updated through regular follow-up. In person or online, the process is the same.",
    book: "Send an appointment request",
  },
} as const;

/** The four steps of a consultation, in order, on the green band. */
export function Process({
  locale,
  secondary,
}: {
  locale: Locale;
  /** The outline button beside "Randevu talebi". */
  secondary: { href: string; label: string };
}) {
  const t = COPY[locale];
  return (
    <Section tone="green" aria-labelledby="surec" className="overflow-hidden py-16 sm:py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="surec" className="text-headline font-bold">
            {t.title}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-white/80">{t.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild size="lg" variant="white">
              <Link href={pagePath("appointment", locale)}>{t.book}</Link>
            </Button>
            <Button asChild size="lg" variant="outline-light">
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          </div>
          <Photo
            fallback={photo("process", locale)}
            aspect={16 / 10}
            sizes="(min-width: 1024px) 30rem, 92vw"
            className="mt-8 bg-white/10 ring-1 ring-white/10"
          />
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {PROCESS[locale].map((step, i) => (
            <li key={step.term} className="rounded-2xl bg-white/8 p-6 sm:p-7">
              <span
                aria-hidden="true"
                className="tabular grid size-12 place-items-center rounded-full bg-cream text-lg font-extrabold text-brand"
              >
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold">{step.term}</h3>
              <p className="mt-2 leading-relaxed text-white/80">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
