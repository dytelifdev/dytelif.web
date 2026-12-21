"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Locale } from "@/i18n/config";

const COPY = {
  tr: {
    title: "Beden kitle indeksinizi hesaplayın",
    lead: "Boy ve kilo bilgilerinizi girerek yaklaşık BMI değerinizi görebilirsiniz.",
    height: "Boy",
    weight: "Kilo",
    heightUnit: "cm",
    weightUnit: "kg",
    calculate: "Hesapla",
    result: "Yaklaşık BMI değeriniz",
    interpretBefore: "BMI sonucunuzun yorumlanması için ",
    interpretLink: "görüşme talep edebilirsiniz",
    interpretAfter: ".",
    error: "Lütfen geçerli bir boy ve kilo girin.",
    note: "BMI tek başına vücut kompozisyonunu göstermez. Yağ, kas ve su dağılımınızı öğrenmek için profesyonel ölçüm gerekir.",
    book: "Ölçüm randevusu alın",
  },
  en: {
    title: "Calculate your body mass index",
    lead: "Enter your height and weight to see your approximate BMI.",
    height: "Height",
    weight: "Weight",
    heightUnit: "cm",
    weightUnit: "kg",
    calculate: "Calculate",
    result: "Your approximate BMI",
    interpretBefore: "To have your BMI result interpreted, ",
    interpretLink: "you can request a consultation",
    interpretAfter: ".",
    error: "Please enter a valid height and weight.",
    note: "BMI alone does not show body composition. A professional measurement is needed to understand fat, muscle and body-water distribution.",
    book: "Book a measurement",
  },
} as const;

const numberFrom = (value: string) => Number(value.trim().replace(",", "."));

export function BmiCalculator({
  locale,
  appointmentHref,
  consultationHref,
}: {
  locale: Locale;
  appointmentHref: string;
  /** A consultation request, for having the result interpreted. */
  consultationHref: string;
}) {
  const t = COPY[locale];
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [error, setError] = useState(false);

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // "1,70" is a height in metres.
    const entered = numberFrom(height);
    const heightCm = entered < 3 ? entered * 100 : entered;
    const weightKg = numberFrom(weight);
    const value = weightKg / (heightCm / 100) ** 2;
    const valid = heightCm >= 100 && heightCm <= 250 && weightKg >= 25 && weightKg <= 350;
    setError(!valid);
    setBmi(valid ? value : null);
  }

  return (
    <div className="mt-9 rounded-2xl border border-line bg-paper p-5 shadow-card sm:p-6">
      <h2 className="text-xl font-bold text-ink sm:text-2xl">{t.title}</h2>
      <p className="mt-2 text-ink-soft">{t.lead}</p>
      <form onSubmit={calculate} className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          {t.height}
          <span className="relative">
            <Input
              value={height}
              onChange={(event) => setHeight(event.target.value)}
              inputMode="decimal"
              autoComplete="off"
              aria-invalid={error || undefined}
              className="pr-11"
              placeholder="170"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-sm text-ink-soft">
              {t.heightUnit}
            </span>
          </span>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          {t.weight}
          <span className="relative">
            <Input
              value={weight}
              onChange={(event) => setWeight(event.target.value)}
              inputMode="decimal"
              autoComplete="off"
              aria-invalid={error || undefined}
              className="pr-11"
              placeholder="65"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-sm text-ink-soft">
              {t.weightUnit}
            </span>
          </span>
        </label>
        <Button type="submit" className="h-12 sm:px-6">
          {t.calculate}
        </Button>
      </form>
      <div aria-live="polite" className="mt-4 empty:mt-0">
        {error ? <p className="font-semibold text-destructive">{t.error}</p> : null}
        {bmi !== null ? (
          <>
            <p className="text-ink">
              {t.result}:{" "}
              <strong className="tabular text-xl text-brand">
                {bmi.toLocaleString(locale === "tr" ? "tr-TR" : "en-GB", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}
              </strong>
            </p>
            {/* The number alone is not a verdict: the reading is the dietitian's. */}
            <p className="mt-1 text-sm text-ink-soft">
              ({t.interpretBefore}
              <Link
                href={consultationHref}
                className="font-semibold text-brand underline decoration-brass/60 underline-offset-[0.2em] transition-colors hover:decoration-brand"
              >
                {t.interpretLink}
              </Link>
              {t.interpretAfter})
            </p>
          </>
        ) : null}
      </div>
      <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm leading-relaxed text-ink-soft">{t.note}</p>
        <Button asChild variant="outline" className="shrink-0">
          <Link href={appointmentHref}>{t.book}</Link>
        </Button>
      </div>
    </div>
  );
}
