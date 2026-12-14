import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { rootMetadata, rootViewport } from "@/lib/metadata";
import "../globals.css";

/** Every page is prerendered and refreshed on demand by the Sanity webhook. */
export const ensureStatic = "navigation";

export function generateMetadata(): Promise<Metadata> {
  return rootMetadata("en");
}

export const viewport = rootViewport;

/** English root layout: the same site under /en, with its own <html lang="en">. */
export default function EnglishLayout({ children }: LayoutProps<"/en">) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
