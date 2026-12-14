import type { Localized } from "@/i18n/config";

/**
 * Professional facts for structured data and bylines, from the client's CV. Personal fields
 * from the CV (birth year, marital status, references' contact details) are never published.
 */
export const PROFILE = {
  name: "Elif Sude Özkan",
  title: "Diyetisyen",
  school: "Acıbadem Mehmet Ali Aydınlar Üniversitesi",
} as const;

export const JOB_TITLE: Localized<string> = { tr: "Diyetisyen", en: "Dietitian" };
