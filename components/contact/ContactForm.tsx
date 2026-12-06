"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import {
  contactSchema,
  enquiryTypes,
  partnershipKinds,
  timelines,
  type ContactField,
  type EnquiryType,
} from "@/lib/contact";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

type Errors = Partial<Record<ContactField, string>>;

export function ContactForm({
  initialType = "project",
  initialMessage = "",
  fallbackEmail,
  product,
}: {
  initialType?: EnquiryType;
  initialMessage?: string;
  fallbackEmail?: string;
  product?: string;
}) {
  const [type, setType] = useState<EnquiryType>(initialType);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    let sourcePath = "";
    try {
      const ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.origin === window.location.origin) sourcePath = ref.pathname;
    } catch {}
    const parsed = contactSchema.safeParse({ ...data, type, product: product ?? "", sourcePath });

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as ContactField;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      // Move focus to the first invalid field.
      const first = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus({ kind: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: Errors };

      if (res.ok) {
        setStatus({ kind: "success" });
        form.reset();
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      if (res.status === 422 && body.fields) {
        setErrors(body.fields);
        setStatus({ kind: "idle" });
        return;
      }
      if (body.error === "not_configured") {
        setStatus({
          kind: "error",
          message: fallbackEmail
            ? `Online enquiries aren't connected yet. Please email us directly at ${fallbackEmail}.`
            : "Online enquiries aren't connected yet, so your message was not sent. Please try again later.",
        });
      } else {
        setStatus({
          kind: "error",
          message: "Something went wrong and your message was not sent. Please try again in a moment.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn't reach the server. Check your connection and try again.",
      });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const submitting = status.kind === "submitting";

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status.kind === "success" ? (
          <motion.div
            key="success"
            ref={statusRef}
            tabIndex={-1}
            role="status"
            className="flex min-h-[480px] flex-col justify-between border border-line p-8 outline-none md:p-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: ease.out }}
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-white text-black">
              <Check aria-hidden className="size-6" strokeWidth={1.5} />
            </span>
            <div>
              <h2 className="display text-[clamp(2.04rem,3.7vw,2.88rem)]">
                Thank you. <em className="serif text-muted">Message received.</em>
              </h2>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
                Your enquiry has been delivered to the Batcamp team. We read every message and will reply to the email
                you provided.
              </p>
              <button
                type="button"
                onClick={() => setStatus({ kind: "idle" })}
                className="mt-10 text-[14px] font-medium underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              >
                Send another message
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            aria-describedby="form-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <fieldset>
              <legend className="eyebrow text-muted">What is this about?</legend>
              <div className="mt-5 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4" role="radiogroup">
                {enquiryTypes.map((t) => {
                  const checked = t.value === type;
                  return (
                    <label
                      key={t.value}
                      className={cn(
                        "relative flex cursor-pointer items-center justify-center bg-black px-4 py-4 text-[14px] font-medium transition-colors duration-300",
                        "has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:-outline-offset-4 has-[:focus-visible]:outline-white",
                        checked ? "text-black" : "text-white/70 hover:text-white",
                      )}
                    >
                      <input
                        type="radio"
                        name="type"
                        value={t.value}
                        checked={checked}
                        onChange={() => setType(t.value)}
                        className="sr-only"
                      />
                      {checked && (
                        <motion.span
                          layoutId="enquiry-type"
                          className="absolute inset-0 bg-white"
                          transition={{ duration: 0.5, ease: ease.out }}
                          aria-hidden
                        />
                      )}
                      <span className="relative">{t.label}</span>
                    </label>
                  );
                })}
              </div>
              <p className="mt-3 text-[14px] text-muted" aria-live="polite">
                {enquiryTypes.find((t) => t.value === type)?.hint}
              </p>
            </fieldset>

            <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
              <Field name="name" label="Your name" autoComplete="name" error={errors.name} required />
              <Field name="email" label="Email address" type="email" autoComplete="email" error={errors.email} required />
              <Field
                name="company"
                label={type === "partnership" ? "Organisation" : "Company"}
                optional={type !== "business"}
                required={type === "business"}
                autoComplete="organization"
                error={errors.company}
              />
              <Field name="phone" label="Phone" type="tel" optional autoComplete="tel" error={errors.phone} />

              {/* Type-specific questions */}
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={type}
                  className="grid gap-x-8 gap-y-10 sm:col-span-2 sm:grid-cols-2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: ease.out }}
                >
                  {type === "project" && (
                    <>
                      <Field
                        name="budget"
                        label="Budget"
                        optional
                        placeholder="e.g. ₦2m, $10k, or not sure yet"
                        error={errors.budget}
                      />
                      <Choice name="timeline" label="Timeline" options={timelines} error={errors.timeline} />
                    </>
                  )}
                  {type === "partnership" && (
                    <>
                      <Choice
                        name="partnershipKind"
                        label="Kind of partnership"
                        options={partnershipKinds}
                        error={errors.partnershipKind}
                        required
                        className="sm:col-span-2"
                      />
                      <Field
                        name="website"
                        label="Website"
                        optional
                        type="url"
                        placeholder="example.com"
                        error={errors.website}
                        className="sm:col-span-2"
                      />
                    </>
                  )}
                  {type === "business" && (
                    <Field name="role" label="Your role" optional autoComplete="organization-title" error={errors.role} />
                  )}
                </motion.div>
              </AnimatePresence>
              <Field
                name="message"
                label="Message"
                multiline
                error={errors.message}
                required
                defaultValue={initialMessage}
                className="sm:col-span-2"
              />
            </div>

            {/* Honeypot — hidden from people and assistive tech */}
            <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input type="text" name="hp" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <AnimatePresence>
              {status.kind === "error" && (
                <motion.div
                  ref={statusRef}
                  tabIndex={-1}
                  role="alert"
                  className="mt-10 border border-white/30 bg-surface p-5 text-[15px] leading-relaxed outline-none"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  {status.message}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
              <p id="form-note" className="max-w-sm text-[13px] leading-relaxed text-muted">
                We use your details only to respond to this enquiry.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-white px-8 text-[15px] font-medium text-black transition-opacity disabled:opacity-70"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 translate-y-full rounded-full bg-surface-2 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-disabled:translate-y-full"
                />
                <span className="relative transition-colors duration-500 group-hover:text-white group-disabled:text-black">
                  {submitting ? "Sending…" : "Send enquiry"}
                </span>
                {submitting ? (
                  <Loader2 aria-hidden className="relative size-4 animate-spin" />
                ) : (
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="relative size-4 transition-all duration-500 group-hover:rotate-45 group-hover:text-white"
                  />
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  multiline,
  error,
  required,
  optional,
  autoComplete,
  defaultValue,
  placeholder,
  className,
}: {
  name: ContactField;
  label: string;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
  error?: string;
  required?: boolean;
  optional?: boolean;
  autoComplete?: string;
  defaultValue?: string;
  className?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const input = cn(
    "peer w-full border-0 border-b bg-transparent pb-3 pt-2 text-[18px] text-white outline-none transition-colors duration-300 placeholder:text-white/25",
    "focus:border-white",
    error ? "border-white" : "border-line-strong hover:border-white/50",
  );
  const shared = {
    id,
    name,
    required,
    autoComplete,
    defaultValue,
    placeholder,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  } as const;

  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow flex items-center justify-between text-muted">
        <span>
          {label}
          {required && <span aria-hidden> *</span>}
        </span>
        {optional && <span className="normal-case tracking-normal text-white/30">Optional</span>}
      </label>
      {multiline ? (
        <textarea
          {...shared}
          rows={5}
          className={cn(input, "mt-3 resize-y")}
          placeholder={placeholder ?? "Tell us about your idea, timeline, and goals."}
        />
      ) : (
        <input {...shared} type={type} className={cn(input, "mt-3")} />
      )}
      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            className="mt-2 flex items-center gap-2 text-[13px] text-white"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <span className="inline-block size-1 rounded-full bg-white" aria-hidden />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Choice({
  name,
  label,
  options,
  error,
  required,
  className,
}: {
  name: ContactField;
  label: string;
  options: readonly string[];
  error?: string;
  required?: boolean;
  className?: string;
}) {
  const id = useId();
  return (
    <fieldset className={className} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="eyebrow flex w-full items-center justify-between text-muted">
        <span>
          {label}
          {required && <span aria-hidden> *</span>}
        </span>
        {!required && <span className="normal-case tracking-normal text-white/30">Optional</span>}
      </legend>
      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="cursor-pointer rounded-full border border-line-strong px-4 py-2 text-[14px] text-white/75 transition-colors duration-300 hover:border-white/60 hover:text-white has-[:checked]:border-white has-[:checked]:bg-white has-[:checked]:text-black has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-white"
          >
            <input type="radio" name={name} value={o} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-[13px] text-white">
          <span className="inline-block size-1 rounded-full bg-white" aria-hidden />
          {error}
        </p>
      )}
    </fieldset>
  );
}
