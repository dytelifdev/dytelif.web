"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import type { z } from "zod";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import type { Locale } from "@/i18n/config";
import { inquirySchemas, type ContactInput } from "@/lib/inquiry";
import { formCopy } from "./copy";
import { ConsentLabel, FormFooter, Honeypot, MessageField, SentNotice, TextField } from "./form-parts";
import { useInquirySubmit } from "./use-inquiry-submit";

const defaults: ContactInput = {
  kind: "contact",
  name: "",
  email: "",
  phone: "",
  message: "",
  consent: false,
  website: "",
};

type ContactOutput = z.output<ReturnType<typeof inquirySchemas>["contact"]>;

export function ContactForm({ locale }: { locale: Locale }) {
  const t = formCopy(locale);
  const { submit, sent, setSent, setToken, resetKey, turnstileSiteKey, formUnavailable } = useInquirySubmit(locale);
  const form = useForm<ContactInput, unknown, ContactOutput>({
    resolver: zodResolver(inquirySchemas(locale).contact),
    defaultValues: defaults,
    mode: "onTouched",
  });
  const { errors, isSubmitting } = form.formState;

  if (sent) {
    return (
      <SentNotice locale={locale} title={t.contactSentTitle} body={t.contactSentBody} onReset={() => setSent(false)} />
    );
  }

  return (
    <form
      noValidate
      className="relative"
      onSubmit={form.handleSubmit(async (values) => {
        if (await submit(values)) form.reset(defaults);
      })}
    >
      <FieldGroup>
        <TextField
          id="contact-name"
          label={t.name}
          required
          maxLength={80}
          autoComplete="name"
          error={errors.name}
          registration={form.register("name")}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="contact-email"
            label={t.email}
            required
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={120}
            placeholder={t.emailPlaceholder}
            error={errors.email}
            registration={form.register("email")}
          />
          <TextField
            id="contact-phone"
            label={t.phone}
            required
            phone
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={17}
            placeholder={t.phonePlaceholder}
            error={errors.phone}
            registration={form.register("phone")}
          />
        </div>
        <MessageField
          id="contact-message"
          label={t.message}
          required
          maxLength={1500}
          error={errors.message}
          registration={form.register("message")}
        />
        <Controller
          control={form.control}
          name="consent"
          render={({ field, fieldState }) => (
            <Field orientation="horizontal" data-invalid={fieldState.invalid}>
              <Checkbox
                id="contact-consent"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
              />
              <div className="grid gap-1.5">
                <FieldLabel htmlFor="contact-consent" className="leading-snug font-normal">
                  <ConsentLabel locale={locale} />
                </FieldLabel>
                <FieldError errors={[fieldState.error]} />
              </div>
            </Field>
          )}
        />
        <Honeypot registration={form.register("website")} locale={locale} />
        <FormFooter
          locale={locale}
          siteKey={turnstileSiteKey}
          onToken={setToken}
          resetKey={resetKey}
          submitting={isSubmitting}
          unavailable={formUnavailable}
        >
          {t.sendMessage}
        </FormFooter>
      </FieldGroup>
    </form>
  );
}
