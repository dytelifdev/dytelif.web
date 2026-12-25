import { describe, expect, it } from "vitest";
import { cleanEmail, cleanHandle, cleanUrl, cleanWhatsapp } from "./clean-contact";

describe("contact details typed in Studio", () => {
  it.each([
    ["https://x.com/ad", "https://x.com/ad"],
    ["instagram.com/ad", "https://instagram.com/ad"],
    ["javascript:alert(1)", null],
    ["ad", null],
    ["", null],
    [null, null],
  ])("url %s", (input, expected) => expect(cleanUrl(input)).toBe(expected));

  it.each([
    ["905330167278", "905330167278"],
    ["+90 533 016 72 78", "905330167278"],
    ["0533 016 72 78", "905330167278"],
    ["5330167278", "905330167278"],
    ["123", null],
    [null, null],
  ])("whatsapp %s", (input, expected) => expect(cleanWhatsapp(input)).toBe(expected));

  it("e-mail", () => {
    expect(cleanEmail(" a@b.com ")).toBe("a@b.com");
    expect(cleanEmail("a@b")).toBeNull();
  });

  it.each([
    ["merikafit.studyo", "merikafit.studyo"],
    ["@ad", "ad"],
    ["https://www.instagram.com/ad/?hl=tr", "ad"],
    ["iki kelime", null],
    [null, null],
  ])("instagram %s", (input, expected) => expect(cleanHandle(input)).toBe(expected));
});
