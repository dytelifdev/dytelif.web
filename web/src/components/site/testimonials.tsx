import { QuoteIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getTestimonials } from "@/sanity/fetch";
import { Container, Section, SectionHeader, type Tone } from "./section";

type Item = {
  _id: string;
  name: string | null;
  context: string | null;
  quote: string | null;
  contextEn?: string | null;
  quoteEn?: string | null;
};

/**
 * Layout preview for the design review only. Shown when no real review is published and
 * SHOW_SAMPLE_TESTIMONIALS=true (set in .env.local), and never on the live Vercel site.
 * The first real review entered in Studio replaces all of them.
 */
const SAMPLES: Item[] = [
  {
    _id: "ornek-1",
    name: "Ayşe K.",
    context: "Yüz yüze danışan",
    quote:
      "Ölçümlerden sonra hazırlanan plan günlük düzenime kolayca oturdu. Her görüşmede neyi neden yaptığımızı açıkça anlattı.",
  },
  {
    _id: "ornek-2",
    name: "Merve T.",
    context: "Online danışan",
    quote:
      "Şehir dışında olmama rağmen online görüşmelerle düzenli takip edebiliyorum. Sorularıma her zaman anlaşılır cevaplar aldım.",
  },
  {
    _id: "ornek-3",
    name: "Selin A.",
    context: "Yüz yüze danışan",
    quote:
      "Yasak listesi yerine sevdiğim yemeklerle kurulan bir düzen oldu. İlk kez sürdürebileceğim bir plana sahibim.",
  },
];

// Samples can never reach the production deployment, whatever the flag says.
const showSamples = process.env.SHOW_SAMPLE_TESTIMONIALS === "true" && process.env.VERCEL_ENV !== "production";

async function items(): Promise<Item[]> {
  const real = await getTestimonials();
  return real.length > 0 ? real.slice(0, 6) : showSamples ? SAMPLES : [];
}

/** Whether the band has anything to show; pages use it to alternate their band colours. */
export async function hasTestimonials() {
  return (await items()).length > 0;
}

/**
 * Client feedback entered in Studio with the client's permission; omitted when there is none.
 * English pages use the English fields when filled, otherwise the review as written in Turkish.
 */
export async function Testimonials({ locale, tone = "sand" }: { locale: Locale; tone?: Tone }) {
  const list = await items();
  if (list.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby="yorumlar" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          id="yorumlar"
          title={locale === "tr" ? "Danışanlarım anlatıyor" : "What clients say"}
          align="center"
        />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {list.map((item) => {
            const english = locale === "en" && Boolean(item.quoteEn?.trim());
            const quote = english ? item.quoteEn : item.quote;
            const name = item.name?.trim() || (locale === "tr" ? "Danışan" : "Client");
            const context = (locale === "en" && item.contextEn?.trim()) || item.context;
            return (
              <li key={item._id}>
                <figure
                  className={`flex h-full flex-col rounded-2xl p-7 shadow-card sm:p-8 ${tone === "sand" ? "bg-paper" : "bg-sand"}`}
                >
                  <QuoteIcon aria-hidden="true" className="size-8 text-brass" />
                  <blockquote
                    lang={english ? "en" : "tr"}
                    className="mt-5 flex-1 text-[1.0625rem] leading-relaxed text-ink"
                  >
                    <p>{quote}</p>
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white"
                    >
                      {name.charAt(0).toLocaleUpperCase("tr")}
                    </span>
                    <span>
                      <span className="block font-bold">{name}</span>
                      {context ? <span className="text-sm text-ink-soft">{context}</span> : null}
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
