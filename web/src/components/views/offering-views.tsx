import { ArrowRightIcon, CheckIcon, MapPinIcon, VideoIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { JsonLd } from "@/components/json-ld";
import { BmiCalculator } from "@/components/site/bmi-calculator";
import { Faq } from "@/components/site/faq";
import { OfferingGrid } from "@/components/site/offering-grid";
import { PageHero, PageHeroSkeleton } from "@/components/site/page-hero";
import { Photo } from "@/components/site/photo";
import { Process } from "@/components/site/process";
import { Container, Section } from "@/components/site/section";
import { TermRows } from "@/components/site/term-rows";
import { Button } from "@/components/ui/button";
import { SERVICES_LEAD } from "@/content/general";
import { type Offering, paragraphs } from "@/content/offerings";
import type { Locale } from "@/i18n/config";
import { languageAlternates, offeringIndex, pagePath, type OfferingKind } from "@/i18n/routes";
import { ui, whatsappAbout } from "@/i18n/ui";
import { getContact } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { findOffering, loadOfferings } from "@/lib/offerings";
import { ogLocale, openGraph } from "@/lib/open-graph";
import { JOB_TITLE, PROFILE } from "@/lib/profile";
import { SITE, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const COPY = {
  tr: {
    specialty: {
      title: "Uzmanlık Alanlarım",
      description:
        "Bebeklikten ileri yaşa; gebelik, kadın sağlığı ve PMOS, diyabet, insülin direnci, sindirim sağlığı ve sporcu beslenmesinde kişiye özel danışmanlık. Nilüfer, Bursa ve online.",
      lead: "Sizin hikâyeniz, sizin bedeniniz ve tamamen size özel bir yol haritası…",
      list: "Uzmanlık alanları listesi",
      others: "Diğer uzmanlık alanları",
      faq: "Bu alanla ilgili sorular",
    },
    service: {
      title: "Hizmetler",
      description:
        "Yüz yüze danışmanlık, online danışmanlık ve vücut analizi: Nilüfer, Bursa'da yüz yüze, Türkiye'nin her yerinden online.",
      list: "Hizmet listesi",
      others: "Diğer hizmetler",
      faq: "Bu hizmetle ilgili sorular",
    },
    book: "Randevu talebi gönderin",
    whereToStart: "Nereden başlamalı?",
    whereLead: "Size en yakın cümleyi seçin. Emin değilseniz ön görüşmede birlikte karar veririz.",
    decide: "Birlikte karar verelim",
    decideMessage: "Merhaba, web sitenizden ulaşıyorum. Hangi alanın bana uygun olduğunu öğrenmek istiyorum.",
    ask: "Soru sorun",
    forWhom: "Kimler için?",
    included: "Görüşmede neler var?",
    reportIncluded: "Ölçüm raporunuzda neler var?",
    preparation: "Ölçüm öncesi nelere dikkat etmelisiniz?",
    inPerson: "Yüz yüze",
    online: "Online",
    onlineText: "WhatsApp, Zoom, Google Meet",
    asideTitle: "Ön görüşme için",
    asideText: "Talep bırakın ya da sorunuzu WhatsApp'tan sorun.",
    measurementAsideTitle: "Ölçüm randevusu için",
    measurementAsideText: "Talebinizi bırakın; uygun gün ve saat için size dönüş yapılsın.",
    faqLead: "Aklınızdaki başka bir soruyu doğrudan sorabilirsiniz.",
    serviceType: "Beslenme danışmanlığı",
    bodyAnalysisType: "Vücut analizi ve ölçüm",
    country: "Türkiye",
    notFound: "Sayfa bulunamadı",
  },
  en: {
    specialty: {
      title: "My specialties",
      description:
        "From infancy to later life: personal counselling for pregnancy, women's health and PMOS, diabetes, insulin resistance, digestive health and sports nutrition. Nilüfer, Bursa and online.",
      lead: "Your story, your body and a roadmap made entirely for you…",
      list: "List of specialties",
      others: "Other specialties",
      faq: "Questions about this specialty",
    },
    service: {
      title: "Services",
      description:
        "In-person consultations, online consultations and body composition analysis: in person in Nilüfer, Bursa, and online from anywhere in Türkiye.",
      list: "List of services",
      others: "Other services",
      faq: "Questions about this service",
    },
    book: "Send an appointment request",
    whereToStart: "Where to start?",
    whereLead: "Pick the sentence closest to you. If you're not sure, we'll decide together at the first consultation.",
    decide: "Let's decide together",
    decideMessage: "Hello, I'm writing from your website. I'd like to find out which specialty suits me.",
    ask: "Ask a question",
    forWhom: "Who is it for?",
    included: "What does a consultation include?",
    reportIncluded: "What is included in your measurement report?",
    preparation: "How should you prepare for the measurement?",
    inPerson: "In person",
    online: "Online",
    onlineText: "WhatsApp, Zoom, Google Meet",
    asideTitle: "For a first consultation",
    asideText: "Leave a request, or ask your question on WhatsApp.",
    measurementAsideTitle: "For a measurement appointment",
    measurementAsideText: "Leave your request and you will be contacted to arrange a suitable day and time.",
    faqLead: "You can ask any other question directly.",
    serviceType: "Nutrition counselling",
    bodyAnalysisType: "Body analysis and measurement",
    country: "Türkiye",
    notFound: "Page not found",
  },
} as const;

function appointmentHref(id: string, locale: Locale) {
  return `${pagePath("appointment", locale)}?${locale === "tr" ? "hizmet" : "service"}=${id}`;
}

/* ------------------------------------------------------------------ index pages */

export function offeringIndexMetadata(kind: OfferingKind, locale: Locale) {
  const t = COPY[locale][kind];
  return pageMetadata(offeringIndex(kind), locale, { title: t.title, description: t.description });
}

/** /uzmanlik-alanlari: the eight specialties and a guide to the right one. */
export async function SpecialtiesView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const items = await loadOfferings(locale, "specialty");
  const contact = await getContact();

  return (
    <>
      <PageHero
        locale={locale}
        title={t.specialty.title}
        lead={t.specialty.lead}
        crumbs={[{ href: pagePath("specialties", locale), label: t.specialty.title }]}
      >
        <Button asChild size="lg" variant="white">
          <Link href={pagePath("appointment", locale)}>{t.book}</Link>
        </Button>
      </PageHero>
      <Section tone="sand" aria-label={t.specialty.list} className="py-16 sm:py-20 lg:py-24">
        <Container>
          <OfferingGrid items={items} locale={locale} headingLevel="h2" eagerFirst={2} />
        </Container>
      </Section>

      <Section tone="ivory" aria-labelledby="nereden-baslamali" className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="nereden-baslamali" className="text-headline font-bold">
              {t.whereToStart}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t.whereLead}</p>
            <div data-wa-cta className="mt-8">
              <Button asChild variant="outline">
                <a href={whatsappHref(contact.whatsapp, t.decideMessage)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> {t.decide}
                </a>
              </Button>
            </div>
          </div>
          <ul className="border-t border-brass/60">
            {items
              .filter((item) => item.need)
              .map((item) => (
                <li key={item.id} className="border-b border-line">
                  <Link
                    href={item.href}
                    prefetch
                    className="group -mx-3 flex items-center gap-5 rounded-lg px-3 py-5 transition-colors hover:bg-paper sm:py-6"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg leading-snug font-semibold text-ink sm:text-xl">{item.need}</span>
                      <span className="mt-1 block text-[0.9375rem] font-semibold text-brand">{item.title}</span>
                    </span>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-5 shrink-0 text-brand transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}

/** /hizmetler: the three ways to work together and the process. */
export async function ServicesView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const items = await loadOfferings(locale, "service");

  return (
    <>
      <PageHero
        locale={locale}
        title={t.service.title}
        lead={SERVICES_LEAD[locale]}
        crumbs={[{ href: pagePath("services", locale), label: t.service.title }]}
      >
        <Button asChild size="lg" variant="white">
          <Link href={pagePath("appointment", locale)}>{t.book}</Link>
        </Button>
      </PageHero>
      <Section tone="sand" aria-label={t.service.list} className="py-16 sm:py-20 lg:py-24">
        <Container>
          <OfferingGrid items={items} locale={locale} headingLevel="h2" eagerFirst={3} />
        </Container>
      </Section>
      {/* The last band on the page: ivory room below it, so the footer's contact box sits on the
          ivory seam as on every other page instead of running into the green. */}
      <Process locale={locale} className="mb-16 sm:mb-20 lg:mb-24" />
    </>
  );
}

function IncludedList({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
            <CheckIcon aria-hidden="true" className="size-3.5" strokeWidth={3} />
          </span>
          <span className="text-ink">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** A sand card with a checked list: "Görüşmede neler var?" and the measurement checklists. */
function ListCard({ title, items, className }: { title: string; items: readonly string[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <div className={cn("mt-12 rounded-2xl bg-sand p-6 first:mt-0 sm:p-8", className)}>
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-6">
        <IncludedList items={items} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ detail pages */

/**
 * Every slug of one kind in one language, for generateStaticParams. A page added in Studio
 * after the build has no prebuilt page; it renders on its first visit.
 */
export async function offeringParams(kind: OfferingKind, locale: Locale) {
  return (await loadOfferings(locale, kind)).map((o) => ({ slug: o.slug }));
}

export async function offeringMetadata(kind: OfferingKind, slug: string, locale: Locale): Promise<Metadata> {
  const { offering } = await findOffering(kind, slug, locale);
  if (!offering) return { title: COPY[locale].notFound, robots: { index: false } };
  const { paths } = offering;
  // Share cards of a built-in page show its photo, cut to 1200x630 JPEG in public/og so WhatsApp,
  // Facebook and LinkedIn all accept it; an added page uses its Studio photo or the site's card.
  const og = await openGraph({ type: "website", ...ogLocale(locale) }, offering.photo);
  return {
    title: offering.seoTitle || offering.title,
    description: offering.seoDescription || offering.summary,
    alternates: paths.en
      ? languageAlternates({ tr: paths.tr, en: paths.en }, locale)
      : { canonical: paths.tr, languages: { tr: paths.tr, "x-default": paths.tr } },
    openGraph: offering.builtIn
      ? {
          ...og,
          images: [
            { url: `/og/${offering.id}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: offering.image.alt },
          ],
        }
      : og,
  };
}

/**
 * A specialty or service page. Params are read inside Suspense, so navigation paints at
 * once and prefetched links fill instantly.
 */
export function OfferingPage({
  kind,
  locale,
  params,
}: {
  kind: OfferingKind;
  locale: Locale;
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<PageHeroSkeleton media locale={locale} />}>
      <OfferingDetail kind={kind} locale={locale} params={params} />
    </Suspense>
  );
}

async function OfferingDetail({
  kind,
  locale,
  params,
}: {
  kind: OfferingKind;
  locale: Locale;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { all, offering } = await findOffering(kind, slug, locale);
  if (!offering) notFound();
  const { id } = offering;
  const t = COPY[locale];
  // The aside lists a few neighbours, the ones after this page and round to the start, so it
  // stays beside the text instead of running far below it; the index link covers the rest.
  const at = all.findIndex((o) => o.id === id);
  const others = [...all.slice(at + 1), ...all.slice(0, Math.max(at, 0))].filter((o) => o.id !== id);
  const contact = await getContact();
  const appointment = appointmentHref(id, locale);
  const wa = whatsappHref(contact.whatsapp, whatsappAbout(locale, offering.title));
  const index = pagePath(offeringIndex(kind), locale);
  const bodyAnalysis = id === "vucut-analizi-ve-olcum";
  // The titled band shows only when it has something to list.
  const focus = offering.focus?.title && offering.focus.points.length > 0 ? offering.focus : undefined;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: offering.title,
          description: offering.summary,
          serviceType: bodyAnalysis ? t.bodyAnalysisType : t.serviceType,
          areaServed: [contact.location, t.country],
          url: `${SITE.url}${offering.href}`,
          provider: { "@type": "Person", name: PROFILE.name, jobTitle: JOB_TITLE[locale], url: SITE.url },
        }}
      />
      <PageHero
        locale={locale}
        title={offering.title}
        lead={offering.heroLead ? offering.summary : undefined}
        crumbs={[
          { href: index, label: t[kind].title },
          { href: offering.href, label: offering.title },
        ]}
        media={
          <Photo
            image={offering.photo}
            fallback={offering.hero}
            aspect={offering.hero.aspect}
            eager
            sizes="(min-width: 1024px) 32rem, 92vw"
            // A tall photo is kept narrower, so the band does not outgrow the first screen.
            className={cn("bg-white/10", offering.hero.aspect < 1 && "mx-auto max-w-88 lg:mr-0 lg:max-w-96")}
          />
        }
      >
        <Button asChild size="lg" variant="white">
          <Link href={appointment}>{t.book}</Link>
        </Button>
        <Button asChild size="lg" variant="outline-light">
          <a href={wa} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> {t.ask}
          </a>
        </Button>
      </PageHero>

      <Section tone="ivory" className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16">
          <div>
            {offering.intro ? (
              <div className="grid max-w-2xl gap-5 text-lg leading-relaxed text-ink">
                {paragraphs(offering.intro).map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            ) : null}

            {bodyAnalysis ? (
              <BmiCalculator
                locale={locale}
                appointmentHref={appointment}
                consultationHref={pagePath("appointment", locale)}
              />
            ) : null}

            {offering.audience.length > 0 ? (
              <>
                <h2 className="mt-12 text-2xl font-bold first:mt-0 sm:text-3xl">{t.forWhom}</h2>
                <ul className="mt-6 grid gap-3.5">
                  {offering.audience.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                        <CheckIcon aria-hidden="true" className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-ink">{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <ListCard title={bodyAnalysis ? t.reportIncluded : t.included} items={offering.included} />
            {offering.preparation?.length ? (
              <ListCard title={t.preparation} items={offering.preparation} className="mt-5" />
            ) : null}

            {kind === "specialty" ? <Formats locale={locale} contact={contact} /> : null}
          </div>

          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div data-wa-cta className="rounded-2xl bg-sand p-6 sm:p-7">
              <p className="text-lg font-bold">{bodyAnalysis ? t.measurementAsideTitle : t.asideTitle}</p>
              <p className="mt-2 text-ink-soft">{bodyAnalysis ? t.measurementAsideText : t.asideText}</p>
              <div className="mt-5 grid gap-3">
                <Button asChild>
                  <Link href={appointment}>{t.book}</Link>
                </Button>
                <Button asChild variant="outline">
                  <a href={wa} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> {ui(locale).whatsappCta}
                  </a>
                </Button>
              </div>
            </div>
            <OtherOfferings
              label={t[kind].others}
              items={others}
              all={{ href: index, label: kind === "specialty" ? ui(locale).allSpecialties : ui(locale).allServices }}
            />
          </aside>
        </Container>
      </Section>

      {focus ? (
        <Section tone="sand" aria-labelledby="odak" className="py-16 sm:py-20 lg:py-24">
          <Container className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="odak" className="text-headline font-bold">
                {focus.title}
              </h2>
              {focus.lead ? <p className="mt-4 text-lg leading-relaxed text-ink-soft">{focus.lead}</p> : null}
            </div>
            <div>
              <TermRows items={focus.points} />
              {focus.note ? (
                <p className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">{focus.note}</p>
              ) : null}
            </div>
          </Container>
        </Section>
      ) : null}

      {offering.faqs.length > 0 ? (
        <Faq locale={locale} items={offering.faqs} id="konu-sss" title={t[kind].faq} lead={t.faqLead} />
      ) : null}
    </>
  );
}

function Formats({ locale, contact }: { locale: Locale; contact: Awaited<ReturnType<typeof getContact>> }) {
  const t = COPY[locale];
  const formats = [
    {
      icon: MapPinIcon,
      title: t.inPerson,
      text: `${contact.address.venue}, ${contact.address.district} / ${contact.address.city}`,
    },
    { icon: VideoIcon, title: t.online, text: t.onlineText },
  ];
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {formats.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex gap-4 rounded-2xl border border-line p-5 sm:p-6">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h3 className="font-bold">{title}</h3>
            <p className="mt-1 text-[0.9375rem] text-ink-soft">{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** How many other pages the aside lists before it hands over to the index page. */
const OTHERS_SHOWN = 4;

function OtherOfferings({
  label,
  items,
  all,
}: {
  label: string;
  items: Offering[];
  all: { href: string; label: string };
}) {
  if (items.length === 0) return null;
  return (
    <nav aria-label={label} className="rounded-2xl border border-line p-5 sm:p-6">
      <h2 className="font-bold">{label}</h2>
      <ul className="mt-3 grid gap-1">
        {items.slice(0, OTHERS_SHOWN).map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              prefetch
              className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-brand-soft"
            >
              <Photo
                image={item.photo}
                fallback={item.thumb}
                aspect={1}
                alt=""
                sizes="7rem"
                className="size-14 shrink-0 rounded-lg"
              />
              <span className="flex-1 leading-snug font-semibold text-ink group-hover:text-brand">{item.title}</span>
              <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0 text-brand" />
            </Link>
          </li>
        ))}
      </ul>
      {items.length > OTHERS_SHOWN ? (
        <Button asChild variant="link" className="mt-2 min-h-11 px-2">
          <Link href={all.href}>
            {all.label} <ArrowRightIcon />
          </Link>
        </Button>
      ) : null}
    </nav>
  );
}
