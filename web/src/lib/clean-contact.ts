/**
 * Studio only warns about a mistyped contact detail, so the site repairs what it can and
 * otherwise returns null, which makes the caller use its default or leave the link out.
 */

/** A web address; "instagram.com/ad" gets its missing https://. */
export function cleanUrl(value: string | null | undefined) {
  const text = value?.trim();
  if (!text) return null;
  const full = /^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text.replace(/^\/+/, "")}`;
  try {
    const url = new URL(full);
    const web = url.protocol === "https:" || url.protocol === "http:";
    return web && url.hostname.includes(".") && !/\s/.test(text) ? full : null;
  } catch {
    return null;
  }
}

/** WhatsApp digits with the country code; a local Turkish number (0533… or 533…) gets 90. */
export function cleanWhatsapp(value: string | null | undefined) {
  const digits = (value ?? "").replace(/\D/g, "").replace(/^00/, "");
  if (/^05\d{9}$/.test(digits)) return `9${digits}`;
  if (/^5\d{9}$/.test(digits)) return `90${digits}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

export function cleanEmail(value: string | null | undefined) {
  const text = value?.trim() ?? "";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) ? text : null;
}

/** Instagram user name from "ad", "@ad" or a full profile address. */
export function cleanHandle(value: string | null | undefined) {
  const text = (value ?? "")
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .replace(/[/?#].*$/, "");
  return /^[A-Za-z0-9._]{1,30}$/.test(text) ? text : null;
}
