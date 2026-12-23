import { InstagramIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { getContact } from "@/lib/contact";
import { instagramHandle } from "@/lib/site";
import { Container, Section, SectionHeader, type Tone } from "./section";

const COPY = {
  tr: {
    title: "Instagram'da takip edin",
    follow: "Takip edin",
  },
  en: {
    title: "Follow on Instagram",
    follow: "Follow",
  },
} as const;

/** A short invitation to her Instagram account: heading and handle, with the button on the right. */
export async function InstagramBand({ locale, tone = "ivory" }: { locale: Locale; tone?: Tone }) {
  const contact = await getContact();
  const handle = instagramHandle(contact.instagramUrl);
  const t = COPY[locale];
  return (
    <Section tone={tone} aria-labelledby="sosyal-medya" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          id="sosyal-medya"
          title={t.title}
          lead={<span className="text-xl font-semibold wrap-anywhere text-ink sm:text-2xl">{handle}</span>}
          className="mb-0 sm:items-center lg:mb-0"
          action={
            <Button asChild size="lg">
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> {t.follow}
              </a>
            </Button>
          }
        />
      </Container>
    </Section>
  );
}
