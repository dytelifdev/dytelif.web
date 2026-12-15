import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

/** Specialties that used to live under /hizmetler (old slug, new slug); two slugs changed. */
const MOVED_SPECIALTIES: [string, string][] = [
  ["yetiskin-beslenme-danismanligi", "yetiskin-beslenmesi"],
  ["kilo-yonetimi", "kilo-yonetimi"],
  ["anne-ve-cocuk-beslenmesi", "anne-ve-cocuk-beslenmesi"],
  ["gebelik-ve-emzirme-beslenmesi", "gebelik-donemi-beslenmesi"],
  ["ileri-yas-beslenmesi", "ileri-yas-beslenmesi"],
  ["hastaliklarda-beslenme", "hastaliklarda-beslenme"],
  ["diyabette-beslenme", "diyabette-beslenme"],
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
      // Pages removed at the client's request.
      ...["/urunler", "/galeri", "/duyurular", "/duyurular/:slug"].map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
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
