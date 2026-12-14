"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import type { Locale } from "@/i18n/config";
import type { Inquiry } from "@/lib/inquiry";
import { formCopy } from "./copy";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
/** Production refuses to send without bot protection; development may run without keys. */
const formUnavailable = !turnstileSiteKey && process.env.NODE_ENV === "production";

/** Shared submit flow for both forms: bot check, POST, honest result, fresh token. */
export function useInquirySubmit(locale: Locale) {
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [sent, setSent] = useState(false);

  const refreshToken = useCallback(() => {
    setToken("");
    setResetKey((k) => k + 1);
  }, []);

  const submit = useCallback(
    async (values: Inquiry) => {
      if (turnstileSiteKey && !token) {
        toast.error(formCopy(locale).waitForCheck);
        return false;
      }
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ...values, locale, turnstileToken: token }),
        });
        const data = (await res.json().catch(() => ({}))) as { message?: string };
        refreshToken();
        if (!res.ok) {
          toast.error(data.message || formCopy(locale).sendFailed);
          return false;
        }
        toast.success(data.message || formCopy(locale).sent);
        setSent(true);
        return true;
      } catch {
        refreshToken();
        toast.error(formCopy(locale).offline);
        return false;
      }
    },
    [token, refreshToken, locale],
  );

  return { submit, sent, setSent, setToken, resetKey, turnstileSiteKey, formUnavailable };
}
