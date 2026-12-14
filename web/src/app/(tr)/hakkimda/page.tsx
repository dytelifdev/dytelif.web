import type { Metadata } from "next";
import { AboutView, aboutMetadata } from "@/components/views/about-view";

export const metadata: Metadata = aboutMetadata("tr");

export default function Page() {
  return <AboutView locale="tr" />;
}
