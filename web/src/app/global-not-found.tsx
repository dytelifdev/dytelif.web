import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site/site-shell";
import { Container } from "@/components/site/section";
import { NOT_FOUND_COPY, NotFoundView } from "@/components/views/not-found-view";
import { pagePath } from "@/i18n/routes";

export const metadata: Metadata = {
  title: `${NOT_FOUND_COPY.tr.title} | ${NOT_FOUND_COPY.en.title}`,
  robots: { index: false },
};

/**
 * Unmatched URLs in either language land here: the two root layouts cannot share a
 * not-found page. The Turkish page is shown, with a way into the English site.
 */
export default function GlobalNotFound() {
  return (
    <SiteShell locale="tr">
      <NotFoundView locale="tr" />
      <div lang="en" className="bg-ivory pb-20 sm:pb-24">
        <Container className="text-center text-ink-soft">
          {NOT_FOUND_COPY.en.heading}.{" "}
          <Link href={pagePath("home", "en")} className="font-semibold text-brand underline-offset-4 hover:underline">
            {NOT_FOUND_COPY.en.home}
          </Link>
        </Container>
      </div>
    </SiteShell>
  );
}
