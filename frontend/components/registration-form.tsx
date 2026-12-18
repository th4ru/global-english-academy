"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, MessageCircle } from "@/components/icons";
import { programmes, timetable } from "@/lib/content";

type Status = "idle" | "submitting" | "success" | "error";

const initialErrors: Record<string, string> = {};

export function RegistrationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>(initialErrors);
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
      studentName: String(data.get("studentName") || ""),
      parentName: String(data.get("parentName") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      programmeSlug: String(data.get("programmeSlug") || ""),
      startTerm: String(data.get("startTerm") || ""),
      preferredSchedule: String(data.get("preferredSchedule") || ""),
      message: String(data.get("message") || ""),
      consent: data.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/registrations", {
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
        "We could not reach the registration server. Please try again, or email admissions@globalenglishacademy.com.",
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
          Your registration is in.
        </h3>
        <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
          Thank you — a member of the admissions team will email you within one working day to
          arrange the placement test and confirm your class.
        </p>
        {reference ? (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-spruce/15 bg-cream px-4 py-2 text-[0.78rem] font-bold text-spruce">
            Reference: <span className="font-mono tracking-wide">{reference}</span>
          </p>
        ) : null}
        <div className="mt-6 rounded-2xl bg-sage-light/70 p-5">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-moss">
            What happens next
          </p>
          <ol className="mt-3 grid gap-2 text-[0.84rem] text-ink-soft">
            <li>1. We confirm your details and preferred times by email.</li>
            <li>2. We invite the learner for a relaxed 20-minute placement test.</li>
            <li>3. We confirm the class, fee and first lesson date.</li>
          </ol>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/courses" className="btn btn-primary">
            Explore the programmes
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Ask a question
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-light text-[#7a5312]">
          <MessageCircle className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-[1.5rem] font-medium leading-tight text-spruce">
            Register your interest
          </h3>
          <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-soft">
            No payment is taken now. This reserves a placement test and a conversation about the
            right class.
          </p>
        </div>
      </div>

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
          <label htmlFor="studentName" className="field-label">
            Learner&apos;s name <span className="text-clay">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            autoComplete="name"
            required
            className="field-input"
            placeholder="e.g. Maya Patel"
            aria-invalid={Boolean(errors.studentName)}
          />
          {errors.studentName ? <p className="field-error">{errors.studentName}</p> : null}
        </div>

        <div>
          <label htmlFor="parentName" className="field-label">
            Parent / guardian <span className="font-medium text-ink-soft">(if under 18)</span>
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            autoComplete="name"
            className="field-input"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="field-label">
            Email <span className="text-clay">*</span>
          </label>
          <input
            id="email"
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
          <label htmlFor="phone" className="field-label">
            Phone <span className="text-clay">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            className="field-input"
            placeholder="+44 7700 900000"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
        </div>

        <div>
          <label htmlFor="programmeSlug" className="field-label">
            Programme <span className="text-clay">*</span>
          </label>
          <select
            id="programmeSlug"
            name="programmeSlug"
            required
            defaultValue=""
            className="field-input"
            aria-invalid={Boolean(errors.programmeSlug)}
          >
            <option value="" disabled>
              Choose a programme
            </option>
            {programmes.map((programme) => (
              <option key={programme.slug} value={programme.slug}>
                {programme.name} ({programme.ages})
              </option>
            ))}
            <option value="not-sure">I&apos;m not sure — please advise</option>
          </select>
          {errors.programmeSlug ? <p className="field-error">{errors.programmeSlug}</p> : null}
        </div>

        <div>
          <label htmlFor="startTerm" className="field-label">
            Preferred start
          </label>
          <select id="startTerm" name="startTerm" defaultValue={timetable.terms[0].name} className="field-input">
            {timetable.terms.map((term) => (
              <option key={term.name} value={term.name}>
                {term.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="preferredSchedule" className="field-label">
            Preferred days or times
          </label>
          <input
            id="preferredSchedule"
            name="preferredSchedule"
            type="text"
            className="field-input"
            placeholder="e.g. weekday evenings, Saturday mornings, flexible"
          />
          <p className="field-hint">
            We will match this to current availability and suggest the closest option.
          </p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">
            Anything we should know?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="field-input resize-y"
            placeholder="Goals, previous experience, learning needs, or a question for the team."
          />
        </div>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-[0.78rem] leading-relaxed text-ink-soft">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-spruce/30 accent-[#123F37]"
            aria-invalid={Boolean(errors.consent)}
          />
          <span>
            I agree that Global English Academy may contact me about this registration and store
            these details in line with the{" "}
            <Link href="/privacy" className="font-bold text-spruce underline decoration-gold">
              privacy policy
            </Link>
            . <span className="text-clay">*</span>
          </span>
        </label>
        {errors.consent ? <p className="field-error">{errors.consent}</p> : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Request a placement test"}
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-[0.7rem] text-ink-soft">
        A real person replies within one working day. No payment taken.
      </p>
    </form>
  );
}
