import { CommentIcon } from "@sanity/icons/Comment";
import { defineField, defineType } from "sanity";
import { orderField } from "../fields";

/**
 * Real client feedback, shown only with the client's permission. The home
 * page shows this section only when at least one entry is published.
 */
export const testimonial = defineType({
  name: "testimonial",
  title: "Danışan yorumu",
  type: "document",
  icon: CommentIcon,
  fields: [
    defineField({
      name: "name",
      title: "Ad",
      description: "Danışanın izin verdiği biçimde, ör. Ayşe K.",
      type: "string",
      validation: (rule) => rule.max(40).warning(),
    }),
    defineField({
      name: "context",
      title: "Kısa bilgi",
      description: "İsteğe bağlı, ör. Online danışan · 3 ay.",
      type: "string",
      validation: (rule) => rule.max(60).warning(),
    }),
    defineField({
      name: "quote",
      title: "Yorum",
      description: "Danışanın kendi sözleri; kısaltabilirsiniz ama anlamını değiştirmeyin.",
      type: "text",
      rows: 5,
      validation: (rule) => rule.required().max(480).warning("Yorum yazılana kadar sitede görünmez (en fazla 480 karakter önerilir)."),
    }),
    defineField({
      name: "contextEn",
      title: "Kısa bilgi (English)",
      description: "İngilizce sitede görünür, ör. Online client · 3 months.",
      type: "string",
      validation: (rule) => rule.max(60).warning(),
    }),
    defineField({
      name: "quoteEn",
      title: "Yorum (English)",
      description: "İsteğe bağlı çeviri. Boşsa İngilizce sitede yorum Türkçe hâliyle gösterilir.",
      type: "text",
      rows: 5,
      validation: (rule) => rule.max(480).warning(),
    }),
    defineField({
      name: "consent",
      title: "Danışanın yayın izni var",
      description: "İşaretlenmeyen yorum sitede görünmez.",
      type: "boolean",
      initialValue: false,
      validation: (rule) =>
        rule
          .custom((value) => (value === true ? true : "İzin işaretlenene kadar yorum sitede görünmez."))
          .warning(),
    }),
    orderField,
  ],
  orderings: [{ title: "Sıra", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "quote" } },
});
