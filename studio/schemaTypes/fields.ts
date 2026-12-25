import { defineField, type ConditionalProperty } from "sanity";

type ImageFieldOptions = {
  name: string;
  title: string;
  description?: string;
  required?: boolean;
  group?: string | string[];
  hidden?: ConditionalProperty;
};

/** Image with hotspot and a required alt text whenever an image is set. */
export function imageField({ name, title, description, required, group, hidden }: ImageFieldOptions) {
  return defineField({
    name,
    title,
    description,
    group,
    hidden,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alternatif metin",
        description: "Görme engelli ziyaretçiler ve arama motorları için fotoğrafı kısaca anlatın.",
        type: "string",
        validation: (rule) =>
          rule.custom((alt, context) => {
            const parent = context.parent as { asset?: unknown } | undefined;
            if (parent?.asset && !alt?.trim()) return "Görsel eklendiyse alternatif metin zorunludur.";
            return true;
          }),
      }),
    ],
    validation: required ? (rule) => rule.required().error("Görsel zorunludur.") : undefined,
  });
}

/** Turkish-aware page address: "Kadın Sağlığı" becomes "kadin-sagligi". */
export function slugify(input: string) {
  return input
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

export function slugField(source = "title") {
  return defineField({
    name: "slug",
    title: "Bağlantı adresi (slug)",
    description: "Sayfa adresinde görünür. Başlıktan otomatik üretmek için 'Generate' düğmesini kullanın.",
    type: "slug",
    options: {
      source,
      maxLength: 96,
      slugify,
    },
    validation: (rule) => rule.required().error("Bağlantı adresi zorunludur."),
  });
}

export const orderField = defineField({
  name: "order",
  title: "Sıra",
  description: "Küçük sayı önce gösterilir.",
  type: "number",
  initialValue: 10,
  validation: (rule) => rule.integer().min(0),
});

export const seoField = defineField({
  name: "seo",
  title: "SEO",
  type: "seo",
  group: "seo",
});

type LocaleFieldOptions = {
  name: string;
  title: string;
  description?: string;
  group?: string;
  /** Character limit per language. */
  max?: number;
};

/**
 * Turkish and English side by side in one field. The site shows the visitor's language;
 * a language left empty falls back to the text written in the site's code.
 */
export function localeStringField({ name, title, description, group, max }: LocaleFieldOptions) {
  return defineField({
    name,
    title,
    description,
    group,
    type: "object",
    options: { columns: 2 },
    fields: [
      defineField({ name: "tr", title: "Türkçe", type: "string", validation: (rule) => (max ? rule.max(max) : rule) }),
      defineField({ name: "en", title: "English", type: "string", validation: (rule) => (max ? rule.max(max) : rule) }),
    ],
  });
}

export function localeTextField({ name, title, description, group, max }: LocaleFieldOptions) {
  return defineField({
    name,
    title,
    description,
    group,
    type: "object",
    fields: [
      defineField({
        name: "tr",
        title: "Türkçe",
        type: "text",
        rows: 3,
        validation: (rule) => (max ? rule.max(max) : rule),
      }),
      defineField({
        name: "en",
        title: "English",
        type: "text",
        rows: 3,
        validation: (rule) => (max ? rule.max(max) : rule),
      }),
    ],
  });
}

export function localeBlockField({ name, title, description, group }: LocaleFieldOptions) {
  return defineField({
    name,
    title,
    description,
    group,
    type: "object",
    fields: [
      defineField({ name: "tr", title: "Türkçe", type: "blockContent" }),
      defineField({ name: "en", title: "English", type: "blockContent" }),
    ],
  });
}
