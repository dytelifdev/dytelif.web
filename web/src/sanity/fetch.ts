import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { autoSlug, autoSlugKey } from "@/lib/slugify";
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

type Titled = { _id: string; title: string | null; slug: string | null };

/** Studio lets a post go out without a title or address; the site fills both in. */
function completePost<T extends Titled>(post: T) {
  return {
    ...post,
    title: post.title?.trim() || "Blog yazısı",
    slug: post.slug?.trim() || autoSlug(post.title, post._id, "yazi"),
  };
}

export async function getSettings() {
  "use cache";
  cached("siteSettings");
  return sanity.fetch(SETTINGS_QUERY, {}, NO_STORE);
}

/** Studio's text for the fixed specialties and services (document type "offering"). */
export async function getOfferingContent() {
  "use cache";
  cached("offering");
  const entries = await sanity.fetch(OFFERINGS_QUERY, {}, NO_STORE);
  // Built-in pages have their address in the code; an added page without one gets it from its title.
  return entries.map((entry) =>
    entry.offeringId ? entry : { ...entry, slug: entry.slug?.trim() || autoSlug(entry.tr?.title, entry._id, "sayfa") },
  );
}

export async function getPosts() {
  "use cache";
  cached("post");
  return (await sanity.fetch(POSTS_QUERY, {}, NO_STORE)).map(completePost);
}

export async function getPost(slug: string) {
  "use cache";
  cached("post");
  // No id starts with "-", so an address without an id part matches by slug alone.
  const post = await sanity.fetch(POST_QUERY, { slug, key: autoSlugKey(slug) ?? "-" }, NO_STORE);
  return post ? { ...completePost(post), related: (post.related ?? []).map(completePost) } : null;
}

export async function getPartners() {
  "use cache";
  cached("partner");
  return sanity.fetch(PARTNERS_QUERY, {}, NO_STORE);
}

export async function getSitemapEntries() {
  "use cache";
  cached("post");
  const { posts } = await sanity.fetch(SITEMAP_QUERY, {}, NO_STORE);
  return { posts: (posts ?? []).map(completePost) };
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
