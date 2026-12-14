import type { Locale } from "./config";

/**
 * Words of the shared interface (header, footer, menus, forms, notices) in both languages.
 * Page copy lives with each page; this module is small enough to ship to the browser.
 */
export const UI = {
  tr: {
    skipToContent: "İçeriğe geç",
    home: "Ana sayfa",
    homeAria: "Dyt. Elif Sude Özkan, ana sayfa",
    book: "Randevu al",
    mainMenu: "Ana menü",
    submenu: "alt menüsü",
    openMenu: "Menüyü aç",
    menu: "Menü",
    menuDescription: "Site sayfaları ve iletişim",
    mobileMenu: "Mobil menü",
    allSpecialties: "Tüm uzmanlık alanları",
    allServices: "Tüm hizmetler",
    whatsappCta: "WhatsApp'tan yazın",
    callAria: "Ara",
    emailAria: "E-posta",
    newTab: "yeni sekmede açılır",
    breadcrumb: "Konumunuz",
    loading: "Yükleniyor",
    language: "Dil",
    socialFollow: "Beni sosyal medyada takip edin",
    readMore: "Devamını okuyun",
    details: "Ayrıntılar",
    cookieText: "Bu site yalnızca gerekli teknolojileri kullanır; reklam veya takip çerezi yoktur.",
    cookieLink: "Çerez Politikası",
    cookieOk: "Tamam",
    cookieRegion: "Çerez bildirimi",
    scrollingStrip: "kayan şerit",
  },
  en: {
    skipToContent: "Skip to content",
    home: "Home",
    homeAria: "Dyt. Elif Sude Özkan, home",
    book: "Book a session",
    mainMenu: "Main menu",
    submenu: "submenu",
    openMenu: "Open menu",
    menu: "Menu",
    menuDescription: "Site pages and contact",
    mobileMenu: "Mobile menu",
    allSpecialties: "All specialties",
    allServices: "All services",
    whatsappCta: "Message on WhatsApp",
    callAria: "Call",
    emailAria: "Email",
    newTab: "opens in a new tab",
    breadcrumb: "You are here",
    loading: "Loading",
    language: "Language",
    socialFollow: "Follow me on social media",
    readMore: "Read more",
    details: "Details",
    cookieText: "This site uses only essential technology; there are no advertising or tracking cookies.",
    cookieLink: "Cookie Policy",
    cookieOk: "OK",
    cookieRegion: "Cookie notice",
    scrollingStrip: "scrolling strip",
  },
} as const satisfies Record<Locale, Record<string, unknown>>;

export function ui(locale: Locale) {
  return UI[locale];
}

/** First WhatsApp message, in the visitor's language. */
export const WHATSAPP_GREETING: Record<Locale, string> = {
  tr: "Merhaba, web sitenizden ulaşıyorum. Beslenme danışmanlığı hakkında bilgi almak istiyorum.",
  en: "Hello, I'm writing from your website. I'd like some information about nutrition counselling.",
};

export function whatsappAbout(locale: Locale, title: string) {
  return locale === "tr"
    ? `Merhaba, web sitenizden ulaşıyorum. "${title}" hakkında bilgi almak istiyorum.`
    : `Hello, I'm writing from your website. I'd like some information about "${title}".`;
}
