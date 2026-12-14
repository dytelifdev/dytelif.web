import type { Metadata } from "next";
import { FaqView, faqMetadata } from "@/components/views/faq-view";

export const metadata: Metadata = faqMetadata("en");

export default function Page() {
  return <FaqView locale="en" />;
}
