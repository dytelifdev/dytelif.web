import type { Metadata } from "next";
import { ContactView, contactMetadata } from "@/components/views/contact-view";

export const metadata: Metadata = contactMetadata("tr");

export default function Page() {
  return <ContactView locale="tr" />;
}
