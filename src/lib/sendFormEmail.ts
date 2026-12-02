export const RECIPIENT_EMAIL = "tpdclearing@gmail.com";

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

export interface FormEmailPayload {
  subject: string;
  source: string;
  replyTo?: string;
  fields: Record<string, string | undefined>;
}

export interface FormEmailResult {
  ok: boolean;
  error?: string;
}

export async function sendFormEmail({
  subject,
  source,
  replyTo,
  fields,
}: FormEmailPayload): Promise<FormEmailResult> {
  try {
    const cleanedFields: Record<string, string> = {};
    for (const [key, value] of Object.entries(fields)) {
      if (value && value.trim()) {
        cleanedFields[key] = value.trim();
      }
    }

    const body: Record<string, string> = {
      _subject: subject,
      _template: "table",
      _captcha: "false",
      _honey: "",
      Source: source,
      ...cleanedFields,
    };

    if (replyTo && replyTo.trim()) {
      body._replyto = replyTo.trim();
    }

    if (typeof window !== "undefined") {
      body["Page URL"] = window.location.href;
    }

    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    const isSuccess =
      response.ok &&
      (data?.success === true || data?.success === "true" || data === null);

    if (!isSuccess) {
      return {
        ok: false,
        error:
          data?.message ||
          "Unable to send right now. Please try again or email us directly.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        "Network error while sending. Please check your connection or email us directly.",
    };
  }
}
