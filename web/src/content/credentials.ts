import type { StaticImageData } from "next/image";
import diploma from "../../public/certificates/diploma-acibadem.webp";
import iuc from "../../public/certificates/sertifika-iuc-butuncul-fonksiyonel.webp";
import kanTahlili from "../../public/certificates/sertifika-nutrihome-kan-tahlili.webp";
import kariyerKampi from "../../public/certificates/sertifika-nutrihome-kariyer-kampi.webp";
import treps from "../../public/certificates/sertifika-treps-ifn.webp";
import type { Locale, Localized } from "@/i18n/config";

/**
 * Her diploma and certificates, as she supplied them (public/certificates, provenance beside
 * each file). Personal identifiers are removed from the images and the diploma number is
 * blurred; never add them back.
 */
export type Credential = {
  id: string;
  image: StaticImageData;
  title: string;
  issuer: string;
  detail: string;
  alt: string;
};

type Source = { id: string; image: StaticImageData; text: Localized<Omit<Credential, "id" | "image">> };

const DIPLOMA: Source = {
  id: "diploma",
  image: diploma,
  text: {
    tr: {
      title: "Beslenme ve Diyetetik Lisans Diploması",
      issuer: "Acıbadem Mehmet Ali Aydınlar Üniversitesi, Sağlık Bilimleri Fakültesi",
      detail: "Mezuniyet: Temmuz 2025",
      alt: "Elif Sude Özkan'ın Acıbadem Üniversitesi Beslenme ve Diyetetik lisans diploması",
    },
    en: {
      title: "Bachelor of Science in Nutrition and Dietetics",
      issuer: "Acıbadem Mehmet Ali Aydınlar University, Faculty of Health Sciences",
      detail: "Graduated July 2025",
      alt: "Elif Sude Özkan's Bachelor of Science diploma in Nutrition and Dietetics from Acıbadem University",
    },
  },
};

/** The diploma first, then the certificates newest first. */
const CREDENTIALS: Source[] = [
  DIPLOMA,
  {
    id: "iuc-butuncul-fonksiyonel",
    image: iuc,
    text: {
      tr: {
        title: "Bütüncül ve Fonksiyonel Beslenme Uzmanlığı Sertifika Programı",
        issuer: "İstanbul Üniversitesi-Cerrahpaşa Sürekli Eğitim Merkezi",
        detail: "40 saat · Haziran 2026",
        alt: "İstanbul Üniversitesi-Cerrahpaşa Bütüncül ve Fonksiyonel Beslenme Uzmanlığı sertifikası",
      },
      en: {
        title: "Holistic and Functional Nutrition Specialisation Certificate",
        issuer: "Istanbul University-Cerrahpaşa Continuing Education Centre",
        detail: "40 hours · June 2026",
        alt: "Istanbul University-Cerrahpaşa certificate in holistic and functional nutrition",
      },
    },
  },
  {
    id: "treps-ifn",
    image: treps,
    text: {
      tr: {
        title: "Integrative & Functional Nutrition Specialist",
        issuer: "TREPS · Commission on Dietetic Registration (CDR) onaylı eğitim",
        detail: "24,75 saat sürekli mesleki eğitim",
        alt: "TREPS ve CDR onaylı Integrative & Functional Nutrition Specialist sertifikası",
      },
      en: {
        title: "Integrative & Functional Nutrition Specialist",
        issuer: "TREPS · course approved by the Commission on Dietetic Registration (CDR)",
        detail: "24.75 hours of continuing professional education",
        alt: "Integrative & Functional Nutrition Specialist certificate from TREPS, approved by the CDR",
      },
    },
  },
  {
    id: "nutrihome-kan-tahlili",
    image: kanTahlili,
    text: {
      tr: {
        title: "Kan Tahlili Okuma",
        issuer: "Nutrihome Akademi",
        detail: "Ekim 2025",
        alt: "Nutrihome Akademi Kan Tahlili Okuma eğitimi katılım belgesi",
      },
      en: {
        title: "Reading Blood Test Results",
        issuer: "Nutrihome Akademi",
        detail: "October 2025",
        alt: "Nutrihome Akademi certificate of attendance for reading blood test results",
      },
    },
  },
  {
    id: "nutrihome-kariyer-kampi",
    image: kariyerKampi,
    text: {
      tr: {
        title: "Diyetisyenlikte Kariyer Kampı",
        issuer: "Nutrihome Akademi",
        detail: "30 saati aşkın eğitim · Ağustos–Eylül 2025",
        alt: "Nutrihome Akademi Diyetisyenlikte Kariyer Kampı katılım belgesi",
      },
      en: {
        title: "Career Camp in Dietetics",
        issuer: "Nutrihome Akademi",
        detail: "Over 30 hours of training · August–September 2025",
        alt: "Nutrihome Akademi Career Camp in Dietetics certificate of attendance",
      },
    },
  },
];

const localize = (source: Source, locale: Locale): Credential => ({
  id: source.id,
  image: source.image,
  ...source.text[locale],
});

export function getCredentials(locale: Locale) {
  return CREDENTIALS.map((source) => localize(source, locale));
}
