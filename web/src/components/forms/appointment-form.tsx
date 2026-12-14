"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import type { z } from "zod";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Locale } from "@/i18n/config";
import {
  CHANNEL_OPTIONS,
  FORMAT_OPTIONS,
  inquirySchemas,
  NOT_SURE_LABEL,
  NOT_SURE_SERVICE,
  type AppointmentInput,
  type MeetingFormat,
} from "@/lib/inquiry";
import { formCopy } from "./copy";
import { ConsentLabel, FormFooter, Honeypot, MessageField, RequiredMark, SentNotice, TextField } from "./form-parts";
import { useInquirySubmit } from "./use-inquiry-submit";

const defaults: AppointmentInput = {
  kind: "appointment",
  name: "",
  email: "",
  phone: "",
  service: "",
  format: "farketmez",
  preferredChannel: "whatsapp",
  message: "",
  consent: false,
  website: "",
};

type AppointmentOutput = z.output<ReturnType<typeof inquirySchemas>["appointment"]>;

/** One select option: the offering id as value, its title in the page's language as label. */
export type ServiceOption = { value: string; label: string };

/** A service that already says how you meet fills in the format as well. */
const FORMAT_FOR: Record<string, MeetingFormat> = {
  "yuz-yuze-danismanlik": "yuz-yuze",
  "online-beslenme-danismanligi": "online",
};

function Choices<T extends string>({
  id,
  legend,
  options,
  value,
  onChange,
  error,
}: {
  id: string;
  legend: string;
  options: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
  error?: { message?: string };
}) {
  return (
    <FieldSet data-invalid={!!error}>
      <FieldLegend variant="label">{legend}</FieldLegend>
      <RadioGroup value={value} onValueChange={(v) => onChange(v as T)} className="flex flex-wrap gap-x-6 gap-y-1">
        {(Object.entries(options) as [T, string][]).map(([key, label]) => (
          <Field key={key} orientation="horizontal" className="w-auto">
            <RadioGroupItem value={key} id={`${id}-${key}`} />
            <FieldLabel htmlFor={`${id}-${key}`} className="min-h-11 font-normal">
              {label}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
      <FieldError errors={[error]} />
    </FieldSet>
  );
}

/** Appointment *request*: emails the dietitian, who confirms a time personally. */
export function AppointmentForm({
  locale,
  specialties,
  services,
}: {
  locale: Locale;
  specialties: ServiceOption[];
  services: ServiceOption[];
}) {
  const t = formCopy(locale);
  const { submit, sent, setSent, setToken, resetKey, turnstileSiteKey, formUnavailable } = useInquirySubmit(locale);
  const form = useForm<AppointmentInput, unknown, AppointmentOutput>({
    resolver: zodResolver(inquirySchemas(locale).appointment),
    defaultValues: defaults,
    mode: "onTouched",
  });
  const { errors, isSubmitting } = form.formState;

  // A specialty or service page links here with ?hizmet=<id> (or ?service=<id>); preselect it.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("hizmet") ?? params.get("service");
    if (!requested || ![...specialties, ...services].some((option) => option.value === requested)) return;
    form.setValue("service", requested);
    const format = FORMAT_FOR[requested];
    if (format) form.setValue("format", format);
  }, [form, specialties, services]);

  if (sent) {
    return (
      <SentNotice
        locale={locale}
        title={t.appointmentSentTitle}
        body={t.appointmentSentBody}
        onReset={() => setSent(false)}
      />
    );
  }

  const groups = [
    { label: t.specialtiesGroup, options: specialties },
    { label: t.servicesGroup, options: services },
    { label: t.otherGroup, options: [{ value: NOT_SURE_SERVICE, label: NOT_SURE_LABEL[locale] }] },
  ];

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
          id="appt-name"
          label={t.name}
          required
          maxLength={80}
          autoComplete="name"
          error={errors.name}
          registration={form.register("name")}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="appt-phone"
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
          <TextField
            id="appt-email"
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
        </div>
        <Controller
          control={form.control}
          name="service"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="appt-service">
                {t.service}
                <RequiredMark />
              </FieldLabel>
              <Select
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  const format = FORMAT_FOR[value];
                  if (format) form.setValue("format", format);
                }}
              >
                <SelectTrigger
                  id="appt-service"
                  aria-required
                  className="w-full"
                  aria-invalid={fieldState.invalid}
                  onBlur={field.onBlur}
                >
                  <SelectValue placeholder={t.servicePlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  {groups.map((group) =>
                    group.options.length > 0 ? (
                      <SelectGroup key={group.label}>
                        <SelectLabel>{group.label}</SelectLabel>
                        {group.options.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ) : null,
                  )}
                </SelectContent>
              </Select>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="format"
          render={({ field, fieldState }) => (
            <Choices
              id="appt-format"
              legend={t.format}
              options={FORMAT_OPTIONS[locale]}
              value={field.value}
              onChange={field.onChange}
              error={fieldState.error}
            />
          )}
        />
        <Controller
          control={form.control}
          name="preferredChannel"
          render={({ field, fieldState }) => (
            <Choices
              id="appt-channel"
              legend={t.channel}
              options={CHANNEL_OPTIONS[locale]}
              value={field.value}
              onChange={field.onChange}
              error={fieldState.error}
            />
          )}
        />
        <MessageField
          id="appt-message"
          label={t.note}
          hint={t.noteHint}
          maxLength={800}
          rows={3}
          error={errors.message}
          registration={form.register("message")}
        />
        <Controller
          control={form.control}
          name="consent"
          render={({ field, fieldState }) => (
            <Field orientation="horizontal" data-invalid={fieldState.invalid}>
              <Checkbox
                id="appt-consent"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
              />
              <div className="grid gap-1.5">
                <FieldLabel htmlFor="appt-consent" className="leading-snug font-normal">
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
          {t.sendRequest}
        </FormFooter>
      </FieldGroup>
    </form>
  );
}
