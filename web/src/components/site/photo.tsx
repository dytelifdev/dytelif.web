import Image, { type StaticImageData } from "next/image";
import { Monogram } from "@/components/brand/logo";
import { SanityImage } from "@/components/sanity-image";
import { cn } from "@/lib/utils";
import { hasImage, type SanityImageValue } from "@/sanity/image";

export type LocalImage = { src: StaticImageData; alt: string; focus?: string; quality?: number };

/**
 * `sizes` for a photo that is wider than its frame. object-cover scales such a photo by
 * height, so it needs a file wider than the frame; asking for the frame's own width
 * downloads one that is too small, and the crop looks soft.
 */
export function coverSizes(sizes: string, src: StaticImageData, aspect: number) {
  const scale = src.width / src.height / aspect;
  if (scale <= 1.02) return sizes;
  return sizes
    .split(",")
    .map((entry) => entry.trim().replace(/^(\([^)]*\)\s*)?(.+)$/, `$1calc($2 * ${scale.toFixed(2)})`))
    .join(", ");
}

/**
 * A clean, rounded photograph. Priority: the Sanity upload, then a local photo,
 * then a quiet branded panel. Frames wait on a flat colour; a blurred preview looked
 * like a bad photo. `zoom` scales the photo inside its frame when a parent `.group`
 * is hovered.
 */
export function Photo({
  image,
  fallback,
  aspect,
  sizes,
  eager,
  zoom,
  alt,
  className,
}: {
  image?: SanityImageValue | null;
  fallback?: LocalImage;
  /** width / height; omit to keep the photo's own proportions */
  aspect?: number;
  sizes: string;
  eager?: boolean;
  zoom?: boolean;
  /** Overrides the alt text, e.g. "" when a caption or heading already names the photo. */
  alt?: string;
  className?: string;
}) {
  const imgClass = cn(
    "size-full object-cover",
    !aspect && "h-auto",
    zoom && "transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.04]",
  );
  return (
    <div
      className={cn("relative overflow-hidden rounded-2xl bg-brand-soft", className)}
      style={aspect ? { aspectRatio: aspect } : undefined}
    >
      {hasImage(image) ? (
        <SanityImage image={image} aspect={aspect} sizes={sizes} eager={eager} alt={alt} className={imgClass} />
      ) : fallback ? (
        <Image
          src={fallback.src}
          alt={alt ?? fallback.alt}
          sizes={aspect ? coverSizes(sizes, fallback.src, aspect) : sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          quality={fallback.quality}
          className={imgClass}
          style={{ objectPosition: fallback.focus }}
        />
      ) : (
        <div className="grid size-full min-h-48 place-items-center bg-sand">
          <Monogram label="" className="h-auto w-1/4 max-w-28 text-brand/30 [--logo-accent:var(--color-gilt-muted)]" />
        </div>
      )}
    </div>
  );
}
