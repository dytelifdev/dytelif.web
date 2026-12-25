"use client";

import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ComponentType, type SVGProps } from "react";
import { BritishFlag, TurkishFlag } from "@/components/icons/flags";
import type { Locale } from "@/i18n/config";
import { alternatePath } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/utils";
import { useAlternatePaths } from "./alternate-paths";

/** Each language named in itself, as a visitor looking for it would read it. */
const LANGUAGES: { code: Locale; name: string; short: string; Flag: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { code: "tr", name: "Türkçe", short: "TR", Flag: TurkishFlag },
  { code: "en", name: "English", short: "EN", Flag: BritishFlag },
];

function FlagFrame({ Flag }: { Flag: ComponentType<SVGProps<SVGSVGElement>> }) {
  return (
    <span className="relative block h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-ink/10">
      <Flag className="absolute inset-0 size-full" />
    </span>
  );
}

/**
 * Language menu: the current language's flag and code, opening a short list of both languages.
 * Items are plain links, because each language has its own root layout and the browser loads
 * the other one in full anyway; each leads to the same page in that language. Opens on click;
 * closes on Escape (focus returns to the button), an outside click or focus leaving it.
 */
export function LanguageSwitch({
  locale,
  side = "bottom",
  align = "end",
  className,
}: {
  locale: Locale;
  /** Where the list opens: below the button (header) or above it (foot of the phone menu). */
  side?: "bottom" | "top";
  align?: "start" | "end";
  className?: string;
}) {
  const pathname = usePathname();
  const added = useAlternatePaths();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const current = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const outside = (target: EventTarget | null) => !root.current?.contains(target as Node);
    // Window capture runs before the phone menu's own Escape handler (Radix listens on the
    // document in capture), so Escape closes this list first and leaves the menu open.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => outside(e.target) && setOpen(false);
    const onFocus = (e: FocusEvent) => outside(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  const top = side === "top";
  const origin = `${top ? "bottom" : "top"}-${align === "end" ? "right" : "left"}`;

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 items-center gap-2 rounded-lg px-2.5 text-sm font-bold tracking-wide text-ink/80 transition-colors hover:bg-brand-soft hover:text-brand aria-expanded:bg-brand-soft aria-expanded:text-brand"
      >
        <span className="sr-only">{ui(locale).language}: </span>
        <FlagFrame Flag={current.Flag} />
        {current.short}
        <ChevronDownIcon
          aria-hidden="true"
          className={cn(
            "-ml-0.5 size-4 transition-transform duration-200 motion-reduce:transition-none",
            open !== top && "rotate-180",
          )}
        />
      </button>

      {/* Stays mounted so it can fade; `invisible` keeps it out of reach and out of the tab order when closed. */}
      <div
        id={listId}
        className={cn(
          "absolute z-50 w-max",
          top ? "bottom-full mb-2" : "top-full mt-2",
          align === "end" ? "right-0" : "left-0",
          origin === "top-right" && "origin-top-right",
          origin === "top-left" && "origin-top-left",
          origin === "bottom-right" && "origin-bottom-right",
          origin === "bottom-left" && "origin-bottom-left",
          "transition-[opacity,translate,scale,visibility] ease-out motion-reduce:transition-[opacity,visibility]",
          open
            ? "visible translate-y-0 scale-100 opacity-100 duration-150"
            : cn("invisible scale-[0.97] opacity-0 duration-100", top ? "translate-y-1" : "-translate-y-1"),
        )}
      >
        <ul className="min-w-44 rounded-xl border border-line bg-paper p-1.5 shadow-float">
          {LANGUAGES.map(({ code, name, Flag }) => {
            const active = code === locale;
            return (
              <li key={code}>
                <a
                  href={active ? pathname : alternatePath(pathname, code, added)}
                  hrefLang={code}
                  lang={code}
                  aria-current={active ? "true" : undefined}
                  onClick={(e) => {
                    // Already here: just close the list.
                    if (active) e.preventDefault();
                    setOpen(false);
                  }}
                  className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-[0.9375rem] font-medium text-ink/85 transition-colors hover:bg-brand-soft hover:text-brand aria-[current=true]:bg-brand-soft aria-[current=true]:font-semibold aria-[current=true]:text-brand"
                >
                  <FlagFrame Flag={Flag} />
                  <span className="flex-1">{name}</span>
                  {active ? <CheckIcon aria-hidden="true" className="size-4" strokeWidth={2.5} /> : null}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
