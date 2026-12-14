import type { Metadata } from "next";
import { OfferingPage, offeringMetadata, offeringParams } from "@/components/views/offering-views";

export function generateStaticParams() {
  return offeringParams("specialty", "en");
}

export async function generateMetadata({ params }: PageProps<"/en/specialties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return offeringMetadata("specialty", slug, "en");
}

export default function Page({ params }: PageProps<"/en/specialties/[slug]">) {
  return <OfferingPage kind="specialty" locale="en" params={params} />;
}
