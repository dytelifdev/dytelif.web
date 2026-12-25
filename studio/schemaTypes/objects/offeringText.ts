import { defineArrayMember, defineField, defineType } from "sanity";

const BODY_ANALYSIS = "vucut-analizi-ve-olcum";

/** One language of a specialty or service page. Every field mirrors a part of the page. */
export const offeringText = defineType({
  name: "offeringText",
  title: "Sayfa metni",
  type: "object",
  fieldsets: [
    {
      name: "seo",
      title: "Arama motorları (SEO)",
      description: "Google sonuçlarında ve tarayıcı sekmesinde görünen başlık ile açıklama.",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Başlık",
      description: "Menülerde, kartlarda ve sayfanın başında görünür.",
      type: "string",
      // An added page shows once it has a Turkish title; one without an English title stays off the English site.
      validation: (rule) =>
        rule
          .max(80)
          .custom((value, context) =>
            context.path?.[0] === "tr" && !value?.trim()
              ? "Türkçe başlık yazılana kadar yeni eklenen sayfa sitede görünmez."
              : true,
          )
          .warning(),
    }),
    defineField({
      name: "summary",
      title: "Kısa açıklama",
      description: "Kartlarda ve sayfa başlığının altında görünen tek cümle.",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "intro",
      title: "Giriş metni",
      description: "Sayfanın ilk paragrafları. Yeni paragraf için bir satır boş bırakın.",
      type: "text",
      rows: 8,
    }),
    defineField({
      name: "audience",
      title: "Kimler için?",
      description: "Her satır bir madde.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "included",
      title: "Görüşmede neler var?",
      description:
        "Bu sayfaya özel liste; her satır bir madde. Vücut analizi sayfasında “Ölçüm raporunuzda neler var?” başlığıyla görünür.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "preparation",
      title: "Ölçüm öncesi nelere dikkat etmelisiniz?",
      description: "Her satır bir madde.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      hidden: ({ document }) => document?.offeringId !== BODY_ANALYSIS,
    }),
    defineField({
      name: "focus",
      title: "Odak bölümü",
      description:
        "İsteğe bağlı: sayfanın ortasındaki başlıklı madde listesi (hizmet sayfalarında kullanılıyor). Maddeler boşsa bölüm görünmez.",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "title", title: "Başlık", type: "string" }),
        defineField({ name: "lead", title: "Giriş cümlesi", type: "text", rows: 2 }),
        defineField({
          name: "points",
          title: "Maddeler",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "point",
              title: "Madde",
              fields: [
                defineField({ name: "term", title: "Başlık", type: "string", validation: (rule) => rule.required().warning() }),
                defineField({
                  name: "detail",
                  title: "Açıklama",
                  type: "text",
                  rows: 2,
                  validation: (rule) => rule.required().warning(),
                }),
              ],
              preview: { select: { title: "term", subtitle: "detail" } },
            }),
          ],
        }),
        defineField({
          name: "note",
          title: "Kapanış notu",
          description: "İsteğe bağlı, maddelerin altında kısa bir hatırlatma.",
          type: "text",
          rows: 2,
        }),
      ],
    }),
    defineField({
      name: "faqs",
      title: "Sorular ve cevaplar",
      description: "İsteğe bağlı: sayfanın sonundaki sorular. Boşsa bölüm görünmez.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          title: "Soru",
          fields: [
            defineField({ name: "question", title: "Soru", type: "string", validation: (rule) => rule.required().warning() }),
            defineField({
              name: "answer",
              title: "Cevap",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required().warning(),
            }),
          ],
          preview: { select: { title: "question", subtitle: "answer" } },
        }),
      ],
    }),
    defineField({
      name: "need",
      title: "“Nereden başlamalı?” cümlesi",
      description: "Uzmanlık alanları sayfasındaki yönlendirmede, ziyaretçinin ağzından kısa bir cümle.",
      type: "string",
    }),
    defineField({
      name: "imageAlt",
      title: "Görselin alternatif metni",
      description: "Görme engelli ziyaretçiler ve arama motorları için sayfadaki fotoğrafı kısaca anlatın.",
      type: "string",
      // Pages added in Studio describe their own photo in the photo field.
      hidden: ({ document }) => !document?.offeringId,
    }),
    defineField({
      name: "seoTitle",
      title: "SEO başlığı",
      description: "Sonuna “| Dyt. Elif Sude Özkan” kendiliğinden eklenir. Boşsa sayfa başlığı kullanılır.",
      type: "string",
      fieldset: "seo",
      validation: (rule) => rule.max(70).warning("Arama sonuçlarında 60–70 karakterden sonrası kesilebilir."),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO açıklaması",
      description: "Arama sonuçlarında başlığın altında görünür. Boşsa kısa açıklama kullanılır.",
      type: "text",
      rows: 3,
      fieldset: "seo",
      validation: (rule) => rule.max(170).warning("Arama sonuçlarında 160 karakterden sonrası kesilebilir."),
    }),
  ],
});
