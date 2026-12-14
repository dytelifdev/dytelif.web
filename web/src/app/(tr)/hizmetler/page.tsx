import type { Metadata } from "next";
import { ServicesView, offeringIndexMetadata } from "@/components/views/offering-views";

export const metadata: Metadata = offeringIndexMetadata("service", "tr");

export default function Page() {
  return <ServicesView locale="tr" />;
}
