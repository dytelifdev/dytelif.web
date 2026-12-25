import { existsSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { PAGES, type PageKey } from "@/i18n/routes";
import { pageMetadata } from "./metadata";

vi.mock("@/sanity/fetch", () => ({ getSettings: vi.fn() }));

const CARD_PAGES: PageKey[] = ["home", "kvkk", "privacy", "cookies"];
const share = (key: PageKey, locale: "tr" | "en" = "tr") =>
  pageMetadata(key, locale, { title: "Başlık", description: "Açıklama" }).openGraph as
    { images: { url: string; alt: string }[]; locale: string } | undefined;

describe("pageMetadata share photos", () => {
  it("leaves the home and legal pages on the site's card", () => {
    for (const key of CARD_PAGES) expect(share(key)).toBeUndefined();
  });

  it("gives every other fixed page its own existing photo", () => {
    const keys = (Object.keys(PAGES) as PageKey[]).filter((key) => !CARD_PAGES.includes(key));
    const urls = keys.map((key) => share(key)?.images[0].url);
    expect(new Set(urls).size).toBe(keys.length);
    for (const url of urls) expect(existsSync(`public${url}`)).toBe(true);
  });

  it("describes the photo in the page's language", () => {
    expect(share("about")).toMatchObject({ locale: "tr_TR" });
    expect(share("about", "en")).toMatchObject({
      locale: "en_US",
      images: [{ alt: expect.stringContaining("Dietitian") }],
    });
  });
});
