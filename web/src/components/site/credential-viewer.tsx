"use client";

import { Maximize2Icon, XIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type ViewerLabels = { enlarge: string; close: string };

/**
 * A diploma or certificate scan that opens full size in a dialog. The trigger stretches
 * over its card, so the whole card is one target while the title stays a real heading
 * outside the button. The scan fills its side of the card edge to edge: the card is the
 * only frame, and it must be `relative overflow-hidden`.
 */
export function CredentialViewer({
  image,
  alt,
  title,
  description,
  labels,
  sizes,
  className,
  eager,
  tabIndex,
}: {
  image: StaticImageData;
  alt: string;
  title: string;
  description: string;
  labels: ViewerLabels;
  sizes: string;
  /** Size of the scan in the card; its proportions always come from the file. */
  className?: string;
  eager?: boolean;
  /** -1 for a copy that only fills a scrolling loop, so keyboard users meet each document once. */
  tabIndex?: number;
}) {
  return (
    <Dialog>
      {/* Not positioned itself, so its ::after covers the nearest positioned card. */}
      <DialogTrigger
        className={cn(
          "group/scan block w-full overflow-hidden outline-none",
          "after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-brand focus-visible:after:ring-inset",
          className,
        )}
        style={{ aspectRatio: image.width / image.height }}
        tabIndex={tabIndex}
      >
        <span className="relative block size-full">
          {/* The button is named by its label below; the full description is on the enlarged scan. */}
          <Image
            src={image}
            alt=""
            sizes={sizes}
            loading={eager ? "eager" : undefined}
            className="size-full object-cover transition-transform duration-500 ease-out-expo motion-safe:group-hover/scan:scale-[1.02]"
          />
          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-deep/80 text-white transition-opacity duration-200 ease-out group-hover/scan:opacity-100 group-focus-visible/scan:opacity-100 pointer-fine:opacity-0"
          >
            <Maximize2Icon className="size-4" />
          </span>
        </span>
        <span className="sr-only">
          {labels.enlarge}: {title}
        </span>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] gap-3 overflow-y-auto bg-paper p-3 sm:max-w-5xl sm:p-5"
      >
        <div className="flex items-start justify-between gap-4 px-1 pt-1">
          <div className="min-w-0">
            <DialogTitle className="text-lg leading-snug font-bold text-ink">{title}</DialogTitle>
            <DialogDescription className="mt-1 text-[0.9375rem] text-ink-soft">{description}</DialogDescription>
          </div>
          <DialogPrimitive.Close asChild>
            <Button variant="outline" size="icon" className="size-11 shrink-0 rounded-full">
              <XIcon />
              <span className="sr-only">{labels.close}</span>
            </Button>
          </DialogPrimitive.Close>
        </div>
        <Image
          src={image}
          alt={alt}
          sizes="(min-width: 1024px) 64rem, 100vw"
          className="mx-auto h-auto max-h-[calc(100dvh-9rem)] w-auto max-w-full rounded-lg bg-white object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}
