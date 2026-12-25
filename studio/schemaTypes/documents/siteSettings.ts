import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField, localeBlockField, localeStringField, localeTextField } from "../fields";

const WHATSAPP_DIGITS = /^\d{10,15}$/;

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site ayarları",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "home", title: "Ana sayfa", default: true },
    { name: "about", title: "Hakkımda" },
    { name: "faq", title: "SSS" },
    { name: "contact", title: "İletişim" },
    { name: "social", title: "Sosyal medya" },
    { name: "legal", title: "Yasal metinler" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Site adı",
      type: "string",
      group: "seo",
      initialValue: "Dyt. Elif Sude Özkan",
    }),
    localeTextField({
      name: "siteDescription",
      title: "Site açıklaması",
      description: "Arama sonuçlarında ve paylaşımlarda görünür. Her dilde 120–160 karakter önerilir.",
      group: "seo",
      max: 220,
    }),
    imageField({
      name: "ogImage",
      title: "Varsayılan paylaşım görseli",
      description: "1200×630 önerilir.",
      group: "seo",
    }),

    localeStringField({
      name: "homeHeadline",
      title: "Ana sayfa başlığı",
      description: "Kısa ve tek cümle. Boş bırakılan dilde sitedeki varsayılan başlık kullanılır.",
      group: "home",
      max: 90,
    }),
    localeTextField({
      name: "homeIntro",
      title: "Ana sayfa giriş metni",
      description: "Başlığın altındaki iki cümlelik metin.",
      group: "home",
      max: 280,
    }),
    imageField({
      name: "heroImage",
      title: "Ana sayfa portresi",
      description: "Dikey (4:5) portre önerilir; en az 1600 px yükseklik. Odak noktasını yüzünüze getirin.",
      group: "home",
    }),

    imageField({
      name: "aboutImage",
      title: "Hakkımda portresi",
      description: "Dikey (3:4) portre önerilir.",
      group: "about",
    }),
    localeBlockField({
      name: "aboutIntro",
      title: "Hakkımda giriş metni",
      description: "Hakkımda sayfasının girişinde görünen paragraflar. Boş bırakılan dilde sitedeki varsayılan metin kullanılır.",
      group: "about",
    }),

    defineField({
      name: "whatsapp",
      title: "WhatsApp numarası",
      description: "Ülke koduyla, yalnızca rakam. Örnek: 905330167278",
      type: "string",
      group: "contact",
      initialValue: "905330167278",
      validation: (rule) =>
        rule
          .custom((value) =>
            !value || WHATSAPP_DIGITS.test(value) ? true : "Yalnızca rakam girin, ülke koduyla (90…).",
          )
          .warning(),
    }),
    defineField({
      name: "phoneDisplay",
      title: "Telefon (görünen biçim)",
      type: "string",
      group: "contact",
      initialValue: "+90 533 016 72 78",
    }),
    defineField({
      name: "email",
      title: "E-posta",
      type: "string",
      group: "contact",
      initialValue: "info.elifsudeozkan@gmail.com",
      validation: (rule) => rule.email().warning("Geçerli bir e-posta adresi yazın."),
    }),
    defineField({
      name: "location",
      title: "Konum (kısa)",
      description: "Metinlerde geçen kısa konum: semt ve şehir.",
      type: "string",
      group: "contact",
      initialValue: "Nilüfer, Bursa",
    }),
    defineField({
      name: "address",
      title: "Açık adres",
      description: "Footer'da, İletişim sayfasında ve arama motorlarına verilen işletme bilgisinde görünür.",
      type: "object",
      group: "contact",
      options: { collapsible: false },
      fields: [
        defineField({ name: "venue", title: "Mekân adı", type: "string", initialValue: "Mossa Rooms Özlüce" }),
        defineField({
          name: "street",
          title: "Mahalle, sokak ve numara",
          type: "string",
          initialValue: "Ertuğrul, 161. (270) Sk. No: 5C",
        }),
        defineField({ name: "postalCode", title: "Posta kodu", type: "string", initialValue: "16235" }),
        defineField({ name: "district", title: "İlçe", type: "string", initialValue: "Nilüfer" }),
        defineField({ name: "city", title: "İl", type: "string", initialValue: "Bursa" }),
      ],
    }),
    defineField({
      name: "mapsUrl",
      title: "Harita bağlantısı",
      description: "İsteğe bağlı: Google Maps'teki işletme bağlantısı. Boşsa adres Google Maps'te aranır.",
      type: "url",
      group: "contact",
      validation: (rule) => rule.uri({ scheme: ["https"] }).warning("Adres https:// ile başlamalı."),
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram adresi",
      type: "url",
      group: "social",
      initialValue: "https://www.instagram.com/dyt.elifsudeozkan/",
      validation: (rule) => rule.uri({ scheme: ["https"] }).warning("Adres https:// ile başlamalı."),
    }),
    ...(
      [
        ["xUrl", "X (Twitter) adresi"],
        ["facebookUrl", "Facebook adresi"],
        ["linkedinUrl", "LinkedIn adresi"],
        ["tiktokUrl", "TikTok adresi"],
        ["youtubeUrl", "YouTube adresi"],
      ] as const
    ).map(([name, title]) =>
      defineField({
        name,
        title,
        description: "Adres girildiğinde ikonu sitenin üst şeridinde, footer'da ve iletişim sayfasında görünür.",
        type: "url",
        group: "social",
        validation: (rule) => rule.uri({ scheme: ["https"] }).warning("Adres https:// ile başlamalı."),
      }),
    ),
    defineField({
      name: "doktorTakvimiUrl",
      title: "DoktorTakvimi profil adresi",
      description: "Boş bırakılırsa sitede gösterilmez.",
      type: "url",
      group: "contact",
      validation: (rule) => rule.uri({ scheme: ["https"] }).warning("Adres https:// ile başlamalı."),
    }),
    defineField({
      name: "faqs",
      title: "Sıkça sorulan sorular",
      description:
        "SSS sayfasında hepsi, ana sayfada ilk üçü görünür. Bir dilin listesi boş bırakılırsa o dilde sitedeki varsayılan sorular gösterilir.",
      type: "object",
      group: "faq",
      fields: (
        [
          ["tr", "Türkçe"],
          ["en", "English"],
        ] as const
      ).map(([name, title]) =>
        defineField({
          name,
          title,
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "faq",
              title: "Soru",
              fields: [
                defineField({
                  name: "question",
                  title: "Soru",
                  type: "string",
                  validation: (rule) => rule.required().max(160).warning("Soru ve cevap birlikte yazılınca sitede görünür."),
                }),
                defineField({
                  name: "answer",
                  title: "Cevap",
                  type: "text",
                  rows: 4,
                  validation: (rule) => rule.required().max(700).warning("Soru ve cevap birlikte yazılınca sitede görünür."),
                }),
              ],
              preview: { select: { title: "question", subtitle: "answer" } },
            }),
          ],
        }),
      ),
    }),
    localeBlockField({
      name: "privacyNotice",
      title: "KVKK aydınlatma metni",
      description:
        "/kvkk ve /en/privacy-notice sayfaları. Hukuki danışmanlıkla hazırlanan metin buraya yazılabilir; boş bırakılan dilde sitedeki metin gösterilir.",
      group: "legal",
    }),
    localeBlockField({
      name: "privacyPolicy",
      title: "Gizlilik politikası",
      description: "/gizlilik-politikasi ve /en/privacy-policy sayfaları.",
      group: "legal",
    }),
    localeBlockField({
      name: "cookiePolicy",
      title: "Çerez politikası",
      description: "/cerez-politikasi ve /en/cookie-policy sayfaları.",
      group: "legal",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site ayarları" }),
  },
});
