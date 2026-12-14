import type { Metadata } from "next";
import { KvkkView, legalMetadata } from "@/components/views/legal-views";

export const metadata: Metadata = legalMetadata("kvkk", "en");

export default function Page() {
  return <KvkkView locale="en" />;
}
