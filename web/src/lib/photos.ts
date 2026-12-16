import type { StaticImageData } from "next/image";
import consultation from "../../public/photo/danisan-gorusmesi.webp";
import consultationNotes from "../../public/photo/danisan-notlari.webp";
import aboutHero from "../../public/photo/elif-hakkimda.webp";
import heroPortrait from "../../public/photo/elif-hero.webp";
import profilePortrait from "../../public/photo/elif-profile.webp";
import clinicPortraitWide from "../../public/photo/klinik-portre-yatay.webp";
import clinicPortrait from "../../public/photo/klinik-portre.webp";
import clinicBlackWorking from "../../public/photo/klinik-siyah-calisma.webp";
import clinicBlackDesk from "../../public/photo/klinik-siyah-masa.webp";
import onlineConsultation from "../../public/photo/online-danismanlik.webp";
import planPreparation from "../../public/photo/plan-hazirlama.webp";
import processConsultation from "../../public/photo/surec-gorusmesi.webp";
import bodyAnalysisService from "../../public/photo/vucut-analizi-hizmet.webp";
import bodyAnalysisDevice from "../../public/photo/vucut-analizi.webp";
import type { Locale, Localized } from "@/i18n/config";

/** Client-supplied photographs, converted to WebP for responsive Next.js images. */
export type LocalPhoto = {
  src: StaticImageData;
  alt: string;
  /** CSS object-position used when the frame crops the photo. */
  focus?: string;
  /** Client photographs retain fine facial and document detail after optimization. */
  quality?: number;
};

type PhotoSource = { src: StaticImageData; alt: Localized<string>; focus?: string };

const SOURCES = {
  heroPortrait: {
    src: heroPortrait,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan, Bursa'daki danışmanlık alanında",
      en: "Dietitian Elif Sude Özkan in her consultation space in Bursa",
    },
    focus: "50% 50%",
  },
  aboutHero: {
    src: aboutHero,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan gülümseyerek kameraya bakarken",
      en: "Dietitian Elif Sude Özkan smiling at the camera",
    },
    focus: "50% 30%",
  },
  aboutPortrait: {
    src: profilePortrait,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan çalışma masasındaki portresinde",
      en: "Dietitian Elif Sude Özkan at her consultation desk",
    },
    focus: "50% 50%",
  },
  clinicDesk: {
    src: clinicBlackDesk,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan siyah elbisesiyle masasında kameraya bakarken",
      en: "Dietitian Elif Sude Özkan in a black dress at her desk, looking at the camera",
    },
    focus: "70% 50%",
  },
  measurement: {
    src: bodyAnalysisDevice,
    alt: {
      tr: "Vücut analizi ve ölçüm hizmetinde kullanılan Tanita Perfecto cihazı",
      en: "Tanita Perfecto device used for body composition analysis and measurement",
    },
    focus: "50% 50%",
  },
  measurementService: {
    src: bodyAnalysisService,
    alt: {
      tr: "Vücut analizi ve ölçüm hizmetinde kullanılan Tanita Perfecto cihazı",
      en: "Tanita Perfecto device used for body composition analysis and measurement",
    },
    focus: "50% 50%",
  },
  consultation: {
    src: consultation,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan danışanıyla yüz yüze görüşürken",
      en: "Dietitian Elif Sude Özkan during an in-person consultation",
    },
    // Keeps both people in the frame when the sides are cropped.
    focus: "90% 50%",
  },
  process: {
    src: processConsultation,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan masasında danışanını dinlerken",
      en: "Dietitian Elif Sude Özkan listening to a client at her desk",
    },
    focus: "50% 50%",
  },
  consultationNotes: {
    src: consultationNotes,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan danışan görüşmesinde not alırken",
      en: "Dietitian Elif Sude Özkan taking notes during a consultation",
    },
    focus: "50% 50%",
  },
  onlineConsultation: {
    src: onlineConsultation,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan açık dizüstü bilgisayarının başında görüşme yaparken",
      en: "Dietitian Elif Sude Özkan in a session at her open laptop",
    },
    focus: "50% 50%",
  },
  planPreparation: {
    src: planPreparation,
    alt: {
      tr: "Diyetisyen Elif Sude Özkan kişiye özel plan üzerinde çalışırken",
      en: "Dietitian Elif Sude Özkan working on a personal nutrition plan",
    },
    focus: "50% 50%",
  },
} satisfies Record<string, PhotoSource>;

export type PhotoKey = keyof typeof SOURCES;

/** A photo with its alt text in the page's language. */
export function photo(key: PhotoKey, locale: Locale): LocalPhoto {
  const source: PhotoSource = SOURCES[key];
  return { src: source.src, alt: source.alt[locale], focus: source.focus, quality: 90 };
}

/** Turkish versions, for code that only needs the file and its crop. */
export const PHOTOS = Object.fromEntries(
  (Object.keys(SOURCES) as PhotoKey[]).map((key) => [key, photo(key, "tr")]),
) as Record<PhotoKey, LocalPhoto>;

/** The Instagram band's tile wall, using only the latest client-supplied photographs. */
export const INSTAGRAM_TILES: { id: string; src: StaticImageData; focus?: string }[] = [
  { id: "clinic-black-working", src: clinicBlackWorking, focus: "50% 50%" },
  { id: "clinic-white", src: aboutHero, focus: "50% 30%" },
  { id: "clinic-black-desk", src: clinicBlackDesk, focus: "50% 50%" },
  { id: "clinic-portrait", src: clinicPortrait, focus: "50% 50%" },
  { id: "plan", src: planPreparation, focus: "50% 45%" },
  { id: "clinic-portrait-wide", src: clinicPortraitWide, focus: "50% 50%" },
];
