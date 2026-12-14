import type { Locale } from "@/i18n/config";
import { ui, WHATSAPP_GREETING } from "@/i18n/ui";
import { getContact } from "@/lib/contact";
import { whatsappHref } from "@/lib/site";
import { FloatingWhatsApp } from "./floating-whatsapp";

/** Persistent WhatsApp shortcut; it steps aside whenever a page's own WhatsApp action is on screen. */
export async function WhatsAppButton({ locale }: { locale: Locale }) {
  const { whatsapp } = await getContact();
  const t = ui(locale);
  return (
    <FloatingWhatsApp
      href={whatsappHref(whatsapp, WHATSAPP_GREETING[locale])}
      label={`${t.whatsappCta} (${t.newTab})`}
    />
  );
}
