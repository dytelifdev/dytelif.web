import type { Metadata } from "next";
import { PrivacyView, legalMetadata } from "@/components/views/legal-views";

export const metadata: Metadata = legalMetadata("privacy", "tr");

export default function Page() {
  return <PrivacyView locale="tr" />;
}
