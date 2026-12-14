import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { sans } from "@/lib/fonts";
import { CookieNotice } from "./cookie-notice";
import { Footer } from "./footer";
import { Header } from "./header";
import { RouteProgress } from "./route-progress";
import { ScrollReset } from "./scroll-reset";
import { WhatsAppButton } from "./whatsapp-button";

/**
 * The document both root layouts render: one per language, so <html lang> and every piece
 * of chrome come prerendered in the right language.
 */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={sans.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#icerik"
          className="sr-only z-200 rounded-lg bg-paper px-4 py-3 font-semibold text-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {ui(locale).skipToContent}
        </a>
        <RouteProgress />
        <ScrollReset />
        <Header locale={locale} />
        <main id="icerik" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
        <WhatsAppButton locale={locale} />
        <CookieNotice locale={locale} />
        {/* The analytics endpoint exists only on Vercel; elsewhere the script would 404. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
