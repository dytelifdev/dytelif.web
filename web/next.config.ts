import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Pages are prerendered, so a per-request nonce is not possible: Next's inline bootstrap
 * scripts and the inlined stylesheet need 'unsafe-inline'. Script files, frames and
 * requests stay limited to this site and Cloudflare Turnstile; photos may also come from Sanity.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io",
  "font-src 'self'",
  `connect-src 'self' https://challenges.cloudflare.com${isDev ? " ws:" : ""}`,
  "frame-src https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

/** Specialties that used to live under /hizmetler (old slug, new slug). */
const MOVED_SPECIALTIES: [string, string][] = [
  ["yetiskin-beslenme-danismanligi", "yetiskin-beslenmesi"],
  ["kilo-yonetimi", "kilo-yonetimi"],
  ["anne-ve-cocuk-beslenmesi", "okul-cagi-cocuk-beslenmesi"],
  ["gebelik-ve-emzirme-beslenmesi", "gebelik-donemi-beslenmesi"],
  ["ileri-yas-beslenmesi", "ileri-yas-beslenmesi"],
  ["hastaliklarda-beslenme", "hastaliklarda-beslenme"],
  ["diyabette-beslenme", "diyabette-beslenme"],
];

/**
 * Specialties merged into another page on 2026-12-21 (the client's new list of sixteen):
 * breastfeeding joined pregnancy, and mother & child became school-age child nutrition.
 */
const MERGED_SPECIALTIES: [string, string][] = [
  ["/uzmanlik-alanlari/emzirme-donemi-beslenmesi", "/uzmanlik-alanlari/gebelik-donemi-beslenmesi"],
  ["/uzmanlik-alanlari/anne-ve-cocuk-beslenmesi", "/uzmanlik-alanlari/okul-cagi-cocuk-beslenmesi"],
  ["/en/specialties/breastfeeding-nutrition", "/en/specialties/pregnancy-nutrition"],
  ["/en/specialties/mother-and-child-nutrition", "/en/specialties/school-age-child-nutrition"],
];

const REMOVED_POSTS = [
  "lif-tuketimini-artirmanin-kolay-yollari",
  "besin-etiketini-okumanin-kisa-yolu",
  "dengeli-bir-tabak-nasil-kurulur",
  "gun-icinde-su-icmeyi-kolaylastiran-aliskanliklar",
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Vercel restores .next/cache between builds. With Turbopack's build cache on (the Next 16
    // default), the Tailwind loader's output mixed the previous globals.css theme with the new
    // classes: the 2026-11-20 deploy shipped without its ivory/sand/night-green tokens. Every
    // production build now compiles the CSS from scratch.
    turbopackFileSystemCacheForBuild: false,
    // Most visitors arrive once from Instagram or search: the Tailwind sheet ships inside
    // the HTML instead of as a render-blocking request. Measured 2026-11-19: turning it
    // off shrinks the HTML but costs mobile LCP about 1.2 s.
    inlineCss: true,
    // Two root layouts (Turkish at /, English at /en) cannot share a not-found page.
    globalNotFound: true,
  },
  poweredByHeader: false,
  images: {
    // Local photos (public/photo) use the Next.js optimizer; Sanity assets pass
    // their own CDN loader per image (components/cdn-image.tsx).
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    // The defaults plus 480, so ~25rem cards don't jump to the 640 device size.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 480],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      ...MOVED_SPECIALTIES.map(([from, to]) => ({
        source: `/hizmetler/${from}`,
        destination: `/uzmanlik-alanlari/${to}`,
        permanent: true,
      })),
      ...MERGED_SPECIALTIES.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Pages removed at the client's request.
      ...["/urunler", "/galeri", "/duyurular", "/duyurular/:slug"].map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
      // Launch sample posts, replaced by the client's own articles (2026-12-21).
      ...REMOVED_POSTS.map((slug) => ({ source: `/blog/${slug}`, destination: "/blog", permanent: true })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
