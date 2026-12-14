import { z } from "zod";
import type { Locale, Localized } from "@/i18n/config";

/**
 * One schema, validated in the browser (React Hook Form) and again on the server.
 * Only contact data and a short message are collected: no health history,
 * diagnosis or body measurements. The browser shows the messages in the page's
 * language; the server only needs the Turkish schema, since it answers with a
 * single general message.
 */
const PHONE = /^[+()\d\s-]{7,20}$/;

const MESSAGES = {
  tr: {
    emailRequired: "E-posta adresinizi yazın.",
    emailLong: "E-posta adresi çok uzun.",
    emailInvalid: "Geçerli bir e-posta adresi yazın.",
    phoneRequired: "Telefon numaranızı yazın.",
    phoneLong: "Telefon numarası çok uzun.",
    phoneInvalid: "Telefon numaranızı alan koduyla, rakamlarla yazın (ör. 0533 000 00 00).",
    nameShort: "Adınızı ve soyadınızı yazın.",
    nameLong: "Ad soyad en fazla 80 karakter olabilir.",
    consent: "Gönderebilmek için onay kutusunu işaretleyin.",
    messageShort: "Mesajınız en az 10 karakter olmalı.",
    messageLong: "Mesaj en fazla 1500 karakter olabilir.",
    service: "Bir hizmet seçin.",
    format: "Görüşme şeklini seçin.",
    channel: "Size nasıl dönelim?",
    noteLong: "Not en fazla 800 karakter olabilir.",
  },
  en: {
    emailRequired: "Enter your email address.",
    emailLong: "The email address is too long.",
    emailInvalid: "Enter a valid email address.",
    phoneRequired: "Enter your phone number.",
    phoneLong: "The phone number is too long.",
    phoneInvalid: "Enter your phone number in digits, with the area or country code (e.g. +90 533 000 00 00).",
    nameShort: "Enter your first and last name.",
    nameLong: "Your name can be at most 80 characters.",
    consent: "Tick the box to send the form.",
    messageShort: "Your message needs at least 10 characters.",
    messageLong: "Your message can be at most 1500 characters.",
    service: "Choose a specialty or service.",
    format: "Choose how you would like to meet.",
    channel: "How should I get back to you?",
    noteLong: "The note can be at most 800 characters.",
  },
} as const satisfies Localized<Record<string, string>>;

function buildSchemas(locale: Locale) {
  const m = MESSAGES[locale];

  // Name, phone and e-mail are all required, so she can reply on whichever channel suits.
  const email = z
    .string()
    .trim()
    .min(1, m.emailRequired)
    .max(120, m.emailLong)
    .refine((v) => z.email().safeParse(v).success, m.emailInvalid);

  const phone = z
    .string()
    .trim()
    .min(1, m.phoneRequired)
    .max(20, m.phoneLong)
    .refine((v) => PHONE.test(v) && v.replace(/\D/g, "").length >= 10, m.phoneInvalid);

  const shared = {
    name: z.string().trim().min(2, m.nameShort).max(80, m.nameLong),
    email,
    phone,
    consent: z.boolean().refine((v) => v, m.consent),
    /** Honeypot: real visitors never see or fill this field. */
    website: z.string().max(200),
  };

  const contact = z.object({
    kind: z.literal("contact"),
    ...shared,
    message: z.string().trim().min(10, m.messageShort).max(1500, m.messageLong),
  });

  const appointment = z.object({
    kind: z.literal("appointment"),
    ...shared,
    /** An offering id (its Turkish slug), NOT_SURE_SERVICE, or an older free-text title. */
    service: z.string().trim().min(1, m.service).max(100),
    format: z.enum(["yuz-yuze", "online", "farketmez"], { error: m.format }),
    preferredChannel: z.enum(["whatsapp", "telefon", "eposta"], { error: m.channel }),
    message: z.string().trim().max(800, m.noteLong),
  });

  return { contact, appointment };
}

const SCHEMAS: Localized<ReturnType<typeof buildSchemas>> = { tr: buildSchemas("tr"), en: buildSchemas("en") };

/** The form schemas with messages in the page's language. */
export function inquirySchemas(locale: Locale) {
  return SCHEMAS[locale];
}

export const contactSchema = SCHEMAS.tr.contact;
export const appointmentSchema = SCHEMAS.tr.appointment;
export const inquirySchema = z.discriminatedUnion("kind", [contactSchema, appointmentSchema]);

export type ContactInput = z.input<typeof contactSchema>;
export type AppointmentInput = z.input<typeof appointmentSchema>;
export type Inquiry = z.output<typeof inquirySchema>;
export type MeetingFormat = AppointmentInput["format"];
export type ReplyChannel = AppointmentInput["preferredChannel"];

export const FORMAT_OPTIONS: Localized<Record<MeetingFormat, string>> = {
  tr: { "yuz-yuze": "Yüz yüze (Nilüfer, Bursa)", online: "Online", farketmez: "Fark etmez" },
  en: { "yuz-yuze": "In person (Nilüfer, Bursa)", online: "Online", farketmez: "No preference" },
};

export const CHANNEL_OPTIONS: Localized<Record<ReplyChannel, string>> = {
  tr: { whatsapp: "WhatsApp", telefon: "Telefon", eposta: "E-posta" },
  en: { whatsapp: "WhatsApp", telefon: "Phone", eposta: "Email" },
};

/** Turkish labels, for the e-mail the dietitian reads. */
export const FORMAT_LABELS = FORMAT_OPTIONS.tr;
export const PREFERRED_CHANNELS = CHANNEL_OPTIONS.tr;

/** Select value for a visitor who has not chosen yet. */
export const NOT_SURE_SERVICE = "karar-vermedim";
export const NOT_SURE_LABEL: Localized<string> = { tr: "Henüz karar vermedim", en: "I haven't decided yet" };
