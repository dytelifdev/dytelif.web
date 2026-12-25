import { beforeEach, describe, expect, it, vi } from "vitest";

const fetchMock = vi.hoisted(() => vi.fn());
const cacheTag = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag }));
vi.mock("./client", () => ({ sanity: { fetch: fetchMock } }));

const reader = await import("./fetch");

beforeEach(() => {
  fetchMock.mockReset();
  fetchMock.mockImplementation(async (query: string) =>
    // One post by its address is a single document (or null); the sitemap is an object; the rest are lists.
    query.includes("$slug") ? null : query.includes('"posts"') ? { posts: [] } : [],
  );
  cacheTag.mockReset();
});

describe("Sanity readers", () => {
  // Regression: a cached HTTP response without tags survived revalidateTag and served
  // stale content after a publish.
  it.each([
    ["getSettings", []],
    ["getOfferingContent", []],
    ["getPosts", []],
    ["getPost", ["ornek"]],
    ["getPartners", []],
    ["getTestimonials", []],
    ["getSitemapEntries", []],
  ] as const)("%s bypasses the fetch cache so only the tagged entry caches", async (name, args) => {
    await (reader[name] as (...a: string[]) => Promise<unknown>)(...args);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0][2]).toEqual({ cache: "no-store" });
    expect(cacheTag).toHaveBeenCalled();
  });

  it("tags each reader with its document type", async () => {
    await reader.getPartners();
    expect(cacheTag).toHaveBeenCalledWith("partner");
  });

  it("fills in the title and address a post was published without", async () => {
    fetchMock.mockResolvedValue([
      { _id: "1a2b3c4d-55", title: "Kış Çayı", slug: null },
      { _id: "9f8e7d6c-55", title: null, slug: null },
      { _id: "x", title: "Hazır", slug: "hazir" },
    ]);
    const posts = await reader.getPosts();
    expect(posts.map(({ title, slug }) => [title, slug])).toEqual([
      ["Kış Çayı", "kis-cayi-1a2b3c4d"],
      ["Blog yazısı", "yazi-9f8e7d6c"],
      ["Hazır", "hazir"],
    ]);
  });

  it("finds a post by the id part of its automatic address", async () => {
    await reader.getPost("kis-cayi-1a2b3c4d");
    expect(fetchMock.mock.calls[0][1]).toEqual({ slug: "kis-cayi-1a2b3c4d", key: "1a2b3c4d" });
    fetchMock.mockResolvedValue(null);
    expect(await reader.getPost("kisa")).toBeNull();
    expect(fetchMock.mock.calls[1][1]).toEqual({ slug: "kisa", key: "-" });
  });

  it("gives an added page without an address one from its title", async () => {
    fetchMock.mockResolvedValue([
      { _id: "1a2b3c4d-55", offeringId: null, slug: null, tr: { title: "Çölyak" } },
      { _id: "offering-kilo", offeringId: "kilo-yonetimi", slug: null },
    ]);
    const slugs = (await reader.getOfferingContent()).map((entry) => entry.slug);
    expect(slugs).toEqual(["colyak-1a2b3c4d", null]);
  });

  it("falls back to a placeholder slug when the CMS has no documents", () => {
    expect(reader.staticSlugs([])).toEqual([{ slug: reader.PLACEHOLDER_SLUG }]);
    expect(reader.staticSlugs([{ slug: "a" }, { slug: null }])).toEqual([{ slug: "a" }]);
  });
});
