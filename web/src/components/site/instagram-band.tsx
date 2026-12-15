import Image from "next/image";
import { InstagramIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { getContact } from "@/lib/contact";
import { INSTAGRAM_TILES } from "@/lib/photos";
import { instagramHandle } from "@/lib/site";
import { coverSizes } from "./photo";
import { Container, Section, type Tone } from "./section";

const COPY = {
  tr: {
    title: "Instagram'da takip edin",
    lead: "Güncel paylaşımlar, duyurular ve danışmanlık günlerinden kareler",
    leadEnd: "hesabında.",
    follow: "Takip edin",
    open: "Instagram hesabını açın (yeni sekmede)",
  },
  en: {
    title: "Follow on Instagram",
    lead: "News, announcements and moments from consultation days on",
    leadEnd: "",
    follow: "Follow",
    open: "Open the Instagram account (new tab)",
  },
} as const;

/** Her own photographs as a tile wall that opens Instagram. */
export async function InstagramBand({ locale, tone = "ivory" }: { locale: Locale; tone?: Tone }) {
  const contact = await getContact();
  const handle = instagramHandle(contact.instagramUrl);
  const t = COPY[locale];
  return (
    <Section tone={tone} aria-labelledby="sosyal-medya" className="py-16 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="sosyal-medya" className="text-headline font-bold">
            {t.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            {t.lead} <span className="font-semibold wrap-anywhere text-ink">{handle}</span>
            {t.leadEnd ? ` ${t.leadEnd}` : "."}
          </p>
          <Button asChild size="lg" className="mt-8">
            <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> {t.follow}
            </a>
          </Button>
        </div>
        <a
          href={contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${handle}: ${t.open}`}
          className="group/wall grid grid-cols-3 gap-2 rounded-2xl sm:gap-3"
        >
          {INSTAGRAM_TILES.map((tile) => (
            <span key={tile.id} className="group relative block aspect-square overflow-hidden rounded-xl bg-brand-soft">
              <Image
                src={tile.src}
                alt=""
                sizes={coverSizes("(min-width: 1024px) 15rem, 31vw", tile.src, 1)}
                quality={90}
                className="size-full object-cover transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-105"
                style={{ objectPosition: tile.focus ?? "50% 30%" }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 grid place-items-center bg-brand/0 text-white opacity-0 transition-[background-color,opacity] duration-300 group-hover:bg-brand/55 group-hover:opacity-100"
              >
                <InstagramIcon className="size-8" />
              </span>
            </span>
          ))}
        </a>
      </Container>
    </Section>
  );
}
