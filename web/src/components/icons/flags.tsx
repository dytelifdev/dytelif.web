import { useId, type SVGProps } from "react";

/**
 * Small flags for the language menu, drawn from the official proportions (as in the public
 * domain Wikimedia files). Both fill the same frame with `slice`, so a 3:2 and a 2:1 flag sit
 * side by side at one size; the frame crops the fly end, never the emblem.
 */
type FlagProps = Omit<SVGProps<SVGSVGElement>, "viewBox">;

export function TurkishFlag(props: FlagProps) {
  return (
    <svg viewBox="0 -30000 90000 60000" preserveAspectRatio="xMinYMid slice" aria-hidden="true" {...props}>
      <path fill="#e30a17" d="M0-30000h90000v60000H0z" />
      <path
        fill="#fff"
        d="m41750 0 13568-4408-8386 11541V-7133l8386 11541zm925 8021a15000 15000 0 1 1 0-16042 12000 12000 0 1 0 0 16042z"
      />
    </svg>
  );
}

export function BritishFlag(props: FlagProps) {
  // Unique per instance: the header and the phone menu can both show this flag.
  const clip = `uk-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
      <clipPath id={clip}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${clip})`} stroke="#c8102e" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}
