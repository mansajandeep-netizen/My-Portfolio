"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import {
  FORM_NAME,
  HONEYPOT,
  LIMITS,
  inquiryOptions,
  mailtoFallback,
  validate,
  validateField,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";
type Field = Exclude<keyof ContactValues, "inquiry">;

const EMPTY: ContactValues = { inquiry: "project", name: "", email: "", subject: "", message: "" };
const ORDER: Field[] = ["name", "email", "subject", "message"];

export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState({ name: "", email: "" });
  const honeypot = useRef<HTMLInputElement>(null);
  const startedAt = useRef(0);
  const successRef = useRef<HTMLDivElement>(null);
  const fieldRefs = useRef<Partial<Record<Field, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const update = (field: keyof ContactValues) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (field !== "inquiry" && touched[field]) setErrors((er) => ({ ...er, [field]: validateField(field, value) }));
    if (status === "error") setStatus("idle");
  };

  const blur = (field: Field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((er) => ({ ...er, [field]: validateField(field, values[field]) }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    const firstBad = ORDER.find((f) => found[f]);
    if (firstBad) {
      fieldRefs.current[firstBad]?.focus();
      return;
    }

    const clean = {
      inquiry: values.inquiry,
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    // Bots fill hidden fields and submit instantly. Pretend it worked and send nothing.
    if (honeypot.current?.value || Date.now() - startedAt.current < 2500) {
      setSentTo({ name: clean.name, email: clean.email });
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const body = new URLSearchParams({ "form-name": FORM_NAME, [HONEYPOT]: "", ...clean });
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`);
      setSentTo({ name: clean.name, email: clean.email });
      setValues(EMPTY);
      setTouched({});
      setErrors({});
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (field: Field) =>
    `w-full rounded-xl border bg-surface-2 px-4 text-[15px] text-fg placeholder:text-muted/70 outline-none transition-[border-color,box-shadow,background-color] duration-300 focus:bg-surface focus:shadow-[0_0_0_4px_var(--accent-soft)] ${
      errors[field] && touched[field] ? "border-danger/70 focus:border-danger" : "border-line focus:border-accent"
    }`;

  const fieldError = (field: Field) =>
    errors[field] && touched[field] ? (
      <motion.p
        id={`${id}-${field}-error`}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 flex items-center gap-1.5 text-sm text-danger"
      >
        <Icon name="alert" size={14} />
        {errors[field]}
      </motion.p>
    ) : null;

  const described = (field: Field) => (errors[field] && touched[field] ? `${id}-${field}-error` : undefined);
  const labelClass = "mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted";

  return (
    <div className="card relative overflow-hidden p-6 sm:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            ref={successRef}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-[520px] flex-col items-center justify-center text-center outline-none"
          >
            <span className="grid size-16 place-items-center rounded-full bg-signal/15 text-signal shadow-[0_0_40px_-6px_var(--signal)]">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <motion.path d="M20 6 9 17l-5-5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.2 }} />
              </svg>
            </span>
            <h3 className="mt-7 text-2xl font-semibold text-fg">Message sent</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-muted">
              Thanks{sentTo.name ? `, ${sentTo.name.split(" ")[0]}` : ""}. I read every message myself and will reply to{" "}
              <span className="text-fg-2">{sentTo.email}</span>.
            </p>
            <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost btn-sm mt-8">
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            name={FORM_NAME}
            method="POST"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            aria-describedby={`${id}-note`}
          >
            <input type="hidden" name="form-name" value={FORM_NAME} />
            {/* Honeypot: hidden from people, irresistible to bots */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Leave this empty
                <input ref={honeypot} type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
              </label>
            </div>

            <fieldset>
              <legend className={labelClass}>What&apos;s this about?</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {inquiryOptions.map((o) => {
                  const checked = values.inquiry === o.value;
                  return (
                    <label
                      key={o.value}
                      className={`relative flex h-11 cursor-pointer items-center justify-center rounded-xl border px-3 text-sm transition-colors duration-300 has-[:focus-visible]:shadow-[0_0_0_4px_var(--accent-soft)] ${
                        checked ? "border-accent text-fg" : "border-line text-muted hover:border-line-strong hover:text-fg"
                      }`}
                    >
                      <input type="radio" name="inquiry" value={o.value} checked={checked} onChange={update("inquiry")} className="sr-only" />
                      {checked && (
                        <motion.span
                          layoutId={`${id}-inquiry`}
                          className="absolute inset-0 -z-0 rounded-[11px] bg-accent-soft"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative">{o.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-name`} className={labelClass}>
                  Name
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.name = el;
                  }}
                  id={`${id}-name`}
                  name="name"
                  autoComplete="name"
                  maxLength={LIMITS.name.max}
                  value={values.name}
                  onChange={update("name")}
                  onBlur={blur("name")}
                  aria-invalid={!!(errors.name && touched.name)}
                  aria-describedby={described("name")}
                  required
                  className={`${inputClass("name")} h-12`}
                  placeholder="Your name"
                />
                {fieldError("name")}
              </div>
              <div>
                <label htmlFor={`${id}-email`} className={labelClass}>
                  Email
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.email = el;
                  }}
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={254}
                  value={values.email}
                  onChange={update("email")}
                  onBlur={blur("email")}
                  aria-invalid={!!(errors.email && touched.email)}
                  aria-describedby={described("email")}
                  required
                  className={`${inputClass("email")} h-12`}
                  placeholder="you@company.com"
                />
                {fieldError("email")}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor={`${id}-subject`} className={labelClass}>
                Subject
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.subject = el;
                }}
                id={`${id}-subject`}
                name="subject"
                maxLength={LIMITS.subject.max}
                value={values.subject}
                onChange={update("subject")}
                onBlur={blur("subject")}
                aria-invalid={!!(errors.subject && touched.subject)}
                aria-describedby={described("subject")}
                required
                className={`${inputClass("subject")} h-12`}
                placeholder={values.inquiry === "hiring" ? "Junior developer role at…" : "A new website for my business"}
              />
              {fieldError("subject")}
            </div>

            <div className="mt-5">
              <div className="flex items-baseline justify-between">
                <label htmlFor={`${id}-message`} className={labelClass}>
                  Message
                </label>
                <span className={`font-mono text-[11px] ${values.message.length > LIMITS.message.max ? "text-danger" : "text-muted"}`}>
                  {values.message.length}/{LIMITS.message.max}
                </span>
              </div>
              <textarea
                ref={(el) => {
                  fieldRefs.current.message = el;
                }}
                id={`${id}-message`}
                name="message"
                rows={6}
                maxLength={LIMITS.message.max}
                value={values.message}
                onChange={update("message")}
                onBlur={blur("message")}
                aria-invalid={!!(errors.message && touched.message)}
                aria-describedby={described("message")}
                required
                className={`${inputClass("message")} min-h-[150px] resize-y py-3 leading-relaxed`}
                placeholder="Tell me about the role or the project: goals, timeline, anything useful."
              />
              {fieldError("message")}
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id={`${id}-note`} className="text-xs leading-relaxed text-muted">
                Protected against spam. Your details are only used to reply to you.
              </p>
              <button type="submit" className="btn btn-primary shrink-0" disabled={status === "sending"} aria-busy={status === "sending"}>
                {status === "sending" ? (
                  <>
                    <svg className="animate-spin" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M21 12a9 9 0 1 1-6.22-8.56" strokeLinecap="round" />
                    </svg>
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <Icon name="send" size={16} className="btn-arrow btn-arrow-diag" />
                  </>
                )}
              </button>
            </div>

            <AnimatePresence>
              {status === "error" && (
                <motion.div
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 flex flex-col gap-3 rounded-xl border border-danger/40 bg-danger/10 p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-2 text-fg">
                      <Icon name="alert" size={16} className="shrink-0 text-danger" />
                      Your message couldn&apos;t be sent just now.
                    </p>
                    <a href={mailtoFallback(site.email, values)} className="btn btn-ghost btn-sm shrink-0">
                      <Icon name="mail" size={15} /> Email it instead
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
