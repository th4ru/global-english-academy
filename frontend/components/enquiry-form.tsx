"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "@/components/icons";

type Status = "idle" | "submitting" | "success" | "error";

const topics = [
  "Choosing a programme",
  "Placement test",
  "Fees and payment",
  "Timetable and availability",
  "An existing learner",
  "Scholarships",
  "Something else",
];

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      topic: String(data.get("topic") || ""),
      message: String(data.get("message") || ""),
      consent: data.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; reference?: string; message?: string; errors?: Record<string, string> }
        | null;

      if (!response.ok || !result?.ok) {
        setErrors(result?.errors ?? {});
        setMessage(result?.message ?? "Please check your details and try again.");
        setStatus("error");
        return;
      }

      setReference(result.reference ?? "");
      setStatus("success");
      form.reset();
    } catch {
      setMessage(
        "We could not reach the server. Please try again, or email hello@globalenglishacademy.com.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card p-7 sm:p-9" role="status" aria-live="polite">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-sage text-spruce">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-[1.8rem] font-medium text-spruce">
          Message received.
        </h3>
        <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
          Thank you for getting in touch. We reply to every enquiry within one working day — usually
          sooner.
        </p>
        {reference ? (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-spruce/15 bg-cream px-4 py-2 text-[0.78rem] font-bold text-spruce">
            Reference: <span className="font-mono tracking-wide">{reference}</span>
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/courses" className="btn btn-primary">
            Browse the programmes
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/timetables" className="btn btn-outline">
            See timetables
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8">
      <h2 className="font-display text-[1.6rem] font-medium text-spruce">Send us a message</h2>
      <p className="mt-1 text-[0.84rem] text-ink-soft">
        Tell us what you need and the best way to reach you.
      </p>

      {status === "error" && message ? (
        <div
          className="mt-5 rounded-xl border border-[#b4462f]/25 bg-[#f8e7e2] px-4 py-3 text-[0.8rem] font-semibold text-[#8f3521]"
          role="alert"
        >
          {message}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            Your name <span className="text-clay">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="field-input"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="field-label">
            Email <span className="text-clay">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="field-input"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <p className="field-error">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="contact-phone" className="field-label">
            Phone <span className="font-medium text-ink-soft">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="field-input"
            placeholder="+44 7700 900000"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
        </div>

        <div>
          <label htmlFor="contact-topic" className="field-label">
            What is it about?
          </label>
          <select id="contact-topic" name="topic" defaultValue={topics[0]} className="field-input">
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="field-label">
            Your message <span className="text-clay">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            className="field-input resize-y"
            placeholder="How can we help?"
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message ? <p className="field-error">{errors.message}</p> : null}
        </div>
      </div>

      <label className="mt-5 flex items-start gap-3 text-[0.78rem] leading-relaxed text-ink-soft">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#123F37]"
          aria-invalid={Boolean(errors.consent)}
        />
        <span>
          I agree to be contacted about this enquiry and understand my details will be handled in
          line with the{" "}
          <Link href="/privacy" className="font-bold text-spruce underline decoration-gold">
            privacy policy
          </Link>
          . <span className="text-clay">*</span>
        </span>
      </label>
      {errors.consent ? <p className="field-error">{errors.consent}</p> : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
