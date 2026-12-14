import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sanity } from "./client";
import {
  OFFERINGS_QUERY,
  PARTNERS_QUERY,
  POST_QUERY,
  POSTS_QUERY,
  SETTINGS_QUERY,
  SITEMAP_QUERY,
  TESTIMONIALS_QUERY,
} from "./queries";
import type { ContentTag } from "./tags";

/**
 * Every read is cached and tagged by document type. The signed Sanity webhook
 * (/api/revalidate) expires the tag on publish, update or delete; the hourly
 * lifetime is only a safety net until that webhook is configured.
 */
function cached(...tags: ContentTag[]) {
  cacheLife("hours");
  cacheTag(...tags);
}

/**
 * The tagged "use cache" entry is the only cache. Without no-store, Next.js also keeps
 * each Sanity HTTP response in its fetch cache, untagged: the webhook's revalidateTag
 * would re-run the function and get that stale copy back for up to 15 minutes.
 */
const NO_STORE = { cache: "no-store" } as const;

export async function getSettings() {
  "use cache";
  cached("siteSettings");
  return sanity.fetch(SETTINGS_QUERY, {}, NO_STORE);
}

/** Studio's text for the fixed specialties and services (document type "offering"). */
export async function getOfferingContent() {
  "use cache";
  cached("offering");
  return sanity.fetch(OFFERINGS_QUERY, {}, NO_STORE);
}

export async function getPosts() {
  "use cache";
  cached("post");
  return sanity.fetch(POSTS_QUERY, {}, NO_STORE);
}

export async function getPost(slug: string) {
  "use cache";
  cached("post");
  return sanity.fetch(POST_QUERY, { slug }, NO_STORE);
}

export async function getPartners() {
  "use cache";
  cached("partner");
  return sanity.fetch(PARTNERS_QUERY, {}, NO_STORE);
}

export async function getSitemapEntries() {
  "use cache";
  cached("post");
  return sanity.fetch(SITEMAP_QUERY, {}, NO_STORE);
}

/**
 * Cache Components needs at least one param per dynamic route at build time.
 * When the CMS has no documents yet, a placeholder renders as 404.
 */
export const PLACEHOLDER_SLUG = "__bos__";
export function staticSlugs(items: { slug: string | null }[] | null | undefined) {
  const slugs = (items ?? []).flatMap((item) => (item.slug ? [{ slug: item.slug }] : []));
  return slugs.length > 0 ? slugs : [{ slug: PLACEHOLDER_SLUG }];
}

export async function getTestimonials() {
  "use cache";
  cached("testimonial");
  return sanity.fetch(TESTIMONIALS_QUERY, {}, NO_STORE);
}
