"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

import { useTranslations } from "next-intl";

const fieldClass = [
  "w-full rounded-[10px] border border-white/[0.08] bg-white/[0.03] px-[14px] py-[12px]",
  "text-[14px] leading-[22px] text-fg-primary placeholder:text-fg-faint",
  "outline-none transition-premium",
  "hover:border-white/[0.12]",
  "focus:border-accent/40 focus:bg-white/[0.04] focus:ring-[3px] focus:ring-accent/15",
].join(" ");

const labelClass =
  "mb-[8px] block text-[12px] font-medium tracking-[0.04em] text-fg-muted uppercase";

type FormStatus = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  className?: string;
  initialSubject?: string;
};

export function ContactForm({ className, initialSubject = "" }: ContactFormProps) {
  const t = useTranslations("contactForm");
  const errorMessages: Record<string, string> = {
    invalid_payload: t("invalidPayload"),
    required_fields: t("requiredFields"),
    invalid_email: t("invalidEmail"),
    service_unavailable: t("serviceUnavailable"),
    send_failed: t("error"),
  };

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: honeypot,
        }),
      });

      const data = (await response.json()) as { error?: unknown };

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(
          typeof data.error === "string"
            ? errorMessages[data.error] ?? t("error")
            : t("error"),
        );
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setHoneypot("");
    } catch {
      setStatus("error");
      setErrorMessage(t("error"));
    }
  }

  if (status === "success") {
    return (
      <div
        className={`rounded-[16px] border border-accent/25 bg-accent-muted px-[24px] py-[32px] text-center ${className ?? ""}`}
        role="status"
      >
        <p className="text-[16px] font-medium tracking-[-0.02em] text-fg-primary">
          {t("success")}
        </p>
        <button
          type="button"
          className="focus-ring mt-[16px] text-[14px] text-accent-light underline-offset-4 hover:underline"
          onClick={() => setStatus("idle")}
        >
          {t("sendAnother")}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative flex flex-col gap-[20px] ${className ?? ""}`}
      noValidate
    >
      <div className="grid gap-[20px] sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            {t("name")}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            placeholder={t("namePlaceholder")}
            className={fieldClass}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {t("email")}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={160}
            placeholder={t("emailPlaceholder")}
            className={fieldClass}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          {t("subject")}
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={160}
          placeholder={t("subjectPlaceholder")}
          className={fieldClass}
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          {t("message")}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={4000}
          placeholder={t("messagePlaceholder")}
          className={`${fieldClass} min-h-[140px] resize-y`}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      {/* Honeypot no final + nome obscuro para não ser preenchido por autofill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[1px] w-[1px] overflow-hidden opacity-0"
        style={{ left: "-10000px", top: "auto" }}
      >
        <label htmlFor="contact-company-tax-id">Company</label>
        <input
          id="contact-company-tax-id"
          name="company_tax_id"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      {status === "error" ? (
        <p className="text-[14px] text-red-400" role="alert">
          {errorMessage || t("error")}
        </p>
      ) : null}

      <div className="flex justify-start">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="portfolio-button portfolio-button-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="size-[15px]" strokeWidth={1.75} aria-hidden="true" />
          {status === "submitting" ? t("submitting") : t("submit")}
        </button>
      </div>
    </form>
  );
}
