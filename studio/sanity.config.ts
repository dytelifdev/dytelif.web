import { trTRLocale } from "@sanity/locale-tr-tr";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { FIXED_TYPES, schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "vuzgi5tw";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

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
    // Site settings and the fixed specialties/services cannot be created from the "new document" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !FIXED_TYPES.has(schemaType)),
  },
  document: {
    // ...and can only be edited and published, never duplicated or deleted.
    actions: (actions, { schemaType }) =>
      FIXED_TYPES.has(schemaType)
        ? actions.filter(({ action }) => action === "publish" || action === "discardChanges" || action === "restore")
        : actions,
  },
});
