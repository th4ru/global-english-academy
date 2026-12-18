import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Star } from "@/components/icons";
import { GlobeArt } from "@/components/art";
import { formatFee, type Programme, type Teacher } from "@/lib/content";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow ? (
        <p className={`eyebrow ${align === "center" ? "justify-center" : ""} ${light ? "text-cream/60" : ""}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-4 font-display text-[2.15rem] font-medium leading-[1.06] tracking-[-0.025em] sm:text-[2.8rem] ${
          light ? "text-cream" : "text-spruce"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 max-w-xl text-[0.98rem] leading-relaxed ${
            light ? "text-cream/70" : "text-ink-soft"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-spruce/10 bg-[radial-gradient(circle_at_85%_-20%,rgba(227,166,60,0.16),transparent_45%),radial-gradient(circle_at_0%_100%,rgba(220,231,217,0.7),transparent_55%)]">
      <GlobeArt className="pointer-events-none absolute -right-44 -top-44 h-[560px] w-[560px] text-spruce opacity-[0.09]" />
      <div className="container-page relative py-14 sm:py-20 lg:py-24">
        <div className={`grid items-end gap-10 ${aside ? "lg:grid-cols-[1.35fr_0.65fr]" : ""}`}>
          <div className="max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 font-display text-[2.7rem] font-medium leading-[1.03] tracking-[-0.03em] text-spruce sm:text-6xl lg:text-[4.1rem]">
              {title}
            </h1>
            {description ? (
              <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft sm:text-lg">
                {description}
              </p>
            ) : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
          {aside ? <div className="relative">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  eyebrow = "Your next step",
  title,
  description,
  primary = { label: "Book a free placement test", href: "/fees#register" },
  secondary = { label: "Talk to us", href: "/contact" },
}: {
  eyebrow?: string;
  title: ReactNode;
  description: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="container-page pb-16 sm:pb-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-spruce px-6 py-12 shadow-soft sm:px-10 sm:py-16 lg:px-16">
        <GlobeArt className="pointer-events-none absolute -right-24 -top-48 h-[520px] w-[520px] text-cream opacity-[0.16]" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="eyebrow text-cream/60">{eyebrow}</p>
          <h2 className="mt-4 font-display text-[2.2rem] font-medium leading-[1.06] tracking-[-0.02em] text-cream sm:text-[2.9rem]">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-cream/70">{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={primary.href} className="btn btn-gold">
              {primary.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={secondary.href} className="btn btn-ghost-light">
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const accentStyles: Record<
  string,
  { chip: string; bar: string; soft: string; ring: string; text: string }
> = {
  gold: {
    chip: "bg-gold-light text-[#7a5312]",
    bar: "bg-gold",
    soft: "bg-gold-light/55",
    ring: "border-gold/40",
    text: "text-[#9a6b16]",
  },
  moss: {
    chip: "bg-sage text-spruce",
    bar: "bg-moss",
    soft: "bg-sage-light",
    ring: "border-moss/30",
    text: "text-moss",
  },
  clay: {
    chip: "bg-clay-light text-[#8d4428]",
    bar: "bg-clay",
    soft: "bg-clay-light/60",
    ring: "border-clay/30",
    text: "text-[#a5542f]",
  },
  spruce: {
    chip: "bg-spruce/10 text-spruce",
    bar: "bg-spruce",
    soft: "bg-spruce/5",
    ring: "border-spruce/25",
    text: "text-spruce",
  },
  sky: {
    chip: "bg-sky-light text-[#3d6477]",
    bar: "bg-sky",
    soft: "bg-sky-light/70",
    ring: "border-sky/30",
    text: "text-[#467287]",
  },
  plum: {
    chip: "bg-plum-light text-[#6c4b5c]",
    bar: "bg-plum",
    soft: "bg-plum-light/60",
    ring: "border-plum/30",
    text: "text-[#7d5a6c]",
  },
};

export function ProgrammeCard({
  programme,
  index,
}: {
  programme: Programme;
  index: number;
}) {
  const accent = accentStyles[programme.accent] ?? accentStyles.spruce;
  return (
    <Link
      href={`/courses/${programme.slug}`}
      className="group card card-lift relative flex h-full flex-col overflow-hidden p-6 sm:p-7"
    >
      <div className={`absolute inset-x-0 top-0 h-1 ${accent.bar}`} />
      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] ${accent.chip}`}
          >
            {programme.ages}
          </span>
          <p className="mt-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-moss">
            {programme.stage}
          </p>
        </div>
        <span className="font-display text-[2rem] leading-none text-spruce/20 transition group-hover:text-spruce/40">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-4 font-display text-[1.6rem] font-medium leading-[1.1] text-spruce">
        {programme.shortName}
      </h3>
      <p className="mt-1.5 text-[0.86rem] font-bold text-ink-soft">{programme.tagline}</p>
      <p className="mt-3 line-clamp-3 text-[0.85rem] leading-relaxed text-ink-soft/85">
        {programme.summary}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {programme.highlights.map((highlight) => (
          <span
            key={highlight}
            className="rounded-full border border-spruce/12 px-2.5 py-1 text-[0.66rem] font-semibold text-ink-soft"
          >
            {highlight}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-end justify-between gap-3 border-t border-dashed border-spruce/15 pt-4">
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-moss">Fees</p>
          <p className="mt-0.5 text-sm font-extrabold text-spruce">
            {formatFee(programme.fee)}
            <span className="ml-1 text-[0.7rem] font-semibold text-ink-soft">/ term</span>
          </p>
        </div>
        <span className="flex items-center gap-1.5 text-[0.72rem] font-extrabold text-spruce">
          View programme
          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function TeacherCard({ teacher }: { teacher: Teacher }) {
  const accent = accentStyles[teacher.accent] ?? accentStyles.spruce;
  return (
    <article className="card card-lift flex h-full flex-col overflow-hidden">
      <div className={`relative h-36 overflow-hidden ${accent.soft}`}>
        <div className="absolute inset-0 opacity-30 paper-grid" />
        <div className={`absolute -right-8 -top-10 h-32 w-32 rounded-full border ${accent.ring}`} />
        <div className={`absolute -right-2 -top-4 h-20 w-20 rounded-full border ${accent.ring}`} />
        <div className="absolute inset-0 flex items-end justify-between p-5">
          <span className={`font-display text-[3.6rem] font-medium leading-none ${accent.text}`}>
            {teacher.initials}
          </span>
          <span className="rounded-full bg-paper/75 px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-spruce backdrop-blur">
            {teacher.experience}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.3rem] font-medium leading-tight text-spruce">
          {teacher.name}
        </h3>
        <p className="mt-1 text-[0.75rem] font-extrabold uppercase tracking-[0.1em] text-moss">
          {teacher.role}
        </p>
        <p className="mt-2 text-[0.78rem] font-semibold text-ink-soft">{teacher.qualifications}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {teacher.focus.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-full bg-spruce/6 px-2.5 py-1 text-[0.65rem] font-semibold text-ink-soft"
            >
              {item}
            </span>
          ))}
        </div>
        <blockquote className="mt-4 border-l-2 border-gold/60 pl-3 text-[0.78rem] italic leading-relaxed text-ink-soft/90">
          “{teacher.quote}”
        </blockquote>
        <p className="mt-auto pt-4 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-moss">
          Teaches {teacher.availability}
        </p>
      </div>
    </article>
  );
}

export function FaqList({
  items,
  className = "",
}: {
  items: { question: string; answer: string }[];
  className?: string;
}) {
  return (
    <div className={`divide-y divide-spruce/10 border-y border-spruce/10 ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-display text-[1.08rem] font-medium text-spruce [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-spruce/20 text-lg text-spruce transition group-open:rotate-45 group-open:border-gold group-open:bg-gold/15">
              +
            </span>
          </summary>
          <p className="max-w-2xl pt-3 text-[0.9rem] leading-relaxed text-ink-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CheckList({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={`grid gap-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-light text-spruce">
            <Check className="h-3 w-3" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex items-center gap-0.5 text-gold" aria-label="Five-star feedback from families">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className={className} />
      ))}
    </span>
  );
}

export function Breadcrumb({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-moss transition hover:text-spruce"
    >
      <ArrowUpRight className="h-3.5 w-3.5 rotate-[-135deg]" />
      {label}
    </Link>
  );
}

export function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-spruce/12 bg-paper px-3 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-spruce ${className}`}
    >
      {children}
    </span>
  );
}
