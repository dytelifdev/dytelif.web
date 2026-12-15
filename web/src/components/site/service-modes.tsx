import { ArrowRightIcon, CheckIcon, MapPinIcon, RulerIcon, VideoIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { Button } from "@/components/ui/button";
import { loadOfferings } from "@/lib/offerings";
import type { Locale } from "@/i18n/config";
import { pagePath, type OfferingId } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import { Photo } from "./photo";
import { Container, Section, SectionHeader, type Tone } from "./section";

const COPY = {
  tr: {
    title: "Hizmetler",
    lead: "Yüz yüze ya da online; ölçümden takibe kadar aynı özen, aynı süreç.",
    all: "Tüm hizmetler",
  },
  en: {
    title: "Services",
    lead: "In person or online: the same care and the same process, from measurement to follow-up.",
    all: "All services",
  },
} as const;

const MODES: {
  id: OfferingId;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  points: Record<Locale, string[]>;
}[] = [
  {
    id: "yuz-yuze-danismanlik",
    icon: MapPinIcon,
    points: {
      tr: [
        "Boy, kilo ve çevre ölçümleri görüşmede alınır",
        "Tahlil ve vücut analizi sonuçlarınızı birlikte yorumlarız",
        "Takip görüşmeleri aynı adreste devam eder",
      ],
      en: [
        "Height, weight and circumferences are measured in the session",
        "We interpret your blood tests and body composition together",
        "Follow-up sessions continue at the same address",
      ],
    },
  },
  {
    id: "online-beslenme-danismanligi",
    icon: VideoIcon,
    points: {
      tr: [
        "Bilgisayarınız ya da telefonunuz yeterli",
        "Yüz yüze görüşmelerle aynı değerlendirme ve takip",
        "Görüşme gününü ve saatini birlikte belirleriz",
      ],
      en: [
        "Your computer or phone is all you need",
        "The same assessment and follow-up as in person",
        "We choose the day and time of each session together",
      ],
    },
  },
  {
    id: "vucut-analizi-ve-olcum",
    icon: RulerIcon,
    points: {
      tr: [
        "Yağ, kas, vücut suyu ve bölgesel dağılım ölçülür",
        "BMI, bazal metabolizma, metabolik yaş ve iç yağlanma raporlanır",
        "Diyet listesi hazırlanmaz; ayrıntılı ölçüm raporu açıklanır",
      ],
      en: [
        "Fat, muscle, body water and segmental distribution are measured",
        "BMI, basal metabolism, metabolic age and visceral fat are reported",
        "No diet plan is prepared; the detailed measurement report is explained",
      ],
    },
  },
];

/** The three ways to work together, side by side on the home page. */
export async function ServiceModes({ locale, tone = "ivory" }: { locale: Locale; tone?: Tone }) {
  const services = await loadOfferings(locale, "service");
  const t = COPY[locale];
  return (
    <Section tone={tone} aria-labelledby="hizmet-turleri" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          id="hizmet-turleri"
          title={t.title}
          lead={t.lead}
          actionClassName="max-md:hidden"
          action={
            <Button asChild variant="outline">
              <Link href={pagePath("services", locale)}>
                {t.all} <ArrowRightIcon />
              </Link>
            </Button>
          }
        />
        {/* Tablets: one card per row with the photo beside the text; desktop: three across. */}
        <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MODES.map(({ id, icon: Icon, points }) => {
            const offering = services.find((o) => o.id === id);
            if (!offering) return null;
            return (
              <li key={id}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-card md:flex-row lg:flex-col">
                  <Photo
                    fallback={offering.image}
                    aspect={16 / 10}
                    sizes="(min-width: 1024px) 25rem, (min-width: 768px) 40vw, 92vw"
                    className="rounded-none md:w-2/5 md:shrink-0 lg:w-full"
                  />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <h3 className="text-xl leading-snug font-bold sm:text-2xl">{offering.title}</h3>
                    </div>
                    <p className="mt-4 leading-relaxed text-ink-soft">{offering.summary}</p>
                    <ul className="mt-5 grid gap-2.5">
                      {points[locale].map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                            <CheckIcon aria-hidden="true" className="size-3.5" strokeWidth={3} />
                          </span>
                          <span className="text-[0.9375rem]">{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-7">
                      <Button asChild variant="outline" className="w-full sm:w-auto">
                        <Link href={offering.href} prefetch>
                          {ui(locale).details}
                          <span className="sr-only">: {offering.title}</span> <ArrowRightIcon />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <Button asChild size="lg" variant="outline" className="mt-8 w-full md:hidden">
          <Link href={pagePath("services", locale)}>
            {t.all} <ArrowRightIcon />
          </Link>
        </Button>
      </Container>
    </Section>
  );
}
