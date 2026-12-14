import type { Metadata } from "next";
import { AboutView, aboutMetadata } from "@/components/views/about-view";

export const metadata: Metadata = aboutMetadata("en");

export default function Page() {
  return <AboutView locale="en" />;
}
