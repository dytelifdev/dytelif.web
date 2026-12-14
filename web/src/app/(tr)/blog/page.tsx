import type { Metadata } from "next";
import { BlogView, blogMetadata } from "@/components/views/blog-view";

export const metadata: Metadata = blogMetadata("tr");

export default function Page() {
  return <BlogView locale="tr" />;
}
