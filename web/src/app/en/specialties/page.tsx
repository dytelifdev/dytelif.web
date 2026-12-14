import type { Metadata } from "next";
import { SpecialtiesView, offeringIndexMetadata } from "@/components/views/offering-views";

export const metadata: Metadata = offeringIndexMetadata("specialty", "en");

export default function Page() {
  return <SpecialtiesView locale="en" />;
}
