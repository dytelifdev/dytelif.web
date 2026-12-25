import type { MetadataRoute } from "next";
import { PAGES, type PageKey } from "@/i18n/routes";
import type { Localized } from "@/i18n/config";
import { loadOfferings } from "@/lib/offerings";
import { SITE } from "@/lib/site";
import { getSitemapEntries } from "@/sanity/fetch";

const url = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

/** One entry per language, each listing both versions (and Turkish as x-default). */
function bothLanguages(paths: Localized<string>, priority: number): MetadataRoute.Sitemap {
  const alternates = { languages: { tr: url(paths.tr), en: url(paths.en), "x-default": url(paths.tr) } };
  return [
    { url: url(paths.tr), priority, alternates },
    { url: url(paths.en), priority: Math.max(priority - 0.2, 0.1), alternates },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [entries, all] = await Promise.all([getSitemapEntries(), loadOfferings("tr")]);
  const pages = (Object.keys(PAGES) as PageKey[]).flatMap((key) => bothLanguages(PAGES[key], key === "home" ? 1 : 0.7));
  // A page added in Studio without English text is listed in Turkish only.
  const offerings = all.flatMap(({ paths }) =>
    paths.en ? bothLanguages({ tr: paths.tr, en: paths.en }, 0.8) : [{ url: url(paths.tr), priority: 0.8 }],
  );
  // Blog posts are written in Turkish only.
  const posts = entries.posts.flatMap((post) =>
    post.slug ? [{ url: url(`${PAGES.blog.tr}/${post.slug}`), lastModified: post._updatedAt }] : [],
  );
  return [...pages, ...offerings, ...posts];
}
