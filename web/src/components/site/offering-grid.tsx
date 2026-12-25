import { ArrowRightIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { SanityImage } from "@/components/sanity-image";
import type { Offering } from "@/content/offerings";
import type { Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/utils";
import { coverSizes, Photo } from "./photo";

/** Spans on the 6-column desktop grid so a row never ends with a lone card. */
function spans(count: number) {
  const wide = count % 3 === 2 ? 2 : count % 3 === 1 ? (count === 1 ? 1 : 4) : 0;
  return (index: number) => (index < wide ? (count === 1 ? "lg:col-span-6" : "lg:col-span-3") : "lg:col-span-2");
}

function Arrow({ label }: { label: string }) {
  return (
    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-semibold text-brand">
      {label}
      <ArrowRightIcon
        aria-hidden="true"
        className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
      />
    </span>
  );
}

const cardClass =
  "group flex h-full overflow-hidden rounded-2xl bg-paper shadow-card transition-[translate,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-lift";

/** Full photo cards for the index pages. */
export function OfferingGrid({
  items,
  locale,
  headingLevel: Heading = "h2",
  eagerFirst = 0,
}: {
  items: Offering[];
  locale: Locale;
  headingLevel?: "h2" | "h3";
  /** How many leading photos load at once, for a grid that opens a page. */
  eagerFirst?: number;
}) {
  const span = spans(items.length);
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
      {items.map((item, i) => {
        const wide = span(i) === "lg:col-span-3";
        return (
          <li key={item.id} className={span(i)}>
            <Link href={item.href} prefetch className={cn(cardClass, "flex-col")}>
              <Photo
                image={item.photo}
                fallback={item.image}
                aspect={wide ? 16 / 9 : 4 / 3}
                sizes={
                  wide
                    ? "(min-width: 1024px) 38rem, (min-width: 768px) 46vw, 92vw"
                    : "(min-width: 1024px) 25rem, (min-width: 768px) 46vw, 92vw"
                }
                alt=""
                zoom
                eager={i < eagerFirst}
                className="rounded-none"
              />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <Heading className="text-xl leading-snug font-bold text-ink sm:text-[1.375rem]">{item.title}</Heading>
                {item.summary ? <p className="mt-2.5 line-clamp-3 text-ink-soft">{item.summary}</p> : null}
                <Arrow label={ui(locale).details} />
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Below md the compact card's photo is a w-28 / sm:w-36 column as tall as the card (up to about
 * 1.25 times its width), so a wide photo needs more width than the column to cover it.
 */
function thumbSizes(src: StaticImageData) {
  const ratio = src.width / src.height;
  const width = (rem: number, tall: number) => `${+(rem * Math.max(1, tall * ratio)).toFixed(2)}rem`;
  return `(min-width: 640px) ${width(9, 1)}, ${width(7, 1.25)}`;
}

const thumbImageClass =
  "object-cover transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.04]";

/**
 * The home page's short selection: three across on desktop (two rows of three), photo
 * on top; on phones a compact row with a square thumbnail, and only the first `mobileLimit`.
 */
export function OfferingCompactGrid({
  items,
  locale,
  mobileLimit = 3,
}: {
  items: Offering[];
  locale: Locale;
  mobileLimit?: number;
}) {
  return (
    <ul className="grid gap-3 sm:gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
      {items.map((item, i) => (
        <li key={item.id} className={cn(i >= mobileLimit && "max-md:hidden")}>
          <Link href={item.href} prefetch className={cn(cardClass, "md:flex-col")}>
            <span className="relative block w-28 shrink-0 overflow-hidden bg-brand-soft sm:w-36 md:aspect-16/10 md:w-full">
              {item.photo ? (
                // A photo uploaded in Studio for an added page, cropped round its hotspot.
                <SanityImage
                  image={item.photo}
                  aspect={16 / 10}
                  sizes="(min-width: 1024px) 25rem, (min-width: 768px) 46vw, 12rem"
                  alt=""
                  className={cn("absolute inset-0 size-full", thumbImageClass)}
                />
              ) : (
                <Image
                  src={item.image.src}
                  alt=""
                  fill
                  sizes={`${coverSizes("(min-width: 1024px) 25rem, (min-width: 768px) 46vw", item.image.src, 16 / 10)}, ${thumbSizes(item.image.src)}`}
                  quality={item.image.quality}
                  className={thumbImageClass}
                  style={{ objectPosition: item.image.focus }}
                />
              )}
            </span>
            <div className="flex min-h-28 flex-1 flex-col justify-center p-4 sm:p-5 md:justify-start md:p-6">
              <h3 className="text-lg leading-snug font-bold text-ink sm:text-xl">{item.title}</h3>
              {item.summary ? (
                <p className="mt-1.5 line-clamp-2 text-[0.9375rem] leading-relaxed text-ink-soft md:mt-2">
                  {item.summary}
                </p>
              ) : null}
              <div className="mt-auto max-md:hidden">
                <Arrow label={ui(locale).details} />
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
