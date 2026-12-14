import { offering } from "./documents/offering";
import { partner } from "./documents/partner";
import { post } from "./documents/post";
import { siteSettings } from "./documents/siteSettings";
import { testimonial } from "./documents/testimonial";
import { blockContent } from "./objects/blockContent";
import { offeringText } from "./objects/offeringText";
import { seo } from "./objects/seo";

export const schemaTypes = [siteSettings, offering, post, partner, testimonial, blockContent, offeringText, seo];

/** Fixed sets defined by the site's code: editable, but never created, duplicated or deleted in Studio. */
export const FIXED_TYPES = new Set(["siteSettings", "offering"]);
