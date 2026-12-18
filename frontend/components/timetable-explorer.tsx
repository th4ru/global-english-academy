"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "@/components/icons";
import type { TimetableEntry } from "@/lib/content";

type ProgrammeOption = { slug: string; shortName: string; accent: string };

const days = ["All days", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dayOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const statusStyles: Record<string, string> = {
  Enrolling: "bg-sage-light text-spruce",
  "Limited places": "bg-gold-light text-[#7a5312]",
  Waitlist: "bg-clay-light text-[#8d4428]",
};

export function TimetableExplorer({
  entries,
  programmes,
}: {
  entries: TimetableEntry[];
  programmes: ProgrammeOption[];
}) {
  const [programme, setProgramme] = useState("all");
  const [day, setDay] = useState("All days");

  const filtered = useMemo(() => {
    return entries
      .filter((entry) => programme === "all" || entry.programmeSlug === programme)
      .filter((entry) => day === "All days" || entry.day === day)
      .sort((a, b) => {
        const dayDiff = dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);
        return dayDiff !== 0 ? dayDiff : a.time.localeCompare(b.time);
      });
  }, [entries, programme, day]);

  const grouped = useMemo(() => {
    return dayOrder
      .map((weekday) => ({
        weekday,
        classes: filtered.filter((entry) => entry.day === weekday),
      }))
      .filter((group) => group.classes.length > 0);
  }, [filtered]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-spruce/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-moss">
            Filter by programme
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter classes by programme">
            <button
              type="button"
              onClick={() => setProgramme("all")}
              aria-pressed={programme === "all"}
              className={`rounded-full border px-3.5 py-2 text-[0.72rem] font-bold transition ${
                programme === "all"
                  ? "border-spruce bg-spruce text-cream"
                  : "border-spruce/15 bg-paper text-ink-soft hover:border-spruce/35 hover:text-spruce"
              }`}
            >
              All programmes
            </button>
            {programmes.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setProgramme(item.slug)}
                aria-pressed={programme === item.slug}
                className={`rounded-full border px-3.5 py-2 text-[0.72rem] font-bold transition ${
                  programme === item.slug
                    ? "border-spruce bg-spruce text-cream"
                    : "border-spruce/15 bg-paper text-ink-soft hover:border-spruce/35 hover:text-spruce"
                }`}
              >
                {item.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <label className="block">
            <span className="field-label">Day</span>
            <select
              value={day}
              onChange={(event) => setDay(event.target.value)}
              className="field-input min-w-[10rem] py-2.5 text-[0.82rem]"
            >
              {days.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <p className="pb-2.5 text-[0.75rem] font-semibold text-ink-soft" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "class" : "classes"}
          </p>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-spruce/20 bg-paper/60 p-10 text-center">
          <p className="font-display text-xl text-spruce">No classes match those filters.</p>
          <p className="mt-2 text-sm text-ink-soft">
            Try another programme or day — or ask us about the waiting list.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setProgramme("all");
                setDay("All days");
              }}
              className="btn btn-outline btn-sm"
            >
              Clear filters
            </button>
            <Link href="/contact" className="btn btn-primary btn-sm">
              Ask about availability
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8">
          {grouped.map((group) => (
            <section key={group.weekday} aria-labelledby={`day-${group.weekday}`}>
              <div className="flex items-center gap-3">
                <h3
                  id={`day-${group.weekday}`}
                  className="font-display text-[1.3rem] font-medium text-spruce"
                >
                  {group.weekday}
                </h3>
                <span className="h-px flex-1 bg-spruce/10" />
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-moss">
                  {group.classes.length} {group.classes.length === 1 ? "class" : "classes"}
                </span>
              </div>

              <div className="mt-3 grid gap-2.5">
                {group.classes.map((entry) => {
                  const programmeInfo = programmes.find((item) => item.slug === entry.programmeSlug);
                  return (
                    <article
                      key={`${entry.className}-${entry.day}-${entry.time}`}
                      className="grid gap-3 rounded-2xl border border-spruce/10 bg-paper p-4 transition hover:border-spruce/20 hover:shadow-card sm:grid-cols-[7.5rem_1fr_auto] sm:items-center sm:gap-5 sm:px-5"
                    >
                      <div className="flex items-center gap-3 sm:block">
                        <p className="font-display text-[1.15rem] leading-none text-spruce">
                          {entry.time}
                        </p>
                        <p className="mt-1 text-[0.64rem] font-bold uppercase tracking-[0.1em] text-moss">
                          {entry.day}
                        </p>
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-display text-[1.05rem] font-medium text-spruce">
                            {entry.className}
                          </h4>
                          <span className="rounded-full bg-sage-light px-2 py-0.5 text-[0.58rem] font-extrabold uppercase tracking-[0.1em] text-moss">
                            Ages {entry.ages}
                          </span>
                        </div>
                        <p className="mt-1 text-[0.73rem] leading-relaxed text-ink-soft">
                          {programmeInfo?.shortName ?? entry.programmeSlug} · {entry.teacher} ·{" "}
                          {entry.room}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.08em] ${
                            statusStyles[entry.status] ?? "bg-sage-light text-spruce"
                          }`}
                        >
                          {entry.status}
                        </span>
                        <Link
                          href="/fees#register"
                          className="inline-flex items-center gap-1 text-[0.7rem] font-extrabold text-spruce transition hover:text-moss"
                        >
                          Register
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
