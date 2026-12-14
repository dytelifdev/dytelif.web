import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { CredentialViewer, type ViewerLabels } from "@/components/site/credential-viewer";
import { PageHero } from "@/components/site/page-hero";
import { hasPartners, Partners } from "@/components/site/partners";
import { Photo } from "@/components/site/photo";
import { Container, Section, SectionHeader, tonesFromEnd, type Tone } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { getCertificates, getDiploma } from "@/content/credentials";
import { PRINCIPLES, STORY } from "@/content/general";
import { loadOfferings } from "@/lib/offerings";
import { type Locale, pickLocale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { ui, WHATSAPP_GREETING } from "@/i18n/ui";
import { getContact } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { photo } from "@/lib/photos";
import { PROFILE } from "@/lib/profile";
import { whatsappHref } from "@/lib/site";
import type { BlockContent } from "@/sanity/types";
import { getSettings } from "@/sanity/fetch";

const COPY = {
  tr: {
    title: "Hakkımda",
    description:
      "Diyetisyen Elif Sude Özkan: Acıbadem Üniversitesi Beslenme ve Diyetetik mezunu. Kişiye özel, ölçüme dayalı ve sürdürülebilir beslenme danışmanlığı; Nilüfer, Bursa'da yüz yüze, Türkiye'nin her yerinden online.",
    hello: "Merhaba, ben",
    book: "Randevu talebi gönderin",
    principles: "Çalışma prensiplerim",
    whatIDo: "Neler yapıyorum?",
    whatIDoLead: "Her dönemin ve her ihtiyacın kendine özgü bir beslenme yaklaşımı var.",
    diploma: "Diploma",
    certificates: "Sertifikalar",
    certificatesLead: "Mezuniyetimden bu yana tamamladığım eğitimler.",
    moments: "Kareler",
    viewer: { enlarge: "Belgeyi büyütün", close: "Kapat" },
  },
  en: {
    title: "About",
    description:
      "Dietitian Elif Sude Özkan, a graduate in Nutrition and Dietetics from Acıbadem University. Personal, measurement-based and sustainable nutrition counselling: in person in Nilüfer, Bursa, and online across Türkiye.",
    hello: "Hello, I'm",
    book: "Send an appointment request",
    principles: "How I work",
    whatIDo: "What I do",
    whatIDoLead: "Every stage of life and every need calls for its own approach to nutrition.",
    diploma: "Diploma",
    certificates: "Certificates",
    certificatesLead: "Courses I have completed since graduating.",
    moments: "Moments",
    viewer: { enlarge: "Enlarge document", close: "Close" },
  },
} as const;

/** Plain paragraphs from the Studio text, so it reads as the hero's lead. */
function paragraphs(value: BlockContent | null | undefined) {
  return (value ?? []).flatMap((block) => {
    if (block._type !== "block") return [];
    const text = (block.children ?? [])
      .map((span) => span.text ?? "")
      .join("")
      .trim();
    return text ? [text] : [];
  });
}

export function aboutMetadata(locale: Locale) {
  const t = COPY[locale];
  return pageMetadata("about", locale, { title: t.title, description: t.description });
}

export async function AboutView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const labels: ViewerLabels = t.viewer;
  const [settings, contact, partners] = await Promise.all([getSettings(), getContact(), hasPartners()]);
  const studioStory = paragraphs(pickLocale(settings?.aboutIntro, locale));
  const story = studioStory.length > 0 ? studioStory : STORY[locale];
  const diploma = getDiploma(locale);
  const certificates = getCertificates(locale);
  const specialties = await loadOfferings(locale, "specialty");
  const moments = [photo("measurement", locale), photo("consult", locale), photo("event", locale)];

  const bands: ((tone: Tone) => ReactNode)[] = [
    (tone) => (
      <Section key="principles" tone={tone} aria-labelledby="prensipler" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeader id="prensipler" title={t.principles} align="center" />
          <ul className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {PRINCIPLES[locale].map((item) => (
              <li key={item.title} className="rounded-2xl bg-paper p-8 shadow-card">
                <h3 className="text-2xl font-bold text-brand">{item.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    ),
    (tone) => (
      <Section key="what" tone={tone} aria-labelledby="neler-yapiyorum" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeader
            id="neler-yapiyorum"
            title={t.whatIDo}
            lead={t.whatIDoLead}
            action={
              <Button asChild variant="outline">
                <Link href={pagePath("specialties", locale)}>
                  {ui(locale).allSpecialties} <ArrowRightIcon />
                </Link>
              </Button>
            }
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {specialties.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  prefetch
                  className="group flex h-full items-center gap-4 rounded-2xl border border-line p-3 transition-colors hover:border-brand/40 hover:bg-brand-soft"
                >
                  <Photo fallback={item.image} aspect={1} alt="" sizes="4rem" className="size-16 shrink-0 rounded-xl" />
                  <span className="flex-1 leading-snug font-semibold text-ink group-hover:text-brand">
                    {item.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    ),
    (tone) => (
      <Section key="diploma" tone={tone} aria-labelledby="diploma" className="py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2 id="diploma" className="text-headline font-bold">
              {t.diploma}
            </h2>
            <p className="mt-5 text-xl leading-snug font-bold text-ink">{diploma.title}</p>
            <p className="mt-2 text-lg leading-relaxed text-ink-soft">{diploma.issuer}</p>
            <p className="tabular mt-3 font-semibold text-brass-ink">{diploma.detail}</p>
          </div>
          <div className="relative rounded-2xl bg-paper p-3 shadow-card sm:p-4">
            <CredentialViewer
              image={diploma.image}
              alt={diploma.alt}
              title={diploma.title}
              description={`${diploma.issuer} · ${diploma.detail}`}
              labels={labels}
              sizes="(min-width: 1024px) 40rem, 92vw"
              frameClassName="aspect-10/7"
            />
          </div>
        </Container>
      </Section>
    ),
    (tone) => (
      <Section key="certificates" tone={tone} aria-labelledby="sertifikalar" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeader id="sertifikalar" title={t.certificates} lead={t.certificatesLead} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {certificates.map((item) => (
              <li
                key={item.id}
                className="relative flex flex-col rounded-2xl bg-paper p-3 shadow-card transition-shadow duration-300 hover:shadow-lift sm:p-4"
              >
                <CredentialViewer
                  image={item.image}
                  alt={item.alt}
                  title={item.title}
                  description={`${item.issuer} · ${item.detail}`}
                  labels={labels}
                  sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 92vw"
                  frameClassName="aspect-square"
                />
                <div className="px-1 pt-4 pb-1">
                  <h3 className="leading-snug font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-snug text-ink-soft">{item.issuer}</p>
                  <p className="tabular mt-2 text-sm font-semibold text-brass-ink">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    ),
    (tone) => (
      <Section key="moments" tone={tone} aria-labelledby="kareler" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeader id="kareler" title={t.moments} />
          <ul className="grid grid-cols-3 gap-3 sm:gap-6">
            {moments.map((moment) => (
              <li key={moment.src.src}>
                <Photo fallback={moment} aspect={4 / 5} sizes="(min-width: 1024px) 25rem, 31vw" />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    ),
    ...(partners ? [(tone: Tone) => <Partners key="partners" locale={locale} tone={tone} />] : []),
  ];
  const tones = tonesFromEnd(bands.length);

  return (
    <>
      <PageHero
        locale={locale}
        title={`${t.hello} ${PROFILE.name}`}
        lead={story}
        crumbs={[{ href: pagePath("about", locale), label: t.title }]}
      >
        <Button asChild size="lg" variant="white">
          <Link href={pagePath("appointment", locale)}>{t.book}</Link>
        </Button>
        <Button asChild size="lg" variant="outline-light">
          <a href={whatsappHref(contact.whatsapp, WHATSAPP_GREETING[locale])} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> {ui(locale).whatsappCta}
          </a>
        </Button>
      </PageHero>
      {bands.map((render, i) => render(tones[i]))}
    </>
  );
}
