import type { Metadata } from "next";
import { NOT_FOUND_COPY, NotFoundView } from "@/components/views/not-found-view";

export const metadata: Metadata = {
  title: NOT_FOUND_COPY.en.title,
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundView locale="en" />;
}
