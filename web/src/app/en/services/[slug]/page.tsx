import type { Metadata } from "next";
import { OfferingPage, offeringMetadata, offeringParams } from "@/components/views/offering-views";

export function generateStaticParams() {
  return offeringParams("service", "en");
}

export async function generateMetadata({ params }: PageProps<"/en/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return offeringMetadata("service", slug, "en");
}

export default function Page({ params }: PageProps<"/en/services/[slug]">) {
  return <OfferingPage kind="service" locale="en" params={params} />;
}
