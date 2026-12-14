import type { Metadata } from "next";
import { OfferingPage, offeringMetadata, offeringParams } from "@/components/views/offering-views";

export function generateStaticParams() {
  return offeringParams("service", "tr");
}

export async function generateMetadata({ params }: PageProps<"/hizmetler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return offeringMetadata("service", slug, "tr");
}

export default function Page({ params }: PageProps<"/hizmetler/[slug]">) {
  return <OfferingPage kind="service" locale="tr" params={params} />;
}
