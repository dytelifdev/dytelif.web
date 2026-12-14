import { Figtree } from "next/font/google";

// One upright sans for the whole site; latin-ext carries the Turkish letters.
// Shared by both root layouts and the global 404 page.
export const sans = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
  display: "swap",
});
