import type { Metadata } from "next";
import { FaqView, faqMetadata } from "@/components/views/faq-view";

export const metadata: Metadata = faqMetadata("tr");

export default function Page() {
  return <FaqView locale="tr" />;
}
