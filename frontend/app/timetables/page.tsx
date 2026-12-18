import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Check, Clock } from "@/components/icons";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { TimetableExplorer } from "@/components/timetable-explorer";
import { getProgrammes, getTimetable } from "@/lib/api";

export const metadata: Metadata = {
  title: "Class timetables",
  description:
    "Spring, summer and autumn 2027 class timetables for Global English Academy. Filter English classes by programme and day, from Early English to adult evening classes.",
  alternates: { canonical: "/timetables" },
};

export default async function TimetablesPage() {
  const [timetable, programmes] = await Promise.all([getTimetable(), getProgrammes()]);

  return (
    <>
      <PageHero
        eyebrow="Class timetables"
        title={
          <>
            Find a time that
            <br />
            <span className="italic text-moss">works for your week.</span>
          </>
        }
        description="Weekday evenings, Saturday mornings and adult-only slots. Filter by programme and day to see current classes — then register and we will confirm your place."
        aside={
          <div className="rounded-3xl bg-spruce p-6 text-cream">
            <div className="flex items-center gap-2 text-gold">
              <Calendar className="h-5 w-5" />
              <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em]">
                Next term
              </p>
            </div>
            <p className="mt-3 font-display text-[1.7rem] leading-tight">
              {timetable.terms[0].name}
            </p>
            <p className="mt-2 text-[0.82rem] text-cream/65">
              {timetable.terms[0].starts} – {timetable.terms[0].ends}
            </p>
            <p className="mt-4 border-t border-cream/10 pt-3 text-[0.74rem] text-cream/55">
              Enrol by <span className="font-bold text-gold">{timetable.terms[0].enrolBy}</span>
            </p>
            <Link href="/fees#register" className="btn btn-gold btn-sm mt-4 w-full">
              Register for this term
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href="#weekly" className="btn btn-primary">
            View weekly timetable
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/fees" className="btn btn-outline">
            See fees
          </Link>
        </div>
      </PageHero>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Term dates"
          title="Three terms, twelve weeks each."
          description="Our academic year follows a familiar rhythm, with a half-term break in the middle of every term."
        />
        <div className="mt-9 grid gap-4 lg:grid-cols-3">
          {timetable.terms.map((term, index) => (
            <div
              key={term.name}
              className={`relative overflow-hidden rounded-3xl border p-6 ${
                index === 0
                  ? "border-spruce bg-spruce text-cream shadow-soft"
                  : "border-spruce/10 bg-paper"
              }`}
            >
              {index === 0 ? (
                <span className="absolute right-4 top-4 rounded-full bg-gold px-2.5 py-1 text-[0.58rem] font-extrabold uppercase tracking-[0.1em] text-spruce-dark">
                  {term.status}
                </span>
              ) : (
                <span className="absolute right-4 top-4 rounded-full bg-cream px-2.5 py-1 text-[0.58rem] font-extrabold uppercase tracking-[0.1em] text-moss">
                  Later
                </span>
              )}
              <p
                className={`text-[0.62rem] font-extrabold uppercase tracking-[0.16em] ${
                  index === 0 ? "text-gold" : "text-moss"
                }`}
              >
                {term.weeks}
              </p>
              <h3 className={`mt-2 font-display text-[1.45rem] font-medium leading-tight ${index === 0 ? "text-cream" : "text-spruce"}`}>
                {term.name}
              </h3>
              <dl className={`mt-5 grid gap-2.5 text-[0.8rem] ${index === 0 ? "text-cream/65" : "text-ink-soft"}`}>
                <div className="flex items-center justify-between gap-3 border-b border-current/10 pb-2">
                  <dt>Starts</dt>
                  <dd className={`font-bold ${index === 0 ? "text-cream" : "text-spruce"}`}>{term.starts}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-current/10 pb-2">
                  <dt>Ends</dt>
                  <dd className={`font-bold ${index === 0 ? "text-cream" : "text-spruce"}`}>{term.ends}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-current/10 pb-2">
                  <dt>Half term</dt>
                  <dd className={`text-right font-semibold ${index === 0 ? "text-cream/85" : "text-spruce"}`}>{term.halfTerm}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt>Enrol by</dt>
                  <dd className={`font-bold ${index === 0 ? "text-gold" : "text-spruce"}`}>{term.enrolBy}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section id="weekly" className="border-y border-spruce/10 bg-paper/60 scroll-mt-28">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow="Weekly timetable"
            title="Spring 2027 classes."
            description="Groups are small and places move quickly. If a class is full, ask us about the waiting list or the nearest alternative."
          />
          <div className="mt-9">
            <TimetableExplorer
              entries={timetable.entries}
              programmes={programmes.map((programme) => ({
                slug: programme.slug,
                shortName: programme.shortName,
                accent: programme.accent,
              }))}
            />
          </div>

          <div className="mt-10 grid gap-4 rounded-2xl border border-spruce/10 bg-paper p-6 sm:grid-cols-[auto_1fr] sm:items-start">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-light text-[#7a5312]">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-moss">
                Before you choose
              </p>
              <ul className="mt-3 grid gap-2 text-[0.84rem] leading-relaxed text-ink-soft">
                {timetable.notes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-6 rounded-3xl border border-gold/30 bg-gold-light/40 p-7 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-[#7a5312]">
              Can&apos;t find the right slot?
            </p>
            <h2 className="mt-3 font-display text-[2rem] font-medium leading-tight text-spruce sm:text-[2.4rem]">
              Tell us when you are free.
            </h2>
            <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-ink-soft">
              Timetables are confirmed each term and new groups open when there is demand. Join the
              waiting list for a programme or ask about one-to-one lessons.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/contact" className="btn btn-primary">
              Join the waiting list
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/fees#register" className="btn btn-outline">
              Register for a placement test
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            One term can change
            <br />
            <span className="italic text-gold">the whole year.</span>
          </>
        }
        description="Spring 2027 enrolment closes on 4 January 2027. Register now to secure a placement test and your preferred time."
        primary={{ label: "Register your interest", href: "/fees#register" }}
        secondary={{ label: "See fees", href: "/fees" }}
      />
    </>
  );
}
