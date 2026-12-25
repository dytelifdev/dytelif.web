import { SanityImage } from "@/components/sanity-image";
import type { Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { cleanHandle } from "@/lib/clean-contact";
import { instagramHref } from "@/lib/site";
import { getPartners } from "@/sanity/fetch";
import { hasImage } from "@/sanity/image";
import type { PARTNERS_QUERY_RESULT } from "@/sanity/types";
import { AutoScrollStrip } from "./auto-scroll-strip";
import { Container, Section, SectionHeader, type Tone } from "./section";

type Partner = PARTNERS_QUERY_RESULT[number];

const COPY = {
  tr: {
    title: "İş birliklerim",
    strip: "İş birlikleri",
    instagram: "Instagram hesabı, yeni sekmede açılır",
  },
  en: {
    title: "Collaborations",
    strip: "Collaborations",
    instagram: "Instagram account, opens in a new tab",
  },
} as const;

/** Whether the band has anything to show; pages use it to alternate their band colours. */
export async function hasPartners() {
  return (await getPartners()).length > 0;
}

const initials = (name: string) =>
  name
    .replace(/^(Dr|Dyt|Uzm)\.\s*/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toLocaleUpperCase("tr");

/**
 * Studios, specialists and brands she works with, on a strip that scrolls on
 * its own. The whole card opens the partner's Instagram; the handle itself is not
 * printed. Renders nothing until at least one partner is published in Sanity.
 */
export async function Partners({ locale, tone = "ivory" }: { locale: Locale; tone?: Tone }) {
  // English pages show the English field when Studio has one.
  const partners = (await getPartners()).map((partner) => ({
    ...partner,
    category: (locale === "en" && partner.categoryEn?.trim()) || partner.category,
  }));
  const t = COPY[locale];
  if (partners.length === 0) return null;
  // Short lists are repeated so the loop always has enough cards to fill wide screens.
  const slides = partners.length < 6 ? [...partners, ...partners] : partners;
  return (
    <Section tone={tone} aria-labelledby="is-birlikleri" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader id="is-birlikleri" title={t.title} className="mb-0 lg:mb-0" />
      </Container>
      <div className="mx-auto max-w-384">
        <AutoScrollStrip label={t.strip} roleDescription={ui(locale).scrollingStrip}>
          {slides.map((partner, i) => (
            <PartnerSlide
              key={`${partner._id}-${i}`}
              partner={partner}
              duplicate={i >= partners.length}
              instagramLabel={t.instagram}
            />
          ))}
        </AutoScrollStrip>
      </div>
    </Section>
  );
}

function PartnerSlide({
  partner,
  duplicate,
  instagramLabel,
}: {
  partner: Partner;
  duplicate: boolean;
  instagramLabel: string;
}) {
  const name = partner.name ?? "";
  const handle = cleanHandle(partner.instagram);
  const body = (
    <>
      <span className="block size-16 shrink-0 overflow-hidden rounded-full bg-sand ring-1 ring-line">
        {hasImage(partner.logo) ? (
          <SanityImage image={partner.logo} aspect={1} alt="" sizes="4rem" className="size-full object-cover" />
        ) : (
          <span aria-hidden="true" className="grid size-full place-items-center text-lg font-bold text-brand">
            {initials(name)}
          </span>
        )}
      </span>
      <span className="min-w-0">
        <span className="block leading-snug font-bold text-ink transition-colors group-hover:text-brand">{name}</span>
        {partner.category ? <span className="mt-0.5 block text-sm text-ink-soft">{partner.category}</span> : null}
        {/* Where it is, as Semt/İl (e.g. Balat/Bursa), on its own line under every partner. */}
        {partner.area ? <span className="mt-0.5 block text-sm text-ink-soft">{partner.area}</span> : null}
      </span>
    </>
  );
  const card =
    "group flex h-full items-center gap-4 rounded-2xl border border-line bg-paper p-5 transition-colors duration-300";
  return (
    // Repeated cards exist only to fill the loop; assistive tech reads each partner once.
    <li className="w-76 min-w-0 flex-none pl-5" aria-hidden={duplicate || undefined}>
      {handle ? (
        <a
          href={instagramHref(handle)}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={duplicate ? -1 : undefined}
          className={`${card} hover:border-brand/40`}
        >
          {body}
          <span className="sr-only">, {instagramLabel}</span>
        </a>
      ) : (
        <div className={card}>{body}</div>
      )}
    </li>
  );
}
