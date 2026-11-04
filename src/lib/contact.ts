/**
 * Contact form rules, shared by the form in the browser and the backend in
 * netlify/functions/contact.mts, so both check messages the same way.
 */
export const CONTACT_ENDPOINT = "/api/contact";

/** Hidden field that people never see but bots fill in. */
export const HONEYPOT = "company-website";

export const inquiryOptions = [
  { value: "hiring", label: "I'm hiring" },
  { value: "project", label: "Project for my business" },
  { value: "other", label: "Something else" },
] as const;

export type Inquiry = (typeof inquiryOptions)[number]["value"];

export interface ContactValues {
  inquiry: Inquiry;
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const LIMITS = {
  name: { min: 2, max: 80 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 4000 },
} as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: keyof ContactValues, raw: string): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      if (!value) return "Please enter your name.";
      if (value.length < LIMITS.name.min) return "That name looks a little short.";
      if (value.length > LIMITS.name.max) return `Please keep your name under ${LIMITS.name.max} characters.`;
      return;
    case "email":
      if (!value) return "Please enter your email so I can reply.";
      if (value.length > 254 || !EMAIL.test(value)) return "That email address doesn't look right.";
      return;
    case "subject":
      if (!value) return "Please add a subject.";
      if (value.length < LIMITS.subject.min) return "A few more words, please.";
      if (value.length > LIMITS.subject.max) return `Please keep the subject under ${LIMITS.subject.max} characters.`;
      return;
    case "message":
      if (!value) return "Please write a message.";
      if (value.length < LIMITS.message.min) return `Please add a bit more detail (at least ${LIMITS.message.min} characters).`;
      if (value.length > LIMITS.message.max) return `Please keep it under ${LIMITS.message.max} characters.`;
      return;
    case "inquiry":
      return inquiryOptions.some((o) => o.value === value) ? undefined : "Please choose an option.";
  }
}

export function validate(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(values) as (keyof ContactValues)[]).forEach((k) => {
    const e = validateField(k, values[k]);
    if (e) errors[k] = e;
  });
  return errors;
}

/** A pre-filled email, used when the form can't be sent. */
export function mailtoFallback(to: string, v: ContactValues) {
  const body = `${v.message}\n\n${v.name}\n${v.email}`;
  return `mailto:${to}?subject=${encodeURIComponent(v.subject || "Hello")}&body=${encodeURIComponent(body)}`;
}
