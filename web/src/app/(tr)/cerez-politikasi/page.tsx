import type { Metadata } from "next";
import { CookiesView, legalMetadata } from "@/components/views/legal-views";

export const metadata: Metadata = legalMetadata("cookies", "tr");

export default function Page() {
  return <CookiesView locale="tr" />;
}
