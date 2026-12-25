import { describe, expect, it } from "vitest";
import { alternatePath } from "@/i18n/routes";
import { getOfferings, type OfferingContent } from "./offerings";

type Entry = OfferingContent[number];

/** A Studio document with only the fields a test cares about. */
function entry(fields: Partial<Entry>): Entry {
  return {
    _id: "x",
    offeringId: null,
    kind: null,
    slug: null,
    enSlug: null,
    image: null,
    featured: null,
    order: null,
    tr: null,
    en: null,
    ...fields,
  } as Entry;
}

const added = entry({
  _id: "added-1",
  kind: "specialty",
  slug: "cocuklarda-istah",
  enSlug: "appetite-in-children",
  order: 15,
  tr: { title: "Çocuklarda İştah", summary: "Kısa açıklama" } as Entry["tr"],
  en: { title: "Appetite in Children" } as Entry["en"],
});

describe("getOfferings: pages added in Studio", () => {
  it("lists an added specialty in its Studio order, with its own addresses", () => {
    const list = getOfferings("tr", "specialty", [added]);
    expect(list).toHaveLength(17);
    const index = list.findIndex((o) => o.id === "cocuklarda-istah");
    // Order 15 sits between the first built-in (10) and the second (20).
    expect(index).toBe(1);
    expect(list[index]).toMatchObject({
      builtIn: false,
      title: "Çocuklarda İştah",
      href: "/uzmanlik-alanlari/cocuklarda-istah",
      paths: { tr: "/uzmanlik-alanlari/cocuklarda-istah", en: "/en/specialties/appetite-in-children" },
      audience: [],
      faqs: [],
    });
  });

  it("keeps an added page off the English site until it has an English title", () => {
    const turkishOnly = entry({ ...added, en: null });
    expect(getOfferings("en", "specialty", [turkishOnly]).some((o) => !o.builtIn)).toBe(false);
    expect(getOfferings("tr", "specialty", [turkishOnly]).find((o) => !o.builtIn)?.paths.en).toBeNull();
  });

  it("never lets an added page take a built-in page's address", () => {
    const clash = entry({ ...added, slug: "kilo-yonetimi" });
    expect(getOfferings("tr", undefined, [clash])).toHaveLength(19);
  });

  it("puts an added service without an order after the built-in ones", () => {
    const service = entry({
      _id: "s",
      kind: "service",
      slug: "grup-atolyesi",
      tr: { title: "Grup Atölyesi" } as Entry["tr"],
    });
    const list = getOfferings("tr", "service", [service]);
    expect(list.at(-1)?.href).toBe("/hizmetler/grup-atolyesi");
  });
});

describe("alternatePath: pages added in Studio", () => {
  const paths = [{ tr: "/uzmanlik-alanlari/cocuklarda-istah", en: "/en/specialties/appetite-in-children" }];

  it("pairs an added page with its other language", () => {
    expect(alternatePath("/uzmanlik-alanlari/cocuklarda-istah", "en", paths)).toBe(
      "/en/specialties/appetite-in-children",
    );
    expect(alternatePath("/en/specialties/appetite-in-children", "tr", paths)).toBe(
      "/uzmanlik-alanlari/cocuklarda-istah",
    );
  });

  it("sends a Turkish-only page's visitor to the English index", () => {
    expect(alternatePath("/uzmanlik-alanlari/cocuklarda-istah", "en", [{ tr: paths[0].tr, en: null }])).toBe(
      "/en/specialties",
    );
  });
});
