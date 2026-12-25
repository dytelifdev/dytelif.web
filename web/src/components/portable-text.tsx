import {
  PortableText as PortableTextRenderer,
  type PortableTextComponents,
  type PortableTextProps,
} from "@portabletext/react";
import Link from "next/link";
import { SanityImage } from "@/components/sanity-image";
import { safeHref } from "@/lib/safe-href";
import type { SanityImageValue } from "@/sanity/image";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-12 mb-4 text-2xl leading-tight font-bold text-balance sm:text-[1.75rem]">{children}</h2>
    ),
    h3: ({ children }) => <h3 className="mt-9 mb-3 text-xl leading-snug font-bold text-balance">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="my-10 rounded-2xl bg-sand px-7 py-6 text-xl leading-snug font-semibold text-pretty text-brand">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => <p className="my-5 text-pretty">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="my-5 list-disc space-y-2 pl-6 marker:text-brand">{children}</ul>,
    number: ({ children }) => <ol className="my-5 list-decimal space-y-2 pl-6 marker:text-brand">{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = safeHref(value?.href);
      if (!href) return <>{children}</>;
      if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
      return (
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
          {children}
        </a>
      );
    },
  },
  types: {
    // An image block left without a photo shows nothing, not an empty frame.
    image: ({ value }: { value: SanityImageValue & { caption?: string } }) =>
      !value.asset?._id ? null : (
        <figure className="my-10">
          {/* Portrait photos are capped to the viewport height so they don't take over the reading column. */}
          <SanityImage
            image={value}
            blur
            sizes="(min-width: 768px) 680px, 100vw"
            className="mx-auto h-auto max-h-[80svh] w-auto max-w-full rounded-2xl"
          />
          {value.caption ? (
            <figcaption className="mt-3 text-center text-sm text-ink-soft">{value.caption}</figcaption>
          ) : null}
        </figure>
      ),
  },
};

/** Rich text from Sanity: only known block types render; unknown marks and URLs are dropped. */
export function PortableText({ value }: { value: PortableTextProps["value"] | null | undefined }) {
  if (!value || (Array.isArray(value) && value.length === 0)) return null;
  return <PortableTextRenderer value={value} components={components} onMissingComponent={false} />;
}
