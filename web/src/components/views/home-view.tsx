import { ArrowRightIcon, CalendarCheckIcon, CheckIcon, MapPinIcon, VideoIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { JsonLd } from "@/components/json-ld";
import { Faq } from "@/components/site/faq";
import { InstagramBand } from "@/components/site/instagram-band";
import { OfferingCompactGrid } from "@/components/site/offering-grid";
import { hasPartners, Partners } from "@/components/site/partners";
import { Photo } from "@/components/site/photo";
import { PostCard } from "@/components/site/post-card";
import { Process } from "@/components/site/process";
import { Container, Section, SectionHeader, tonesFromEnd, type Tone } from "@/components/site/section";
import { ServiceModes } from "@/components/site/service-modes";
import { hasTestimonials, Testimonials } from "@/components/site/testimonials";
import { Button } from "@/components/ui/button";
import { FACTS, SITE_COPY } from "@/content/general";
import { loadOfferings } from "@/lib/offerings";
import { type Locale, pickLocale } from "@/i18n/config";
import { offeringPath, pagePath } from "@/i18n/routes";
import { ui, WHATSAPP_GREETING } from "@/i18n/ui";
import { getContact } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { photo } from "@/lib/photos";
import { JOB_TITLE, PROFILE } from "@/lib/profile";
import { SITE, whatsappHref } from "@/lib/site";
import { getPosts, getSettings } from "@/sanity/fetch";
import { postItems, TURKISH_NOTE } from "./blog-view";

const COPY = {
  tr: {
    description: SITE_COPY.tr.description,
    book: "Randevu talebi gönderin",
    card: "Diyetisyen · Kişiye özel beslenme danışmanlığı",
    inPerson: "Yüz yüze görüşme",
    online: "Online görüşme",
    onlineText: "Türkiye'nin her yerinden görüntülü",
    request: "Randevu talebi",
    requestText: "Formu doldurun, size dönüş yapayım",
    hello: "Merhaba, ben",
    aboutText:
      "Her danışanımın hayatı, alışkanlıkları ve hedefi farklı. Bu yüzden hazır listelerle değil; sizi dinleyerek, ölçerek ve sizinle birlikte kurduğumuz bir düzenle çalışıyorum.",
    about: "Hakkımda",
    specialties: "Uzmanlık alanlarım",
    specialtiesLead: "Her dönemin ve her ihtiyacın kendine özgü bir beslenme yaklaşımı var.",
    blog: "Blog",
    allPosts: "Tümünü görün",
  },
  en: {
    description: SITE_COPY.en.description,
    book: "Send an appointment request",
    card: "Dietitian · Personal nutrition counselling",
    inPerson: "In-person sessions",
    online: "Online sessions",
    onlineText: "Video sessions from anywhere in Türkiye",
    request: "Appointment request",
    requestText: "Fill in the form and I'll get back to you",
    hello: "Hello, I'm",
    aboutText:
      "Every client's life, habits and goals are different. That's why I don't work with ready-made diet sheets: I listen, measure and build a routine together with you.",
    about: "About me",
    specialties: "My specialties",
    specialtiesLead: "Every stage of life and every need calls for its own approach to nutrition.",
    blog: "Blog",
    allPosts: "See all",
  },
} as const;

export function homeMetadata(locale: Locale) {
  return pageMetadata("home", locale, { description: COPY[locale].description });
}

export async function HomeView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [settings, contact, posts, partners, testimonials] = await Promise.all([
    getSettings(),
    getContact(),
    getPosts(),
    hasPartners(),
    hasTestimonials(),
  ]);

  // Headline and intro entered in Studio are Turkish; English keeps its own.
  const headline = pickLocale(settings?.homeHeadline, locale) ?? SITE_COPY[locale].headline;
  const intro = pickLocale(settings?.homeIntro, locale) ?? SITE_COPY[locale].intro;
  const wa = whatsappHref(contact.whatsapp, WHATSAPP_GREETING[locale]);
  const featured = (await loadOfferings(locale, "specialty")).filter((o) => o.featured);
  const journal = postItems(posts.slice(0, 3));

  const quick = [
    {
      icon: MapPinIcon,
      title: t.inPerson,
      text: `${contact.address.venue}, ${contact.address.district}`,
      href: offeringPath("yuz-yuze-danismanlik", locale),
    },
    {
      icon: VideoIcon,
      title: t.online,
      text: t.onlineText,
      href: offeringPath("online-beslenme-danismanligi", locale),
    },
    { icon: CalendarCheckIcon, title: t.request, text: t.requestText, href: pagePath("appointment", locale) },
  ];

  // Light bands after the green process band, toned from the end so the last one is ivory.
  const tail: ((tone: Tone) => ReactNode)[] = [
    ...(partners ? [(tone: Tone) => <Partners key="partners" locale={locale} tone={tone} />] : []),
    ...(testimonials ? [(tone: Tone) => <Testimonials key="testimonials" locale={locale} tone={tone} />] : []),
    (tone: Tone) => <InstagramBand key="instagram" locale={locale} tone={tone} />,
    ...(journal.length > 0
      ? [
          (tone: Tone) => (
            <Section key="blog" tone={tone} aria-labelledby="yazilar" className="py-16 sm:py-20 lg:py-24">
              <Container>
                <SectionHeader
                  id="yazilar"
                  title={t.blog}
                  action={
                    <Button asChild variant="outline">
                      <Link href={pagePath("blog", locale)}>
                        {t.allPosts} <ArrowRightIcon />
                      </Link>
                    </Button>
                  }
                />
                <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                  {journal.map((item) => (
                    <li key={item._id}>
                      <PostCard item={item} locale={locale} note={locale === "en" ? TURKISH_NOTE : undefined} />
                    </li>
                  ))}
                </ul>
              </Container>
            </Section>
          ),
        ]
      : []),
    (tone: Tone) => <Faq key="faq" locale={locale} tone={tone} limit={3} moreHref={pagePath("faq", locale)} />,
  ];
  const tones = tonesFromEnd(tail.length);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: PROFILE.name,
          jobTitle: JOB_TITLE[locale],
          url: SITE.url,
          email: `mailto:${contact.email}`,
          telephone: contact.phoneDisplay.replace(/\s/g, ""),
          alumniOf: { "@type": "CollegeOrUniversity", name: PROFILE.school },
          workLocation: {
            "@type": "Place",
            name: contact.address.venue,
            address: {
              "@type": "PostalAddress",
              streetAddress: contact.address.street,
              postalCode: contact.address.postalCode,
              addressLocality: contact.address.district,
              addressRegion: contact.address.city,
              addressCountry: "TR",
            },
            hasMap: contact.mapsUrl,
          },
          knowsLanguage: ["tr", "en"],
          sameAs: contact.socials.map((s) => s.url),
        }}
      />

      {/* Hero: who she is and the two ways to reach her, beside her portrait. */}
      <section className="bg-sand">
        <Container className="grid items-center gap-10 pt-10 pb-24 sm:pt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pt-16 lg:pb-32">
          <div>
            <h1 className="text-display font-extrabold text-ink">{headline}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{intro}</p>
            <div data-wa-cta className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={wa} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> {ui(locale).whatsappCta}
                </a>
              </Button>
              <Button asChild size="lg" variant="white">
                <Link href={pagePath("appointment", locale)}>{t.book}</Link>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Photo
              image={settings?.heroImage}
              fallback={photo("heroPortrait", locale)}
              aspect={4 / 5}
              eager
              sizes="(min-width: 1024px) 30rem, (min-width: 640px) 28rem, 92vw"
              className="rounded-[1.75rem]"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-paper p-4 shadow-float sm:inset-x-auto sm:left-5 sm:max-w-76 sm:p-5">
              <p className="font-bold text-ink">{SITE.name}</p>
              <p className="mt-1 text-sm leading-snug text-ink-soft">{t.card}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Three ways in, overlapping the hero's lower edge. */}
      <Section tone="ivory" className="pb-16 sm:pb-20 lg:pb-28">
        <Container className="relative -mt-14 lg:-mt-16">
          <ul className="grid gap-2 rounded-2xl bg-paper p-2 shadow-card sm:grid-cols-3">
            {quick.map(({ icon: Icon, title, text, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full items-center gap-4 rounded-xl p-4 transition-colors hover:bg-sand sm:p-5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-ink">{title}</span>
                    <span className="block text-sm text-ink-soft">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* About */}
          <div className="mt-16 grid items-center gap-10 sm:mt-20 lg:mt-28 lg:grid-cols-2 lg:gap-16">
            <Photo
              image={settings?.aboutImage}
              fallback={photo("aboutPortrait", locale)}
              aspect={4 / 5}
              sizes="(min-width: 1024px) 36rem, 92vw"
              className="mx-auto w-full max-w-md lg:max-w-none"
            />
            <div>
              <h2 className="text-headline font-bold">
                {t.hello} {PROFILE.name}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">{t.aboutText}</p>
              <ul className="mt-8 grid gap-3.5">
                {FACTS[locale].map((fact) => (
                  <li key={fact} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <CheckIcon aria-hidden="true" className="size-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-ink">{fact}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" variant="outline" className="mt-10">
                <Link href={pagePath("about", locale)}>
                  {t.about} <ArrowRightIcon />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Six specialties: two rows of three on desktop, the first three on phones. */}
      <Section tone="sand" aria-labelledby="uzmanlik-alanlari" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeader
            id="uzmanlik-alanlari"
            title={t.specialties}
            lead={t.specialtiesLead}
            actionClassName="max-md:hidden"
            action={
              <Button asChild variant="outline">
                <Link href={pagePath("specialties", locale)}>
                  {ui(locale).allSpecialties} <ArrowRightIcon />
                </Link>
              </Button>
            }
          />
          <OfferingCompactGrid items={featured} locale={locale} mobileLimit={3} />
          <Button asChild size="lg" variant="outline" className="mt-8 w-full md:hidden">
            <Link href={pagePath("specialties", locale)}>
              {ui(locale).allSpecialties} <ArrowRightIcon />
            </Link>
          </Button>
        </Container>
      </Section>

      <ServiceModes locale={locale} tone="ivory" />
      <Process locale={locale} secondary={{ href: pagePath("specialties", locale), label: t.specialties }} />
      {tail.map((render, i) => render(tones[i]))}
    </>
  );
}
