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
 * over its card (the card must be `relative`), so the whole card is one target while
 * the title stays a real heading outside the button.
 */
export function CredentialViewer({
  image,
  alt,
  title,
  description,
  labels,
  sizes,
  frameClassName,
  eager,
}: {
  image: StaticImageData;
  alt: string;
  title: string;
  description: string;
  labels: ViewerLabels;
  sizes: string;
  /** Sizing of the frame that holds the scan inside the card. */
  frameClassName?: string;
  eager?: boolean;
}) {
  return (
    <Dialog>
      {/* Not positioned itself, so its ::after covers the nearest positioned card. */}
      <DialogTrigger
        className={cn(
          "group/scan block w-full overflow-hidden rounded-xl bg-white p-3 ring-1 ring-line outline-none sm:p-4",
          "after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:ring-2 focus-visible:ring-brand",
          frameClassName,
        )}
      >
        <span className="relative block size-full">
          {/* The button is named by its label below; the full description is on the enlarged scan. */}
          <Image
            src={image}
            alt=""
            sizes={sizes}
            loading={eager ? "eager" : undefined}
            className="mx-auto size-full object-contain transition-transform duration-500 ease-out-expo motion-safe:group-hover/scan:scale-[1.02]"
          />
          <span
            aria-hidden="true"
            className="absolute right-0 bottom-0 grid size-10 place-items-center rounded-full bg-deep/80 text-white transition-transform duration-200 ease-out group-hover/scan:scale-105 motion-reduce:transition-none"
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
