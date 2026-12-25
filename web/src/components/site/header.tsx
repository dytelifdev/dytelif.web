import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Link from "next/link";
import { Lockup } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { pagePath } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import { getContact, telHref } from "@/lib/contact";
import { mainNav } from "@/lib/navigation";
import { addedOfferingPaths } from "@/lib/offerings";
import { AlternatePathsProvider } from "./alternate-paths";
import { HomeLink } from "./home-link";
import { LanguageSwitch } from "./language-switch";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";
import { Container } from "./section";
import { SocialLinks } from "./social-links";

const barLink =
  "inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-white/90 transition-colors hover:bg-white/12 hover:text-white";

export async function Header({ locale }: { locale: Locale }) {
  const [contact, items, added] = await Promise.all([getContact(), mainNav(locale), addedOfferingPaths()]);
  const t = ui(locale);

  return (
    <>
      {/* Contact strip: social accounts and where she works on the left, how to reach her on
          the right. Phones skip it: the number is in the menu and on the floating WhatsApp button. */}
      <div data-tone="dark" className="hidden bg-deep text-sm md:block">
        <Container className="flex h-11 items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            <SocialLinks socials={contact.socials} locale={locale} variant="bare" className="-ml-3" />
            <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className={barLink}>
              <MapPinIcon aria-hidden="true" className="size-4 shrink-0" />
              {contact.location}
            </a>
          </div>
          <ul className="ml-auto flex items-center gap-1 sm:gap-3">
            <li>
              <a href={`mailto:${contact.email}`} className={barLink}>
                <MailIcon aria-hidden="true" className="size-4" />
                {contact.email}
              </a>
            </li>
            <li>
              <a href={telHref(contact.phoneDisplay)} className={`${barLink} tabular -mr-2 font-semibold`}>
                <PhoneIcon aria-hidden="true" className="size-4" />
                {contact.phoneDisplay}
              </a>
            </li>
          </ul>
        </Container>
      </div>

      <AlternatePathsProvider paths={added}>
        <header className="sticky top-0 z-40 border-b border-line bg-ivory">
          <Container className="flex h-18 items-center justify-between gap-4 xl:h-20 xl:gap-6">
            <HomeLink
              href={pagePath("home", locale)}
              className="-my-2 shrink-0 rounded-md py-2 text-logo-green"
              aria-label={t.homeAria}
            >
              <Lockup label="" className="h-8 sm:h-9 xl:h-10" />
            </HomeLink>
            <NavLinks items={items} locale={locale} className="hidden xl:block" />
            <div className="flex items-center gap-1.5 sm:gap-2">
              <LanguageSwitch locale={locale} />
              <Button asChild size="sm" className="hidden sm:inline-flex">
                <Link href={pagePath("appointment", locale)}>{t.book}</Link>
              </Button>
              <MobileNav items={items} contact={contact} locale={locale} />
            </div>
          </Container>
        </header>
      </AlternatePathsProvider>
    </>
  );
}
