import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { rootMetadata, rootViewport } from "@/lib/metadata";
import "../globals.css";

/** Every page is prerendered and refreshed on demand by the Sanity webhook. */
export const ensureStatic = "navigation";

export function generateMetadata(): Promise<Metadata> {
  return rootMetadata("tr");
}

export const viewport = rootViewport;

/** Turkish root layout: the original URLs, at the site root. English lives in app/en. */
export default function TurkishLayout({ children }: LayoutProps<"/">) {
  return <SiteShell locale="tr">{children}</SiteShell>;
}
