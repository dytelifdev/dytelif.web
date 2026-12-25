import { trTRLocale } from "@sanity/locale-tr-tr";
import { visionTool } from "@sanity/vision";
import { defineConfig, type Template } from "sanity";
import { structureTool } from "sanity/structure";
import { isBuiltInOffering, SINGLETON_TYPES, schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "vuzgi5tw";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

const KEEP = ["publish", "discardChanges", "restore"];

/** A new specialty or service: its kind set, placed after the last page of the lists. */
function offeringTemplate(kind: "specialty" | "service", title: string): Template {
  return {
    id: `offering-${kind}`,
    title,
    schemaType: "offering",
    value: async (_params: unknown, { getClient }: { getClient: (options: { apiVersion: string }) => any }) => {
      const last = await getClient({ apiVersion: "2025-01-01" }).fetch(
        `coalesce(*[_type == "offering" && defined(order)] | order(order desc)[0].order, 0)`,
      );
      return { kind, order: (typeof last === "number" ? last : 0) + 10, featured: false };
    },
  };
}

export default defineConfig({
  name: "default",
  title: "Dyt. Elif Sude Özkan",
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    trTRLocale(),
    // Query playground for development only; hidden in the deployed Studio.
    ...(process.env.NODE_ENV === "development" ? [visionTool()] : []),
  ],
  schema: {
    types: schemaTypes,
    // Site settings cannot be created from the "new document" menu; a specialty or service is
    // created with its kind already set, never as a bare "offering".
    templates: (templates) => [
      ...templates.filter(({ schemaType, id }) => !SINGLETON_TYPES.has(schemaType) && id !== "offering"),
      offeringTemplate("specialty", "Uzmanlık alanı"),
      offeringTemplate("service", "Hizmet"),
    ],
  },
  document: {
    // Site settings and the built-in pages are only edited and published, never duplicated or
    // deleted. Added pages can be deleted but not duplicated (a copy would share the address).
    actions: (actions, { schemaType, documentId }) => {
      if (SINGLETON_TYPES.has(schemaType) || (schemaType === "offering" && isBuiltInOffering(documentId))) {
        return actions.filter(({ action }) => action && KEEP.includes(action));
      }
      if (schemaType === "offering") return actions.filter(({ action }) => action !== "duplicate");
      return actions;
    },
  },
});
