import { offering } from "./documents/offering";
import { partner } from "./documents/partner";
import { post } from "./documents/post";
import { siteSettings } from "./documents/siteSettings";
import { testimonial } from "./documents/testimonial";
import { blockContent } from "./objects/blockContent";
import { offeringText } from "./objects/offeringText";
import { seo } from "./objects/seo";

export const schemaTypes = [siteSettings, offering, post, partner, testimonial, blockContent, offeringText, seo];

/** Site settings: a single document, edited but never created, duplicated or deleted in Studio. */
export const SINGLETON_TYPES = new Set(["siteSettings"]);

/**
 * The 16 specialties and 3 services the site was built with ("offering-<page id>"). Their addresses
 * and photos live in the site's code, so they are edited but never deleted. Pages added with the
 * "+" button get a random id and can be removed like any other document.
 */
export function isBuiltInOffering(documentId: string | undefined) {
  return Boolean(documentId?.replace(/^drafts\./, "").startsWith("offering-"));
}
