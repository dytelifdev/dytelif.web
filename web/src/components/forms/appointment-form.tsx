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
  ANY_SERVICE,
  ANY_SERVICE_LABEL,
  CHANNEL_OPTIONS,
  inquirySchemas,
  NOT_SURE_LABEL,
  NOT_SURE_SPECIALTY,
  type AppointmentInput,
} from "@/lib/inquiry";
import { formCopy } from "./copy";
import { ConsentLabel, FormFooter, Honeypot, MessageField, RequiredMark, SentNotice, TextField } from "./form-parts";
import { useInquirySubmit } from "./use-inquiry-submit";

const defaults: AppointmentInput = {
  kind: "appointment",
  name: "",
  email: "",
  phone: "",
  specialty: "",
  service: "",
  preferredChannel: "whatsapp",
  message: "",
  consent: false,
  website: "",
};

type AppointmentOutput = z.output<ReturnType<typeof inquirySchemas>["appointment"]>;

/** One select option: the offering id as value, its title in the page's language as label. */
export type ServiceOption = { value: string; label: string };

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

/** A required select; `group` names the list inside the menu. */
function OptionSelect({
  id,
  label,
  placeholder,
  group,
  options,
  value,
  onChange,
  onBlur,
  error,
}: {
  id: string;
  label: string;
  placeholder: string;
  group?: string;
  options: ServiceOption[];
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: { message?: string };
}) {
  const items = options.map((option) => (
    <SelectItem key={option.value} value={option.value}>
      {option.label}
    </SelectItem>
  ));
  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>
        {label}
        <RequiredMark />
      </FieldLabel>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} aria-required className="w-full" aria-invalid={!!error} onBlur={onBlur}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {group ? (
            <SelectGroup>
              <SelectLabel>{group}</SelectLabel>
              {items}
            </SelectGroup>
          ) : (
            items
          )}
        </SelectContent>
      </Select>
      <FieldError errors={[error]} />
    </Field>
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

  // A specialty or service page links here with ?hizmet=<id> (or ?service=<id>); preselect it
  // in its own select.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("hizmet") ?? params.get("service");
    if (!requested) return;
    if (specialties.some((option) => option.value === requested)) form.setValue("specialty", requested);
    else if (services.some((option) => option.value === requested)) form.setValue("service", requested);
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
            error={errors.email}
            registration={form.register("email")}
          />
        </div>
        <Controller
          control={form.control}
          name="specialty"
          render={({ field, fieldState }) => (
            <OptionSelect
              id="appt-specialty"
              label={t.specialty}
              placeholder={t.specialtyPlaceholder}
              group={t.specialtyGroup}
              options={[...specialties, { value: NOT_SURE_SPECIALTY, label: NOT_SURE_LABEL[locale] }]}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error}
            />
          )}
        />
        <Controller
          control={form.control}
          name="service"
          render={({ field, fieldState }) => (
            <OptionSelect
              id="appt-service"
              label={t.service}
              placeholder={t.servicePlaceholder}
              options={[...services, { value: ANY_SERVICE, label: ANY_SERVICE_LABEL[locale] }]}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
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
