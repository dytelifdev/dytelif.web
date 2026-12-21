import { InstagramIcon } from "@/components/icons/brand-icons";
import { PageHero } from "@/components/site/page-hero";
import { PostCard, type PostCardItem } from "@/components/site/post-card";
import { Container, Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import { getContact } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { getPosts } from "@/sanity/fetch";

/** Posts are written in Turkish; English lists say so on each card. */
export const TURKISH_NOTE = "In Turkish";

const COPY = {
  tr: {
    description:
      "Gebelikte beslenme, hormon sağlığı, regl dönemi, saç sağlığı ve günlük beslenme alışkanlıkları üzerine kişiye özel, bilimsel yazılar.",
    lead: "Kişiye özel, sürdürülebilir ve bilimsel beslenme rehberi.",
    list: "Yazılar",
    emptyTitle: "İlk yazılar hazırlanıyor",
    emptyText: "Yazılar yayımlanana kadar güncel paylaşımlar Instagram'da.",
    openInstagram: "Instagram'ı açın",
  },
  en: {
    description:
      "Personal, science-based articles on eating in pregnancy, hormonal health, the menstrual cycle, hair health and everyday eating. Written in Turkish.",
    lead: "A personal, sustainable and science-based nutrition guide. The articles are written in Turkish.",
    list: "Articles",
    emptyTitle: "The first articles are on their way",
    emptyText: "Until they are published, the latest posts are on Instagram.",
    openInstagram: "Open Instagram",
  },
} as const;

type PostSummary = Awaited<ReturnType<typeof getPosts>>[number];

/** Cards for Turkish blog posts; their pages live at /blog/<slug> in either language. */
export function postItems(posts: PostSummary[]): PostCardItem[] {
  return posts.map((p) => ({
    _id: p._id,
    href: `${pagePath("blog", "tr")}/${p.slug}`,
    title: p.title,
    summary: p.excerpt,
    publishedAt: p.publishedAt,
    image: p.coverImage,
  }));
}

export function blogMetadata(locale: Locale) {
  return pageMetadata("blog", locale, { title: "Blog", description: COPY[locale].description });
}

export async function BlogView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [posts, contact] = await Promise.all([getPosts(), getContact()]);
  const [first, ...rest] = postItems(posts);
  const note = locale === "en" ? TURKISH_NOTE : undefined;

  return (
    <>
      <PageHero
        locale={locale}
        title="Blog"
        lead={t.lead}
        crumbs={[{ href: pagePath("blog", locale), label: "Blog" }]}
      />
      <Section tone="ivory" aria-label={t.list} className="py-16 sm:py-20 lg:py-24">
        <Container>
          {first ? (
            <>
              <PostCard item={first} locale={locale} note={note} featured headingLevel="h2" />
              {rest.length > 0 ? (
                <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                  {rest.map((item) => (
                    <li key={item._id}>
                      <PostCard item={item} locale={locale} note={note} headingLevel="h2" />
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          ) : (
            <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl bg-paper px-6 py-14 text-center shadow-card sm:px-12">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
                <InstagramIcon className="size-7" />
              </span>
              <h2 className="mt-6 text-2xl font-bold sm:text-3xl">{t.emptyTitle}</h2>
              <p className="mt-3 max-w-md text-lg text-ink-soft">{t.emptyText}</p>
              <Button asChild size="lg" className="mt-8">
                <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon /> {t.openInstagram}
                  <span className="sr-only"> ({ui(locale).newTab})</span>
                </a>
              </Button>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
