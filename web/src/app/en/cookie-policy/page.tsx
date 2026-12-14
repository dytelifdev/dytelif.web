import type { Metadata } from "next";
import { CookiesView, legalMetadata } from "@/components/views/legal-views";

export const metadata: Metadata = legalMetadata("cookies", "en");

export default function Page() {
  return <CookiesView locale="en" />;
}
