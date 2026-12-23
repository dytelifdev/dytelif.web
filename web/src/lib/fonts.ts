import localFont from "next/font/local";

// One upright sans for the whole site, self-hosted so dev and build never need to reach
// Google Fonts. The file is the full Figtree variable font (latin + latin-ext, every
// Turkish letter), weights 300–900. Licence: ../fonts/OFL.txt.
// Shared by both root layouts and the global 404 page.
export const sans = localFont({
  src: [{ path: "../fonts/figtree-variable.woff2", weight: "300 900", style: "normal" }],
  variable: "--font-figtree",
  display: "swap",
});
