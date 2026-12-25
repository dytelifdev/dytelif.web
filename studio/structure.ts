import { CogIcon } from "@sanity/icons/Cog";
import { HeartIcon } from "@sanity/icons/Heart";
import { ListIcon } from "@sanity/icons/List";
import type { StructureBuilder, StructureResolver } from "sanity/structure";

/** Specialties or services, in site order, each with its own "+" button. */
function offeringList(S: StructureBuilder, kind: "specialty" | "service", title: string) {
  return S.listItem()
    .title(title)
    .id(kind)
    .icon(kind === "specialty" ? HeartIcon : ListIcon)
    .child(
      S.documentTypeList("offering")
        .title(title)
        .filter('_type == "offering" && kind == $kind')
        .params({ kind })
        // The "+" button creates a page of this list's kind.
        .initialValueTemplates([S.initialValueTemplateItem(`offering-${kind}`)])
        .defaultOrdering([{ field: "order", direction: "asc" }]),
    );
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title("İçerik")
    .items([
      S.listItem()
        .title("Site ayarları")
        .id("siteSettings")
        .icon(CogIcon)
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Site ayarları")),
      S.divider(),
      offeringList(S, "specialty", "Uzmanlık alanları"),
      offeringList(S, "service", "Hizmetler"),
      S.divider(),
      S.documentTypeListItem("post").title("Blog yazıları"),
      S.documentTypeListItem("partner").title("İş birlikleri"),
      S.documentTypeListItem("testimonial").title("Danışan yorumları"),
    ]);
