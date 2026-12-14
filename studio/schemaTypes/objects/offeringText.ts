import { defineArrayMember, defineField, defineType } from "sanity";

/** One language of a specialty or service page. Every field mirrors a part of the page. */
export const offeringText = defineType({
  name: "offeringText",
  title: "Sayfa metni",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Başlık",
      description: "Menülerde, kartlarda ve sayfanın başında görünür.",
      type: "string",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "summary",
      title: "Kısa özet",
      description: "Kartlarda ve sayfa başlığının altında görünen tek cümle.",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "intro",
      title: "Giriş paragrafı",
      description: "Sayfanın ilk paragrafı.",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "audience",
      title: "Kimler için?",
      description: "Her satır bir madde.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "focus",
      title: "Odak bölümü",
      description: "Sayfanın ortasındaki başlıklı madde listesi.",
      type: "object",
      options: { collapsible: true, collapsed: false },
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
                defineField({ name: "term", title: "Başlık", type: "string", validation: (rule) => rule.required() }),
                defineField({
                  name: "detail",
                  title: "Açıklama",
                  type: "text",
                  rows: 2,
                  validation: (rule) => rule.required(),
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
      description: "Sayfanın sonundaki sorular.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          title: "Soru",
          fields: [
            defineField({ name: "question", title: "Soru", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "answer", title: "Cevap", type: "text", rows: 3, validation: (rule) => rule.required() }),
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
    }),
  ],
});
