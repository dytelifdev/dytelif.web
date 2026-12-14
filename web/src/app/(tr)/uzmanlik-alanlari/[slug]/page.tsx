import type { Metadata } from "next";
import { OfferingPage, offeringMetadata, offeringParams } from "@/components/views/offering-views";

export function generateStaticParams() {
  return offeringParams("specialty", "tr");
}

export async function generateMetadata({ params }: PageProps<"/uzmanlik-alanlari/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return offeringMetadata("specialty", slug, "tr");
}

export default function Page({ params }: PageProps<"/uzmanlik-alanlari/[slug]">) {
  return <OfferingPage kind="specialty" locale="tr" params={params} />;
}
