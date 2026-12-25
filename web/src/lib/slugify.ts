/** Turkish-aware page address, the same rule as Studio's "Generate" button: "Kadın Sağlığı" becomes "kadin-sagligi". */
export function slugify(input: string) {
  return input
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const KEY_LENGTH = 8;

/**
 * Address of a document published without one: its title plus the start of its id. The id part
 * finds the document again (autoSlugKey), so a shared link survives a later title change.
 */
export function autoSlug(title: string | null | undefined, id: string, fallback: string) {
  const base = slugify(title ?? "")
    .slice(0, 80)
    .replace(/-+$/, "");
  return `${base || fallback}-${id.slice(0, KEY_LENGTH)}`;
}

/** The id part of an automatic address, or null when the address is too short to have one. */
export function autoSlugKey(slug: string) {
  return slug.length > KEY_LENGTH + 1 ? slug.slice(-KEY_LENGTH) : null;
}
