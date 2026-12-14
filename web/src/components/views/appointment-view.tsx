import { CheckIcon } from "lucide-react";
import { AppointmentForm, type ServiceOption } from "@/components/forms/appointment-form";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { PageHero } from "@/components/site/page-hero";
import { Container, Section } from "@/components/site/section";
import { TermRows } from "@/components/site/term-rows";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { APPOINTMENT_STEPS, VISIT_PREP } from "@/content/general";
import { loadOfferings } from "@/lib/offerings";
import type { Locale } from "@/i18n/config";
import { pagePath, type OfferingKind } from "@/i18n/routes";
import { ui, WHATSAPP_GREETING } from "@/i18n/ui";
import { getContact } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { whatsappHref } from "@/lib/site";

const COPY = {
  tr: {
    title: "Randevu talebi",
    description:
      "Yüz yüze (Nilüfer, Bursa) ya da online beslenme danışmanlığı için randevu talebi gönderin; size dönüş yapılarak uygun zaman birlikte belirlenir.",
    lead: "Bu form bir talep formudur; gönderdiğinizde randevu henüz kesinleşmez. Size dönüp uygun zamanı birlikte belirlediğimizde kesinleşir.",
    formSection: "Randevu talep formu",
    form: "Talep formu",
    steps: "Nasıl ilerler?",
    chat: "Yazışmayı mı tercih edersiniz?",
    chatText: "Form yerine WhatsApp'tan da yazabilirsiniz.",
    doktorTakvimi: "DoktorTakvimi üzerinden randevu",
    prep: "Ön görüşmeye hazırlık",
    prepLead: "Görüşmeyi verimli kılmak için yanınızda olsun. Hiçbiri zorunlu değil; olmayanı birlikte tamamlarız.",
  },
  en: {
    title: "Appointment request",
    description:
      "Send a request for nutrition counselling in person (Nilüfer, Bursa) or online; I'll get back to you and we'll find a time together.",
    lead: "This form is a request: sending it doesn't confirm an appointment yet. It's confirmed once I get back to you and we agree on a time.",
    formSection: "Appointment request form",
    form: "Request form",
    steps: "What happens next?",
    chat: "Prefer to message?",
    chatText: "Instead of the form, you can also write on WhatsApp.",
    doktorTakvimi: "Book via DoktorTakvimi",
    prep: "Preparing for the first consultation",
    prepLead:
      "Bring these along to make the most of the session. None is required; we'll fill in anything missing together.",
  },
} as const;

async function options(locale: Locale, kind: OfferingKind): Promise<ServiceOption[]> {
  return (await loadOfferings(locale, kind)).map((o) => ({ value: o.id, label: o.title }));
}

export function appointmentMetadata(locale: Locale) {
  const t = COPY[locale];
  return pageMetadata("appointment", locale, { title: t.title, description: t.description });
}

export async function AppointmentView({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [contact, specialties, services] = await Promise.all([
    getContact(),
    options(locale, "specialty"),
    options(locale, "service"),
  ]);

  return (
    <>
      <PageHero
        locale={locale}
        title={t.title}
        lead={t.lead}
        crumbs={[{ href: pagePath("appointment", locale), label: t.title }]}
      />
      <Section tone="sand" aria-label={t.formSection} className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <div className="rounded-2xl bg-paper p-6 shadow-card sm:p-10">
            <h2 className="mb-8 text-2xl font-bold sm:text-3xl">{t.form}</h2>
            <AppointmentForm locale={locale} specialties={specialties} services={services} />
          </div>
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-paper p-6 shadow-card sm:p-7">
              <h2 className="text-xl font-bold">{t.steps}</h2>
              <ol className="mt-5 grid gap-5">
                {APPOINTMENT_STEPS[locale].map((step, i) => (
                  <li key={step.term} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="tabular grid size-9 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-bold">{step.term}</h3>
                      <p className="mt-0.5 text-[0.9375rem] text-ink-soft">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div data-wa-cta className="rounded-2xl bg-paper p-6 shadow-card sm:p-7">
              <h2 className="text-xl font-bold">{t.chat}</h2>
              <p className="mt-2 text-ink-soft">{t.chatText}</p>
              <div className="mt-5 grid gap-3">
                <Button asChild>
                  <a
                    href={whatsappHref(contact.whatsapp, WHATSAPP_GREETING[locale])}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon /> {ui(locale).whatsappCta}
                  </a>
                </Button>
                {contact.doktorTakvimiUrl ? (
                  <Button asChild variant="outline">
                    <a href={contact.doktorTakvimiUrl} target="_blank" rel="noopener noreferrer">
                      {t.doktorTakvimi}
                    </a>
                  </Button>
                ) : null}
              </div>
            </div>
          </aside>
        </Container>
      </Section>
      <Section tone="ivory" aria-labelledby="hazirlik" className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2 id="hazirlik" className="text-headline font-bold">
              {t.prep}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t.prepLead}</p>
          </div>
          <TermRows
            items={VISIT_PREP[locale].map(({ term, detail }) => ({
              key: term,
              term: (
                <span className="flex items-start gap-2.5">
                  <CheckIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-brass-ink" strokeWidth={2} />
                  {term}
                </span>
              ),
              detail,
            }))}
          />
        </Container>
      </Section>
      <Toaster />
    </>
  );
}
