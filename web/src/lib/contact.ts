import "server-only";
import { getSettings } from "@/sanity/fetch";
import { cleanEmail, cleanUrl, cleanWhatsapp } from "./clean-contact";
import { mapsHref, SITE, type Address, type SocialNetwork } from "./site";

/** Contact details: Site ayarları in Sanity first, confirmed defaults otherwise. */
export async function getContact() {
  const s = await getSettings();
  const a = s?.address;
  const address: Address = {
    venue: a?.venue || SITE.address.venue,
    street: a?.street || SITE.address.street,
    postalCode: a?.postalCode || SITE.address.postalCode,
    district: a?.district || SITE.address.district,
    city: a?.city || SITE.address.city,
  };
  const instagramUrl = cleanUrl(s?.instagramUrl) || SITE.instagramUrl;
  // Only accounts with an address show: an icon that goes nowhere is left out entirely.
  const socials = (
    [
      ["instagram", instagramUrl],
      ["x", cleanUrl(s?.xUrl)],
      ["facebook", cleanUrl(s?.facebookUrl)],
      ["linkedin", cleanUrl(s?.linkedinUrl)],
      ["tiktok", cleanUrl(s?.tiktokUrl)],
      ["youtube", cleanUrl(s?.youtubeUrl)],
    ] as [SocialNetwork, string | null | undefined][]
  ).flatMap(([network, url]) => (url ? [{ network, url }] : []));

  return {
    address,
    mapsUrl: mapsHref(address, cleanUrl(s?.mapsUrl)),
    whatsapp: cleanWhatsapp(s?.whatsapp) || SITE.whatsapp,
    phoneDisplay: s?.phoneDisplay || SITE.phoneDisplay,
    email: cleanEmail(s?.email) || SITE.email,
    location: s?.location || SITE.location,
    instagramUrl,
    xUrl: cleanUrl(s?.xUrl),
    doktorTakvimiUrl: cleanUrl(s?.doktorTakvimiUrl),
    socials,
  };
}

export type Contact = Awaited<ReturnType<typeof getContact>>;

export function telHref(display: string) {
  return `tel:${display.replace(/[^\d+]/g, "")}`;
}
