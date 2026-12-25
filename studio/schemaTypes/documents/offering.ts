import { HeartIcon } from "@sanity/icons/Heart";
import { defineField, defineType, type SlugValidationContext } from "sanity";
import { imageField, slugify } from "../fields";

const KINDS = [
  { title: "Uzmanlık alanı", value: "specialty" },
  { title: "Hizmet", value: "service" },
];

const API_VERSION = "2025-01-01";

/**
 * The sixteen specialties and three services the site was built with carry an `offeringId`:
 * their page addresses and photos are fixed in the site's code, and they cannot be deleted
 * here. Pages added in Studio (the "+" in either list) set their own address and photo.
 */
const isBuiltIn = (document: object | undefined) =>
  Boolean((document as { offeringId?: unknown } | undefined)?.offeringId);

/** The address must not be taken by another page, built-in or added. */
async function isFreeAddress(slug: string, context: SlugValidationContext, field: "slug" | "enSlug") {
  const id = context.document?._id.replace(/^drafts\./, "") ?? "";
  const client = context.getClient({ apiVersion: API_VERSION });
  const taken = await client.fetch<number>(
    `count(*[_type == "offering" && !(_id in [$id, "drafts." + $id]) && (offeringId == $slug || ${field}.current == $slug)])`,
    { id, slug },
  );
  return taken === 0;
}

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
      name: "slug",
      title: "Sayfa adresi",
      description:
        "Türkçe başlıktan üretmek için “Generate” düğmesine basın. Sayfa yayımlandıktan sonra değiştirmeyin; eski bağlantılar çalışmaz.",
      type: "slug",
      group: "tr",
      hidden: ({ document }) => isBuiltIn(document),
      options: {
        source: "tr.title",
        maxLength: 80,
        slugify,
        isUnique: (slug, context) => isFreeAddress(slug, context, "slug"),
      },
      validation: (rule) =>
        rule.custom((value, context) =>
          isBuiltIn(context.document) || value?.current ? true : "Sayfa adresi zorunludur.",
        ),
    }),
    imageField({
      name: "image",
      title: "Fotoğraf",
      description: "Kartlarda ve sayfanın başında görünür. Boş bırakılırsa danışmanlık fotoğrafınız kullanılır.",
      group: ["tr", "settings"],
      hidden: ({ document }) => isBuiltIn(document),
    }),
    defineField({
      name: "en",
      title: "English",
      description: "Yeni eklenen bir sayfada İngilizce başlık boşsa sayfa yalnızca Türkçe sitede görünür.",
      type: "offeringText",
      group: "en",
      options: { collapsible: false },
    }),
    defineField({
      name: "enSlug",
      title: "Page address (English)",
      description: "İngilizce başlıktan üretmek için “Generate” düğmesine basın.",
      type: "slug",
      group: "en",
      hidden: ({ document }) => isBuiltIn(document),
      options: {
        source: "en.title",
        maxLength: 80,
        slugify,
        isUnique: (slug, context) => isFreeAddress(slug, context, "enSlug"),
      },
      validation: (rule) =>
        rule.custom((value, context) => {
          const document = context.document as { offeringId?: string; en?: { title?: string } } | undefined;
          if (isBuiltIn(document) || value?.current || !document?.en?.title?.trim()) return true;
          return "İngilizce başlık yazıldıysa İngilizce sayfa adresi de gerekir.";
        }),
    }),
    defineField({
      name: "kind",
      title: "Tür",
      type: "string",
      group: "settings",
      readOnly: ({ value }) => Boolean(value),
      options: { list: KINDS, layout: "radio" },
      validation: (rule) => rule.required().error("Türü seçin."),
    }),
    defineField({
      name: "offeringId",
      title: "Sayfa kimliği",
      description: "Sayfanın adresini belirler ve değiştirilemez.",
      type: "string",
      group: "settings",
      readOnly: true,
      hidden: ({ value }) => !value,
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
    select: { title: "tr.title", subtitle: "en.title", kind: "kind", media: "image" },
    prepare: ({ title, subtitle, kind, media }) => ({
      title: title || "Adsız",
      subtitle: [KINDS.find((k) => k.value === kind)?.title, subtitle].filter(Boolean).join(" · "),
      media,
    }),
  },
});
