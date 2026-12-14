import type { StaticImageData } from "next/image";
import elif10 from "../../public/photo/elif10.webp";
import portrait from "../../public/photo/eif11.webp";
import elif1 from "../../public/photo/elif1.webp";
import elif2 from "../../public/photo/elif2.webp";
import elif3 from "../../public/photo/elif3.webp";
import elif5 from "../../public/photo/elif5.webp";
import elif6 from "../../public/photo/elif6.webp";
import elif7 from "../../public/photo/elif7.webp";
import elif8 from "../../public/photo/elif8.webp";
import elif9 from "../../public/photo/elif9.webp";
import type { Locale, Localized } from "@/i18n/config";

/**
 * The client's own photographs (web/public/photo). Static imports give Next.js
 * the dimensions and blur placeholder at build time. A photo uploaded to the
 * matching Sanity field always takes priority over these.
 */
export type LocalPhoto = {
  src: StaticImageData;
  alt: string;
  /** CSS object-position used when the frame crops the photo */
  focus?: string;
};

type PhotoSource = { src: StaticImageData; alt: Localized<string>; focus?: string };

const SOURCES = {
  heroPortrait: {
    src: portrait,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan, beyaz önlüğüyle stüdyo portresi",
      en: "Dietitian Elif Sude Özkan in her white coat, studio portrait",
    },
    focus: "50% 22%",
  },
  aboutPortrait: {
    src: elif10,
    alt: {
      tr: "Elif Sude Özkan, beyaz önlüğüyle aydınlık bir çalışma ortamında",
      en: "Elif Sude Özkan in her white coat in a bright workspace",
    },
    focus: "50% 30%",
  },
  measurement: {
    src: elif7,
    alt: {
      tr: "Elif Sude Özkan, vücut analiz cihazının yanında",
      en: "Elif Sude Özkan next to the body composition analyser",
    },
    focus: "50% 40%",
  },
  consult: {
    src: elif5,
    alt: {
      tr: "Elif Sude Özkan, beyaz önlüğüyle aydınlık bir danışmanlık ortamında",
      en: "Elif Sude Özkan in her white coat in a bright consulting room",
    },
    focus: "50% 30%",
  },
  event: {
    src: elif6,
    alt: {
      tr: "Elif Sude Özkan, bir beslenme etkinliğinde",
      en: "Elif Sude Özkan at a nutrition event",
    },
    focus: "50% 30%",
  },
} satisfies Record<string, PhotoSource>;

export type PhotoKey = keyof typeof SOURCES;

/** A photo with its alt text in the page's language. */
export function photo(key: PhotoKey, locale: Locale): LocalPhoto {
  const source: PhotoSource = SOURCES[key];
  return { src: source.src, alt: source.alt[locale], focus: source.focus };
}

/** Turkish versions, for code that only needs the file and its crop. */
export const PHOTOS = Object.fromEntries(
  (Object.keys(SOURCES) as PhotoKey[]).map((key) => [key, photo(key, "tr")]),
) as Record<PhotoKey, LocalPhoto>;

/** The Instagram band's tile wall: moments that do not repeat photos used elsewhere on the home page. */
export const INSTAGRAM_TILES: { id: string; src: StaticImageData; focus?: string }[] = [
  { id: "elif2", src: elif2, focus: "50% 25%" },
  { id: "elif6", src: elif6, focus: "50% 30%" },
  { id: "elif1", src: elif1 },
  { id: "elif8", src: elif8 },
  { id: "elif9", src: elif9 },
  { id: "elif3", src: elif3, focus: "50% 45%" },
];
