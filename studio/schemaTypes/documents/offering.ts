import { HeartIcon } from "@sanity/icons/Heart";
import { defineField, defineType } from "sanity";

const KINDS = [
  { title: "Uzmanlık alanı", value: "specialty" },
  { title: "Hizmet", value: "service" },
];

/**
 * The sixteen specialties and three services. The set and the page addresses are fixed in the
 * site's code; Studio edits their text in both languages, their order and the home page
 * selection. Documents cannot be created or deleted here.
 */
export const offering = defineType({
  name: "offering",
  title: "Uzmanlık alanı / Hizmet",
  type: "document",
  icon: HeartIcon,
  groups: [
    { name: "tr", title: "Türkçe", default: true },
    { name: "en", title: "English" },
    { name: "settings", title: "Ayarlar" },
  ],
  fields: [
    defineField({
      name: "tr",
      title: "Türkçe",
      type: "offeringText",
      group: "tr",
      options: { collapsible: false },
    }),
    defineField({
      name: "en",
      title: "English",
      type: "offeringText",
      group: "en",
      options: { collapsible: false },
    }),
    defineField({
      name: "kind",
      title: "Tür",
      type: "string",
      group: "settings",
      readOnly: true,
      options: { list: KINDS, layout: "radio" },
    }),
    defineField({
      name: "offeringId",
      title: "Sayfa kimliği",
      description: "Sayfanın adresini belirler ve değiştirilemez.",
      type: "string",
      group: "settings",
      readOnly: true,
    }),
    defineField({
      name: "featured",
      title: "Ana sayfada göster",
      description: "Ana sayfadaki “Uzmanlık alanlarım” bölümünde görünür. Düzen için 6 tane önerilir.",
      type: "boolean",
      group: "settings",
      hidden: ({ document }) => document?.kind !== "specialty",
    }),
    defineField({
      name: "order",
      title: "Sıra",
      description: "Menülerde ve listelerde küçük sayı önce gelir.",
      type: "number",
      group: "settings",
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  orderings: [{ title: "Sıra", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "tr.title", subtitle: "en.title", kind: "kind" },
    prepare: ({ title, subtitle, kind }) => ({
      title: title || "Adsız",
      subtitle: [KINDS.find((k) => k.value === kind)?.title, subtitle].filter(Boolean).join(" · "),
    }),
  },
});
