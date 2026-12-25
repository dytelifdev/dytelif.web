import { Resend } from "resend";
import { offeringTitleTr, type OfferingContent } from "@/content/offerings";
import type { Locale } from "@/i18n/config";
import {
  ANY_SERVICE,
  ANY_SERVICE_LABEL,
  inquirySchema,
  NOT_SURE_LABEL,
  NOT_SURE_SPECIALTY,
  PREFERRED_CHANNELS,
  type Inquiry,
} from "@/lib/inquiry";
import { readBody } from "@/lib/read-body";
import { getOfferingContent } from "@/sanity/fetch";

const MAX_BODY_BYTES = 12_000;
const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
/** A token counts only when it was made on this site, by this site's forms (components/forms/turnstile.tsx). */
const TURNSTILE_HOSTNAMES = ["dytelifsudeozkan.com", "www.dytelifsudeozkan.com"];
const TURNSTILE_ACTION = "contact";
const isProduction = process.env.NODE_ENV === "production";

/** Answers in the language of the page the form was sent from. */
const REPLIES = {
  tr: {
    tooLong: "Mesaj çok uzun.",
    unreadable: "Form verisi okunamadı.",
    invalid: "Lütfen formdaki işaretli alanları kontrol edin.",
    received: "Mesajınız alındı.",
    unconfigured: "Form şu anda yapılandırılıyor. Lütfen WhatsApp'tan yazın.",
    checkFailed: "Güvenlik doğrulaması tamamlanamadı. Sayfayı yenileyip tekrar deneyin.",
    checkError: "Güvenlik doğrulamasına ulaşılamadı. Biraz sonra tekrar deneyin.",
    sendError: "Mesaj şu anda iletilemedi. Lütfen biraz sonra tekrar deneyin ya da WhatsApp'tan yazın.",
    sent: "Mesajınız iletildi. En kısa sürede size dönüş yapılacak.",
  },
  en: {
    tooLong: "The message is too long.",
    unreadable: "The form data couldn't be read.",
    invalid: "Please check the highlighted fields in the form.",
    received: "Your message has been received.",
    unconfigured: "The form is being set up right now. Please message me on WhatsApp.",
    checkFailed: "The security check couldn't be completed. Refresh the page and try again.",
    checkError: "The security check couldn't be reached. Please try again shortly.",
    sendError: "The message couldn't be delivered right now. Please try again shortly or message me on WhatsApp.",
    sent: "Your message has been sent. You'll hear back as soon as possible.",
  },
} as const satisfies Record<Locale, Record<string, string>>;

function reply(status: number, message: string) {
  return Response.json({ ok: status < 300, message }, { status });
}

/** The chosen offering in Turkish; older free-text values pass through unchanged. */
function offeringLabel(value: string, content: OfferingContent | null) {
  if (value === NOT_SURE_SPECIALTY) return NOT_SURE_LABEL.tr;
  if (value === ANY_SERVICE) return ANY_SERVICE_LABEL.tr;
  return offeringTitleTr(value, content) ?? value;
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

/** Header-safe single line: no CR/LF, no control characters, bounded length. */
function oneLine(value: string, max = 80) {
  return value
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .trim()
    .slice(0, max);
}

async function verifyTurnstile(token: string, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Never skip bot protection in production; allow local development without keys.
    return isProduction ? "unconfigured" : "ok";
  }
  if (!token) return "failed";
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  try {
    const res = await fetch(SITEVERIFY_URL, { method: "POST", body: form, signal: AbortSignal.timeout(8000) });
    const data = (await res.json()) as { success?: boolean; hostname?: string; action?: string };
    if (!data.success || !TURNSTILE_HOSTNAMES.includes(data.hostname ?? "") || data.action !== TURNSTILE_ACTION) {
      return "failed";
    }
    return "ok";
  } catch {
    return "error";
  }
}

/** `content`: Studio's pages, so a page added there is named by its title in the e-mail. */
function composeEmail(data: Inquiry, locale: Locale, content: OfferingContent | null) {
  const rows: [string, string][] = [
    ["Ad soyad", data.name],
    ["E-posta", data.email || "-"],
    ["Telefon", data.phone || "-"],
  ];
  if (locale === "en") rows.push(["Dil", "İngilizce sayfadan gönderildi"]);
  if (data.kind === "appointment") {
    rows.push(
      ["Talep edilen danışmanlık", offeringLabel(data.specialty, content)],
      ["Talep edilen hizmet", offeringLabel(data.service, content)],
      ["Dönüş tercihi", PREFERRED_CHANNELS[data.preferredChannel]],
    );
  }
  const heading = data.kind === "appointment" ? "Yeni randevu talebi" : "Yeni iletişim mesajı";
  const message = data.message || "-";

  const text = [
    heading,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Mesaj:",
    message,
    "",
    "Bu e-posta web sitesindeki formdan gönderildi. Randevu otomatik oluşturulmaz; lütfen kişiye dönüş yapın.",
  ].join("\n");

  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#202B24">
<h2 style="font-size:18px;margin:0 0 12px">${heading}</h2>
<table style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#5b6a60">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:16px 0 4px;color:#5b6a60">Mesaj</p>
<p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p>
<p style="margin:20px 0 0;font-size:13px;color:#5b6a60">Bu e-posta web sitesindeki formdan gönderildi. Randevu otomatik oluşturulmaz; lütfen kişiye dönüş yapın.</p>
</div>`;

  const subject = oneLine(
    `${locale === "en" ? "[EN] " : ""}${data.kind === "appointment" ? "Randevu talebi" : "İletişim"}: ${data.name}`,
  );
  return { subject, text, html };
}

export async function POST(request: Request) {
  // Before the body is read the language is unknown; Turkish is the site's own.
  let body: Record<string, unknown>;
  try {
    const raw = await readBody(request, MAX_BODY_BYTES);
    if (raw === null) return reply(413, REPLIES.tr.tooLong);
    body = JSON.parse(raw);
  } catch {
    return reply(400, REPLIES.tr.unreadable);
  }

  const locale: Locale = body?.locale === "en" ? "en" : "tr";
  const t = REPLIES[locale];

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) return reply(400, t.invalid);
  const data = parsed.data;

  // Honeypot filled: answer like a success so bots learn nothing.
  if (data.website) return reply(200, t.received);

  const ip =
    request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
  const token = typeof body.turnstileToken === "string" ? body.turnstileToken.slice(0, 2048) : "";
  const verdict = await verifyTurnstile(token, ip);
  if (verdict === "unconfigured") return reply(503, t.unconfigured);
  if (verdict === "failed") return reply(403, t.checkFailed);
  if (verdict === "error") return reply(502, t.checkError);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    console.error(
      "[contact] e-posta gönderimi yapılandırılmamış (RESEND_API_KEY / RESEND_FROM_EMAIL / CONTACT_TO_EMAIL)",
    );
    return reply(503, t.unconfigured);
  }

  // A Sanity outage must not stop the e-mail: the page id then stands in for its title.
  const content = data.kind === "appointment" ? await getOfferingContent().catch(() => null) : null;
  const { subject, text, html } = composeEmail(data, locale, content);
  const { error } = await new Resend(apiKey).emails.send({
    from: `Web sitesi formu <${from}>`,
    to: [to],
    replyTo: data.email || undefined,
    subject,
    text,
    html,
  });

  if (error) {
    // Log the provider's error class only; never the visitor's data.
    console.error("[contact] Resend hatası:", error.name);
    return reply(502, t.sendError);
  }

  return reply(200, t.sent);
}
