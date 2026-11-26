"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { ContactFormValues } from "@/types";

type Errors = Partial<Record<keyof ContactFormValues, string>>;
const initialValues: ContactFormValues = { name: "", email: "", message: "" };

function validate(values: ContactFormValues): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2)
    errors.name = "Please enter at least two characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (values.message.trim().length < 10)
    errors.message = "Please share at least ten characters.";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const update = (field: keyof ContactFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
  };
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setIsSubmitting(true);
    window.setTimeout(() => {
      setValues(initialValues);
      setErrors({});
      setSubmitted(true);
      setIsSubmitting(false);
    }, 350);
  };
  return (
    <form onSubmit={onSubmit} noValidate className="border-t border-line pt-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field
          id="name"
          label="Full name"
          value={values.name}
          error={errors.name}
          autoComplete="name"
          onChange={(value) => update("name", value)}
        />
        <Field
          id="email"
          label="Email address"
          type="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          onChange={(value) => update("email", value)}
        />
      </div>
      <div className="mt-7">
        <label
          htmlFor="message"
          className="mb-3 block text-xs font-bold uppercase tracking-[.14em] text-primary"
        >
          Project message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={1000}
          required
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={(event) => update("message", event.target.value)}
          className="w-full resize-y border-b border-line bg-transparent px-0 py-3 text-base text-primary placeholder:text-muted/70 focus:border-accent focus:outline-none"
          placeholder="Tell us a little about what you are building..."
        />
        {errors.message && (
          <p
            id="message-error"
            role="alert"
            className="mt-2 text-xs text-red-500"
          >
            {errors.message}
          </p>
        )}
        <p className="mt-2 text-right text-xs text-muted">
          {values.message.length}/1000
        </p>
      </div>
      <div className="mt-7 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send message"}
          <span aria-hidden="true">↗</span>
        </Button>
        <p aria-live="polite" role="status" className="text-sm text-accent">
          {submitted
            ? "Your form has been completed successfully. This is a demo, and no message has been sent."
            : ""}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  value,
  error,
  autoComplete,
  onChange,
}: Readonly<{
  id: keyof ContactFormValues;
  label: string;
  type?: string;
  value: string;
  error?: string;
  autoComplete: string;
  onChange: (value: string) => void;
}>) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-3 block text-xs font-bold uppercase tracking-[.14em] text-primary"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="w-full border-b border-line bg-transparent px-0 py-3 text-base text-primary placeholder:text-muted/70 focus:border-accent focus:outline-none"
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
